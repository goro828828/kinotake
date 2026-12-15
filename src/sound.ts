// Sound: BGM, jingles and effects come from audio files (free sound libraries, chosen by the
// client) placed in src/assets/audio/ — see the README there for the file names. A sound whose
// file is missing is simply silent (cheers and the crowd murmur included).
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
  'se-fall': 0.75, 'se-whoosh': 0.5, 'se-correct': 0.75, 'se-wrong': 0.7, 'se-cheer': 0.7, 'amb-crowd': 0.3,
  'jingle-open': 0.8, 'jingle-win': 0.8, 'jingle-start': 0.8,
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
let AMB: { g: GainNode; src: AudioBufferSourceNode | null } | null = null;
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
function play(slotName: string, vol = 1, bus: GainNode = SFXB, when = 0, len = 0): number {
  const a = AC;
  if (!a || !audioReady || !MG) return 0;
  const name = fileFor(slotName);
  if (!name) return 0;
  const b = BUF.get(name);
  if (!b) { void load(slotName); return 0; }
  const t = Math.max(a.currentTime, when) + 0.005;
  if (!slot(t, b.duration)) return 0;
  const s = a.createBufferSource(), g = a.createGain();
  const v = vol * (VOL[slotName] ?? VOL[name] ?? 0.7);
  s.buffer = b; g.gain.value = v;
  s.connect(g); g.connect(bus); s.start(t);
  // cut a long sound short with a gentle fade
  if (len > 0 && len < b.duration) {
    g.gain.setValueAtTime(v, t + len); g.gain.linearRampToValueAtTime(0, t + len + 0.7);
    s.stop(t + len + 0.75);
    return len + 0.7;
  }
  s.onended = () => { try { g.disconnect(); } catch { /* gone */ } };
  return b.duration;
}

/** mp3 files carry a few ms of silence at both ends: skip it so a loop has no gap */
function seamless(s: AudioBufferSourceNode, b: AudioBuffer): void {
  const ch = b.getChannelData(0), th = 0.002, sr = b.sampleRate, lim = Math.min(ch.length, sr * 0.2);
  let a = 0; while (a < lim && Math.abs(ch[a]) < th) a++;
  let e = ch.length - 1; while (e > ch.length - lim && Math.abs(ch[e]) < th) e--;
  if (e - a > sr) { s.loopStart = a / sr; s.loopEnd = (e + 1) / sr; }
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
    const s = AC.createBufferSource(); s.buffer = b; s.loop = true; seamless(s, b);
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

// ---------- crowd: recorded files only (amb-crowd = murmur loop, se-cheer = "わーっ") ----------
/** the stadium murmur under the music; lv is relative (1 = full) */
function crowdBed(lv: number): void {
  const a = audio(); if (!a || !fileFor('amb-crowd')) return;
  if (!AMB) {
    const g = a.createGain(); g.gain.value = 0; g.connect(CRB);
    const cur = { g, src: null as AudioBufferSourceNode | null };
    AMB = cur;
    void load('amb-crowd').then((b) => {
      if (!b || !AC) return;
      const s = AC.createBufferSource(); s.buffer = b; s.loop = true; seamless(s, b); s.connect(g); s.start();
      cur.src = s;
    });
  }
  const t = a.currentTime;
  AMB.g.gain.cancelScheduledValues(t); AMB.g.gain.setTargetAtTime(lv * (VOL['amb-crowd'] ?? 0.3), t, 0.6);
}
/** lowers the music for a moment so a cheer comes through without the mix getting louder */
function duck(dur: number): void {
  if (!BGB || !AC) return;
  const t = AC.currentTime;
  BGB.gain.cancelScheduledValues(t); BGB.gain.setValueAtTime(BGB.gain.value, t);
  BGB.gain.linearRampToValueAtTime(BGLV * 0.6, t + 0.12); BGB.gain.setTargetAtTime(BGLV, t + dur * 0.6, 0.5);
}
/** a cheer ("わーっ") from the se-cheer file; silent when there is no file */
function cheer(lv = 1, dur = 2.2): void {
  const a = audio(); if (!a || !unlocked || !audioReady) return;
  if (a.currentTime - lastCheer < 0.6 && lv < 0.9) return;
  lastCheer = a.currentTime;
  const d = play('se-cheer', lv, CRB, 0, dur);
  if (d) duck(Math.min(d, dur + 1));
}

// ---------- screens ----------
const SCR_BGM: Record<string, string> = { 's-title': 'bgm-title', 's-select': 'bgm-menu', 's-events': 'bgm-menu', 's-game': 'bgm-play', 's-harvest': 'bgm-play', 's-quiz': 'bgm-quiz', 's-result': 'bgm-result' };
const SCR_BED: Record<string, number> = { 's-title': 1, 's-select': 0.7, 's-events': 0.7, 's-game': 0.4, 's-harvest': 0.4, 's-quiz': 0.2, 's-result': 1 };

function musicFor(id: string): void {
  if (!unlocked || !audioReady || !state.soundOn() || !audio()) return;
  crowdBed(SCR_BED[id] ?? 0.7);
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
      crowdBed(SCR_BED[curScreen] ?? 0.7);
      // the opening jingle may still be decoding: give it a moment
      void load('jingle-open').then(() => { if (curScreen === 's-title') jingle('jingle-open'); musicFor(curScreen); });
      setTimeout(() => cheer(0.5, 3.4), 900);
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

/**
 * streak steps on a major pentatonic (ド レ ミ ソ ラ ド レ ミ): the bright, "combo" kind of rise
 * games use, rather than a plain school scale. It stops rising at the last step.
 */
const SCALE = [72, 74, 76, 79, 81, 84, 86, 88];

/** one voice of the combo sound: a soft square (filtered) under a triangle, with a tiny upward bend */
function blip(f: number, t: number, len: number, vol: number): void {
  const a = AC!;
  const g = a.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.005); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; lp.Q.value = 0.3;
  lp.connect(g); g.connect(SFXB);
  for (const [type, v] of [['triangle', 1], ['square', 0.22]] as const) {
    const o = a.createOscillator(), og = a.createGain();
    o.type = type; og.gain.value = v;
    o.frequency.setValueAtTime(f * 0.94, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.025);
    o.connect(og); og.connect(lp); o.start(t); o.stop(t + len + 0.02);
  }
  setTimeout(() => { try { g.disconnect(); } catch { /* gone */ } }, (t - a.currentTime + len) * 1000 + 300);
}

/**
 * the streak sound: a bouncy "ピロン♪" (the note, then the octave above it), with a little
 * sparkle on top once the streak is high
 */
function combo(step: number): void {
  const a = AC;
  if (!a || !audioReady || !MG) return;
  const k = Math.max(1, Math.min(SCALE.length, step));
  const f = 440 * Math.pow(2, (SCALE[k - 1] - 69) / 12), t = a.currentTime + 0.01;
  if (!slot(t, 0.5)) return;
  blip(f, t, 0.12, 0.16);
  blip(f * 2, t + 0.075, 0.32, 0.13);
  if (k >= 5) {
    // sparkle: two quick high glints
    for (const [d, m] of [[0.13, 3], [0.19, 4]] as const) {
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(0.05, t + d + 0.004); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.25);
      o.connect(g); g.connect(SFXB); o.start(t + d); o.stop(t + d + 0.27);
    }
  }
}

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
  /**
   * the streak sound (PERFECT ×N, N段突破, combos…): rises one step each time on a bright
   * pentatonic and stops rising at step 8
   */
  scale(step: number): void { combo(step); },
  /** the event is about to start: a trumpet fanfare (jingle-start file) */
  fanfare(): void { if (audioReady) { const d = play('jingle-start', 1, BGB); if (d) duck(d); } },
  /** end of an event: winner's jingle with applause */
  end(): void {
    if (!unlocked || !MG || !audioReady) return;
    jingle('jingle-win');
    cheer(0.8, 2.6);
  },
};
