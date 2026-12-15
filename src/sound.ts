// Sound: BGM, jingles and effects come from audio files (free sound libraries, chosen by the
// client) placed in src/assets/audio/ — see the README there for the file names. A sound whose
// file is missing is simply silent. The crowd murmur / cheers are synthesized unless se-cheer is given.
// iPhone-safe mix: one AudioContext, low levels, a gentle low cut and a limiter at the very end
// so the phone speaker never crackles. Audio starts on the first tap.
import { state } from './state';

type Ctx = AudioContext;

// ---------- the audio files (only the ones that exist are bundled) ----------
const FILES = import.meta.glob('./assets/audio/*.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const URLS: Record<string, string> = {};
for (const [p, url] of Object.entries(FILES)) URLS[p.replace(/^.*\//, '').replace(/\.[^.]+$/, '')] = url;

/** when a file is missing, use this one instead (so one or two BGM tracks are enough) */
const FALLBACK: Record<string, string> = {
  'bgm-menu': 'bgm-title', 'bgm-quiz': 'bgm-play', 'bgm-result': 'bgm-title',
  'se-select': 'se-button', 'se-start': 'se-count', 'se-perfect': 'se-land',
  'se-correct': 'se-perfect', 'se-wrong': 'se-fall',
};
function fileFor(name: string): string | null {
  for (let n: string | undefined = name, i = 0; n && i < 4; n = FALLBACK[n], i++) if (URLS[n]) return n;
  return null;
}

/** loudness of each sound (files differ; tune here) */
const VOL: Record<string, number> = {
  'se-button': 0.55, 'se-select': 0.4, 'se-count': 0.7, 'se-start': 0.8, 'se-land': 0.7, 'se-perfect': 0.75,
  'se-fall': 0.75, 'se-whoosh': 0.5, 'se-correct': 0.75, 'se-wrong': 0.7, 'se-cheer': 0.7,
  'jingle-open': 0.8, 'jingle-win': 0.8,
};

let AC: Ctx | null = null;

function ac(): Ctx | null {
  if (!state.soundOn()) return null;
  try {
    if (!AC) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!C) return null;
      try { AC = new C({ latencyHint: 'balanced' }); } catch { AC = new C(); }
    }
    if (AC.state === 'suspended') void AC.resume();
    return AC;
  } catch {
    return null;
  }
}

const MASTER = 1, BGLV = 0.42, OUT = 0.9, MAXV = 16;

let MG: GainNode | null = null;   // master (faded in after unlock)
let SFXB!: GainNode, BGB!: GainNode, CRB!: GainNode;
let NBUF!: AudioBuffer, CLAP!: AudioBuffer;
let AMB: GainNode | null = null;
let unlocked = false, audioReady = false, jingleEnd = 0, lastCheer = 0;
let curScreen = '';
const VC: number[] = [];

/** voice cap: refuse a sound when too many are already playing */
function slot(t: number, d: number): boolean {
  const now = AC!.currentTime;
  for (let i = VC.length - 1; i >= 0; i--) if (VC[i] < now) VC.splice(i, 1);
  if (VC.length >= MAXV) return false;
  VC.push(t + d);
  return true;
}

/** the AudioContext with the whole mixing chain built */
function audio(): Ctx | null {
  const a = ac();
  if (!a) return null;
  if (!MG) {
    MG = a.createGain(); MG.gain.value = 0;
    const hp = a.createBiquadFilter(), cp = a.createDynamicsCompressor(), out = a.createGain();
    hp.type = 'highpass'; hp.frequency.value = 90; hp.Q.value = 0.5;
    // limiter: only catches peaks, so recorded music keeps its dynamics
    cp.threshold.value = -4; cp.knee.value = 2; cp.ratio.value = 20; cp.attack.value = 0.003; cp.release.value = 0.25;
    out.gain.value = OUT;
    MG.connect(hp); hp.connect(cp); cp.connect(out); out.connect(a.destination);
    SFXB = a.createGain(); SFXB.gain.value = 0.7; SFXB.connect(MG);
    BGB = a.createGain(); BGB.gain.value = BGLV; BGB.connect(MG);
    CRB = a.createGain(); CRB.gain.value = 0.6; CRB.connect(MG);
    const nl = a.sampleRate * 2; NBUF = a.createBuffer(1, nl, a.sampleRate);
    const nd = NBUF.getChannelData(0); for (let i = 0; i < nl; i++) nd[i] = Math.random() * 2 - 1;
    const cl = a.sampleRate * 3; CLAP = a.createBuffer(1, cl, a.sampleRate);
    const cd = CLAP.getChannelData(0);
    for (let k = 0; k < 700; k++) {
      const st = Math.floor(Math.random() * (cl - 1200)), amp = 0.25 + Math.random() * 0.75, len = 150 + Math.floor(Math.random() * 450);
      for (let i = 0; i < len && st + i < cl; i++) cd[st + i] += (Math.random() * 2 - 1) * amp * Math.exp(-i / (len * 0.22));
    }
    let pk = 0; for (let i = 0; i < cl; i++) pk = Math.max(pk, Math.abs(cd[i]));
    for (let i = 0; i < cl; i++) cd[i] *= 0.8 / pk;
  }
  return a;
}

// ---------- loading files ----------
const RAW = new Map<string, Promise<ArrayBuffer | null>>();
const BUF = new Map<string, AudioBuffer>();
const LOADING = new Map<string, Promise<AudioBuffer | null>>();
const BGM_KEEP = 2; // decoded BGM is big: keep only the last two tracks in memory
const bgmOrder: string[] = [];

function raw(name: string): Promise<ArrayBuffer | null> {
  let p = RAW.get(name);
  if (!p) {
    p = fetch(URLS[name]).then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null);
    RAW.set(name, p);
  }
  return p;
}

function decode(ab: ArrayBuffer): Promise<AudioBuffer> {
  return new Promise((res, rej) => {
    // decodeAudioData detaches its input: give it a copy so the file can be decoded again later
    const p = AC!.decodeAudioData(ab.slice(0), res, rej) as Promise<AudioBuffer> | undefined;
    if (p && typeof p.then === 'function') p.then(res, rej);
  });
}

/** the decoded sound for a slot name (after fallbacks), or null when there is no file */
function load(slotName: string): Promise<AudioBuffer | null> {
  const name = fileFor(slotName);
  if (!name || !AC) return Promise.resolve(null);
  const have = BUF.get(name);
  if (have) return Promise.resolve(have);
  let p = LOADING.get(name);
  if (!p) {
    p = raw(name)
      .then((ab) => (ab ? decode(ab) : null))
      .then((b) => {
        if (b) {
          BUF.set(name, b);
          if (name.startsWith('bgm-')) {
            bgmOrder.push(name);
            while (bgmOrder.length > BGM_KEEP) {
              const old = bgmOrder.shift()!;
              if (old !== BG?.name) BUF.delete(old);
            }
          }
        }
        return b;
      })
      .catch(() => null)
      .finally(() => LOADING.delete(name));
    LOADING.set(name, p);
  }
  return p;
}

/** effects and jingles are small: decode them all once audio is awake */
function preload(): void {
  for (const n of Object.keys(URLS)) if (!n.startsWith('bgm-')) void load(n);
}

/** play a one-shot sound; returns its length (0 when it did not play) */
function play(slotName: string, vol = 1, bus: GainNode = SFXB, when = 0): number {
  const a = AC;
  if (!a || !audioReady || !MG) return 0;
  const name = fileFor(slotName);
  if (!name) return 0;
  const b = BUF.get(name);
  if (!b) { void load(slotName); return 0; }
  const t = Math.max(a.currentTime, when) + 0.005;
  if (!slot(t, b.duration)) return 0;
  const s = a.createBufferSource(), g = a.createGain();
  s.buffer = b; g.gain.value = vol * (VOL[slotName] ?? VOL[name] ?? 0.7);
  s.connect(g); g.connect(bus); s.start(t);
  s.onended = () => { try { g.disconnect(); } catch { /* gone */ } };
  return b.duration;
}

// ---------- BGM (looping files) ----------
interface Bgm { name: string; src: AudioBufferSourceNode | null; g: GainNode; }
let BG: Bgm | null = null;
let bgWant = '';

function stopBgm(fade = 0.4): void {
  if (!BG || !AC) return;
  const { g, src } = BG, t = AC.currentTime;
  g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + fade);
  try { src?.stop(t + fade + 0.05); } catch { /* not started */ }
  setTimeout(() => { try { g.disconnect(); } catch { /* gone */ } }, (fade + 0.5) * 1000);
  BG = null;
}

function playBgm(slotName: string): void {
  const a = AC;
  const name = fileFor(slotName);
  bgWant = name ?? '';
  if (!a || !name) { stopBgm(); return; }
  if (BG && BG.name === name) return;
  stopBgm();
  const g = a.createGain(); g.gain.value = 0; g.connect(BGB);
  const cur: Bgm = { name, src: null, g };
  BG = cur;
  void load(slotName).then((b) => {
    if (!b || BG !== cur || bgWant !== name || !AC) return;
    const s = AC.createBufferSource(); s.buffer = b; s.loop = true;
    s.connect(g);
    const t = Math.max(AC.currentTime + 0.05, jingleEnd);
    s.start(t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.6);
    cur.src = s;
  });
}

/** a short tune (opening / winner); the BGM waits until it is over */
function jingle(slotName: string): boolean {
  const a = AC;
  if (!a || !fileFor(slotName)) return false;
  const d = play(slotName, 1, BGB);
  if (!d) return false;
  stopBgm(0.25);
  jingleEnd = a.currentTime + d;
  return true;
}

// ---------- crowd: a soft, muffled murmur that swells for cheers ----------
function crowdBed(lv: number): void {
  const a = audio(); if (!a) return;
  if (!AMB) {
    const s = a.createBufferSource(); s.buffer = NBUF; s.loop = true;
    const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 600; bp.Q.value = 0.5;
    const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1200;
    const g = a.createGain(); g.gain.value = 0;
    const lfo = a.createOscillator(); lfo.frequency.value = 0.17;
    const lg = a.createGain(); lg.gain.value = 0.008;
    lfo.connect(lg); lg.connect(g.gain); s.connect(bp); bp.connect(lp); lp.connect(g); g.connect(CRB); s.start(); lfo.start();
    AMB = g;
  }
  const t = a.currentTime;
  AMB.gain.cancelScheduledValues(t); AMB.gain.setTargetAtTime(lv, t, 0.6);
}
function adsr(g: GainNode, t: number, at: number, pk: number, d: number, rel: number): void {
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + at); g.gain.setValueAtTime(pk, t + Math.max(at, d - rel)); g.gain.linearRampToValueAtTime(0, t + d);
}
function voices(lv: number, dur: number, rise = true, form = 750): void {
  const a = AC!, t = a.currentTime + 0.02, n = Math.round(2 + 3 * lv);
  for (let i = 0; i < n; i++) {
    const f0 = 200 + Math.random() * 260, st = t + Math.random() * 0.35, d = dur * (0.45 + Math.random() * 0.45);
    if (!slot(st, d)) return;
    const o = a.createOscillator(); o.type = 'triangle';
    o.frequency.setValueAtTime(f0 * (rise ? 0.88 : 1.2), st);
    o.frequency.linearRampToValueAtTime(f0 * (rise ? 1.25 : 0.8), st + (rise ? 0.28 : d * 0.8));
    if (rise) o.frequency.linearRampToValueAtTime(f0 * 1.05, st + d);
    const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = form * (0.8 + Math.random() * 0.6); bp.Q.value = 2;
    const g = a.createGain(); adsr(g, st, 0.12, 0.05 * lv, d, d * 0.5);
    o.connect(bp); bp.connect(g); g.connect(CRB); o.start(st); o.stop(st + d + 0.05);
  }
}
function clap(lv = 1, dur = 2.5): void {
  const a = audio(); if (!a) return;
  const t = a.currentTime + 0.05, s = a.createBufferSource(); s.buffer = CLAP; s.loop = true;
  const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2000; bp.Q.value = 0.6;
  const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5000;
  const g = a.createGain();
  adsr(g, t, 0.2, 0.13 * lv, dur, dur * 0.4); s.connect(bp); bp.connect(lp); lp.connect(g); g.connect(CRB); s.start(t, Math.random() * 0.4); s.stop(t + dur + 0.05);
}
/** lowers the music for a moment so a cheer comes through without the mix getting louder */
function duck(dur: number): void {
  if (!BGB || !AC) return;
  const t = AC.currentTime;
  BGB.gain.cancelScheduledValues(t); BGB.gain.setValueAtTime(BGB.gain.value, t);
  BGB.gain.linearRampToValueAtTime(BGLV * 0.6, t + 0.12); BGB.gain.setTargetAtTime(BGLV, t + dur * 0.6, 0.5);
}
function cheer(lv = 1, dur = 2.2, at = 0.3, withClap = true): void {
  const a = audio(); if (!a || !unlocked || !audioReady) return;
  if (a.currentTime - lastCheer < 0.6 && lv < 0.9) return;
  lastCheer = a.currentTime;
  if (fileFor('se-cheer')) {
    const d = play('se-cheer', lv, CRB);
    if (d) duck(Math.min(d, dur + 1));
    return;
  }
  const t = a.currentTime + 0.02;
  const s = a.createBufferSource(); s.buffer = NBUF; s.loop = true; s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  const bp = a.createBiquadFilter(), lp = a.createBiquadFilter(), g = a.createGain();
  bp.type = 'bandpass'; bp.Q.value = 0.7; bp.frequency.setValueAtTime(560, t); bp.frequency.linearRampToValueAtTime(760, t + dur * 0.4);
  lp.type = 'lowpass'; lp.frequency.value = 1800;
  adsr(g, t, at, 0.16 * lv, dur, dur * 0.5); s.connect(bp); bp.connect(lp); lp.connect(g); g.connect(CRB);
  voices(lv, dur);
  if (withClap) clap(lv * 0.8, dur * 1.1);
  duck(dur);
}

// ---------- screens ----------
const SCR_BGM: Record<string, string> = { 's-title': 'bgm-title', 's-select': 'bgm-menu', 's-events': 'bgm-menu', 's-game': 'bgm-play', 's-harvest': 'bgm-play', 's-quiz': 'bgm-quiz', 's-result': 'bgm-result' };
const SCR_BED: Record<string, number> = { 's-title': 0.04, 's-select': 0.028, 's-events': 0.028, 's-game': 0.015, 's-harvest': 0.015, 's-quiz': 0.008, 's-result': 0.04 };

function musicFor(id: string): void {
  if (!unlocked || !audioReady || !state.soundOn() || !audio()) return;
  crowdBed(SCR_BED[id] ?? 0.03);
  const name = SCR_BGM[id];
  if (name) playBgm(name);
}

/** older Safari returns nothing from resume() */
function after(p: Promise<void> | undefined, fn: () => void): void {
  if (p && typeof p.then === 'function') p.then(fn, fn);
  else fn();
}

/** The first tap wakes the audio; sound starts a moment later and fades in. */
function unlock(): void {
  if (unlocked || !audio()) return;
  unlocked = true;
  preload();
  const first = curScreen === 's-title';
  const go = () => setTimeout(() => {
    if (!state.soundOn() || !AC || !MG) return;
    audioReady = true;
    const t = AC.currentTime;
    MG.gain.cancelScheduledValues(t); MG.gain.setValueAtTime(0, t); MG.gain.linearRampToValueAtTime(MASTER, t + 0.25);
    if (first) {
      crowdBed(SCR_BED[curScreen] ?? 0.03);
      // the opening jingle may still be decoding: give it a moment
      void load('jingle-open').then(() => { if (curScreen === 's-title') jingle('jingle-open'); musicFor(curScreen); });
      setTimeout(() => cheer(0.5, 3.4, 1, false), 900);
      return;
    }
    musicFor(curScreen);
  }, 200);
  try {
    if (AC!.state !== 'running') after(AC!.resume(), go);
    else go();
  } catch {
    go();
  }
}
document.addEventListener('pointerdown', unlock, true);
document.addEventListener('keydown', unlock, true);
// silence while the tab is hidden, fade back in when it returns
document.addEventListener('visibilitychange', () => {
  if (!AC) return;
  try {
    if (document.hidden) {
      if (MG) { MG.gain.cancelScheduledValues(AC.currentTime); MG.gain.setValueAtTime(0, AC.currentTime); }
      void AC.suspend();
    } else if (unlocked && state.soundOn()) {
      const back = () => setTimeout(() => {
        if (!MG || !AC || document.hidden) return;
        const t = AC.currentTime;
        MG.gain.cancelScheduledValues(t); MG.gain.setValueAtTime(0, t); MG.gain.linearRampToValueAtTime(MASTER, t + 0.3);
      }, 150);
      after(AC.resume(), back);
    }
  } catch { /* ignore */ }
});

/** true once the audio is awake (sounds before the first tap are skipped) */
export const audioLive = (): boolean => !!AC && AC.state === 'running' && audioReady;

/** names of the sound files that are in place (for checking) */
export const soundFiles = (): string[] => Object.keys(URLS).sort();
/** the BGM file that is playing now ('' when none) */
export const nowPlaying = (): string => (BG?.src ? BG.name : '');

export const music = {
  /** call on every screen change */
  screen(id: string): void {
    curScreen = id;
    musicFor(id);
  },
  /** last 10 seconds: the music runs a little faster */
  hurry(on: boolean): void {
    if (BG?.src && AC) BG.src.playbackRate.setTargetAtTime(on ? 1.07 : 1, AC.currentTime, 0.3);
  },
  cheer,
  /** after the sound setting changed */
  toggled(): void {
    if (state.soundOn()) {
      if (!unlocked) { unlock(); return; }
      if (!audio() || !MG || !AC) return;
      audioReady = true;
      MG.gain.cancelScheduledValues(AC.currentTime); MG.gain.setTargetAtTime(MASTER, AC.currentTime, 0.1);
      musicFor(curScreen);
    } else if (MG && AC) {
      stopBgm();
      MG.gain.cancelScheduledValues(AC.currentTime); MG.gain.setTargetAtTime(0, AC.currentTime, 0.05);
    }
  },
};

export const sfx = {
  /** call from a user gesture so iOS unlocks audio */
  unlock(): void { audio(); },
  /** any ordinary button */
  button(): void { play('se-button'); },
  count(): void { play('se-count'); },
  start(): void { play('se-start'); },
  land(): void { play('se-land'); },
  perfect(): void { play('se-perfect'); },
  fall(): void { play('se-fall'); },
  whoosh(): void { play('se-whoosh'); },
  /** the event wheel turned one step */
  tick(): void { play('se-select'); },
  ok(): void { play('se-correct'); cheer(0.3, 1.1); },
  ng(): void { play('se-wrong'); },
  /** end of an event: winner's jingle with applause */
  end(): void {
    if (!unlocked || !MG || !audioReady) return;
    jingle('jingle-win');
    cheer(0.8, 2.6);
  },
};
