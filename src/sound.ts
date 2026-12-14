// Sound: effects, original Olympic-style BGM per screen, and crowd cheers, all synthesized live
// with Web Audio (no recordings). Ported from the "カットイン演出版" artifact, iPhone-safe mix:
// one AudioContext with a roomier buffer, low level, no deep bass, soft waveforms, a cap on how
// many notes sound at once, and a limiter at the very end so the phone speaker never crackles.
import { state } from './state';

type Ctx = AudioContext;
type Note = [start: number, midi: number, beats?: number];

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

const MID = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const MASTER = 1.2, BGLV = 0.5, OUT = 0.9, MAXV = 24;

let MG: GainNode | null = null;   // master (faded in after unlock)
let SFXB!: GainNode, BGB!: GainNode, CRB!: GainNode, ECHO!: GainNode;
let NBUF!: AudioBuffer, CLAP!: AudioBuffer;
let WB!: PeriodicWave, WP!: PeriodicWave;
let AMB: GainNode | null = null;
let unlocked = false, audioReady = false, stingEnd = 0, lastCheer = 0, SCHED = 0;
let curScreen = '';
const VC: number[] = [];

/** voice cap: refuse a note when too many are already sounding */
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
    const h1 = a.createBiquadFilter(), h2 = a.createBiquadFilter(), lp = a.createBiquadFilter(), cp = a.createDynamicsCompressor(), out = a.createGain();
    h1.type = 'highpass'; h2.type = 'highpass'; h1.frequency.value = 170; h2.frequency.value = 170; h1.Q.value = -3; h2.Q.value = -3;
    lp.type = 'lowpass'; lp.frequency.value = 9000; lp.Q.value = -3;
    cp.threshold.value = -6; cp.knee.value = 3; cp.ratio.value = 20; cp.attack.value = 0.002; cp.release.value = 0.2;
    out.gain.value = OUT;
    MG.connect(h1); h1.connect(h2); h2.connect(lp); lp.connect(cp); cp.connect(out); out.connect(a.destination);
    SFXB = a.createGain(); SFXB.gain.value = 0.5; SFXB.connect(MG);
    BGB = a.createGain(); BGB.gain.value = BGLV; BGB.connect(MG);
    CRB = a.createGain(); CRB.gain.value = 0.6; CRB.connect(MG);
    // a light stadium echo instead of a heavy reverb
    ECHO = a.createGain(); ECHO.gain.value = 0.12;
    const dl = a.createDelay(0.5); dl.delayTime.value = 0.17;
    const fb = a.createGain(); fb.gain.value = 0.28;
    const el = a.createBiquadFilter(); el.type = 'lowpass'; el.frequency.value = 2400;
    ECHO.connect(dl); dl.connect(el); el.connect(fb); fb.connect(dl); el.connect(MG);
    const pw = (h: number[]) => {
      const re = new Float32Array(h.length + 1), im = new Float32Array(h.length + 1);
      h.forEach((v, i) => { im[i + 1] = v; });
      return a.createPeriodicWave(re, im);
    };
    WB = pw([1, 0.5, 0.34, 0.2, 0.12, 0.07, 0.04]); WP = pw([1, 0.22, 0.08]);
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

// ---------- building blocks ----------
function nsrc(t: number, d: number): AudioBufferSourceNode {
  const s = AC!.createBufferSource(); s.buffer = NBUF; s.loop = true; s.start(t, Math.random() * 1.5); s.stop(t + d + 0.05);
  return s;
}
function adsr(g: GainNode, t: number, at: number, pk: number, d: number, rel: number): void {
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + at); g.gain.setValueAtTime(pk, t + Math.max(at, d - rel)); g.gain.linearRampToValueAtTime(0, t + d);
}
function perc(g: GainNode, t: number, at: number, pk: number, d: number): void {
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + at); g.gain.exponentialRampToValueAtTime(pk * 0.003 + 1e-5, t + d); g.gain.linearRampToValueAtTime(0, t + d + 0.02);
}
function osc(w: 'B' | 'P' | OscillatorType, f: number): OscillatorNode {
  const s = AC!.createOscillator();
  if (w === 'B') s.setPeriodicWave(WB); else if (w === 'P') s.setPeriodicWave(WP); else s.type = w;
  s.frequency.value = f;
  return s;
}
const up = (m: number, lo: number) => { while (MID(m) < lo) m += 12; return m; };

/** short effect: soft waveform that fades in and out so nothing clicks */
function tone(f: number, d: number, type: OscillatorType = 'sine', g = 0.14, f2?: number | null, delay = 0): void {
  const a = audio(); if (!a) return;
  const t = a.currentTime + 0.01 + delay, o = a.createOscillator(), v = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + 0.006); v.gain.exponentialRampToValueAtTime(0.0005, t + d); v.gain.linearRampToValueAtTime(0, t + d + 0.02);
  o.connect(v); v.connect(SFXB); o.start(t); o.stop(t + d + 0.04);
}
function noise(d: number, f1: number, f2: number, g = 0.25): void {
  const a = audio(); if (!a) return;
  const t = a.currentTime + 0.01, s = nsrc(t, d), bp = a.createBiquadFilter(), v = a.createGain();
  bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.setValueAtTime(f1, t); bp.frequency.exponentialRampToValueAtTime(f2, t + d);
  v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + d * 0.3); v.gain.linearRampToValueAtTime(0, t + d);
  s.connect(bp); bp.connect(v); v.connect(SFXB);
}

// ---------- instruments ----------
function brass(o: AudioNode, t: number, m: number, d: number, v = 0.1): void {
  if (!slot(t, d)) return;
  const f = MID(m), s = osc('B', f), lp = AC!.createBiquadFilter(), g = AC!.createGain();
  lp.type = 'lowpass'; lp.Q.value = 0; lp.frequency.setValueAtTime(f * 1.5, t);
  lp.frequency.linearRampToValueAtTime(Math.min(f * 5, 4500), t + 0.06); lp.frequency.linearRampToValueAtTime(Math.min(f * 3, 3200), t + 0.3);
  s.connect(lp); lp.connect(g); adsr(g, t, 0.035, v, d + 0.04, 0.08); g.connect(o); g.connect(ECHO); s.start(t); s.stop(t + d + 0.08);
}
function pad(o: AudioNode, t: number, m: number, d: number, v = 0.035): void {
  if (!slot(t, d)) return;
  const s = osc('P', MID(m)), lp = AC!.createBiquadFilter(), g = AC!.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 1400;
  s.connect(lp); lp.connect(g); adsr(g, t, Math.min(0.3, d * 0.3), v, d + 0.05, Math.min(0.35, d * 0.3)); g.connect(o); s.start(t); s.stop(t + d + 0.1);
}
function bassN(o: AudioNode, t: number, m: number, d: number, v = 0.16): void {
  m = up(m, 110); if (!slot(t, d)) return;
  const s = osc('P', MID(m)), lp = AC!.createBiquadFilter(), g = AC!.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 900;
  s.connect(lp); lp.connect(g); adsr(g, t, 0.012, v, d + 0.03, 0.05); g.connect(o); s.start(t); s.stop(t + d + 0.06);
}
function bell(o: AudioNode, t: number, m: number, v = 0.05, d = 0.6): void {
  if (!slot(t, d)) return;
  const f = MID(m), g = AC!.createGain(), s = osc('sine', f), s2 = osc('sine', f * 2.76), g2 = AC!.createGain(); g2.gain.value = 0.3;
  s.connect(g); s2.connect(g2); g2.connect(g); perc(g, t, 0.004, v, d); g.connect(o); g.connect(ECHO);
  s.start(t); s2.start(t); s.stop(t + d + 0.04); s2.stop(t + d + 0.04);
}
function kick(o: AudioNode, t: number, v = 1): void {
  if (!slot(t, 0.2)) return;
  const s = osc('sine', 190), g = AC!.createGain();
  s.frequency.setValueAtTime(200, t); s.frequency.exponentialRampToValueAtTime(110, t + 0.1);
  perc(g, t, 0.003, 0.22 * v, 0.18); s.connect(g); g.connect(o); s.start(t); s.stop(t + 0.22);
}
function snare(o: AudioNode, t: number, v = 1): void {
  if (!slot(t, 0.16)) return;
  const n = nsrc(t, 0.18), bp = AC!.createBiquadFilter(), g = AC!.createGain();
  bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.7;
  perc(g, t, 0.002, 0.16 * v, 0.15); n.connect(bp); bp.connect(g); g.connect(o); g.connect(ECHO);
}
function hat(o: AudioNode, t: number, v = 1): void {
  if (!slot(t, 0.05)) return;
  const n = nsrc(t, 0.06), hp = AC!.createBiquadFilter(), g = AC!.createGain();
  hp.type = 'highpass'; hp.frequency.value = 7000;
  perc(g, t, 0.002, 0.05 * v, 0.045); n.connect(hp); hp.connect(g); g.connect(o);
}
function crash(o: AudioNode, t: number, v = 1): void {
  if (!slot(t, 1.5)) return;
  const n = nsrc(t, 1.6), hp = AC!.createBiquadFilter(), g = AC!.createGain();
  hp.type = 'highpass'; hp.frequency.value = 5000;
  perc(g, t, 0.006, 0.07 * v, 1.5); n.connect(hp); hp.connect(g); g.connect(o);
}
function timp(o: AudioNode, t: number, m: number, v = 1, d = 1.1): void {
  m = up(m, 130); if (!slot(t, d)) return;
  const f = MID(m), s = osc('sine', f), g = AC!.createGain();
  s.frequency.setValueAtTime(f * 1.3, t); s.frequency.exponentialRampToValueAtTime(f, t + 0.05);
  perc(g, t, 0.006, 0.2 * v, d); s.connect(g); g.connect(o); g.connect(ECHO); s.start(t); s.stop(t + d + 0.05);
}

// ---------- chords and scores (all original) ----------
const CH: Record<string, number[]> = { C: [48, 52, 55], G: [47, 50, 55], F: [45, 48, 53], Am: [45, 48, 52], Dm: [50, 53, 57], Bb: [46, 50, 53], A: [45, 49, 52], E: [44, 47, 52] };
const ROOT: Record<string, number> = { C: 36, G: 31, F: 29, Am: 33, Dm: 38, Bb: 34, A: 33, E: 28 };
function hits(list: Note[], b: number, spb: number, t: number, fn: (t: number, m: number, d: number) => void): void {
  for (const n of list) if (n[0] >= b && n[0] < b + 1) fn(t + (n[0] - b) * spb, n[1], (n[2] || 0.5) * spb);
}
const TITLE_MEL: Note[] = [[0, 67, 1.5], [1.5, 67, 0.5], [2, 72, 1], [3, 76, 1], [4, 74, 1.5], [5.5, 72, 0.5], [6, 67, 2], [8, 69, 1], [9, 72, 1], [10, 77, 1.5], [11.5, 76, 0.5], [12, 74, 3], [15, 67, 0.33], [15.33, 71, 0.33], [15.66, 74, 0.34],
  [16, 76, 1.5], [17.5, 74, 0.5], [18, 72, 1], [19, 67, 1], [20, 69, 1], [21, 71, 1], [22, 72, 1], [23, 76, 1], [24, 77, 1.5], [25.5, 76, 0.5], [26, 74, 1], [27, 71, 1], [28, 72, 3], [31, 67, 0.5], [31.5, 71, 0.5]];
const TITLE_CH = ['C', 'G', 'F', 'G', 'C', 'Am', 'Dm', 'C'];
const PLAY_CH = ['Am', 'F', 'C', 'G'];
const PLAY_RIFF: Note[] = [[0, 76, 0.5], [0.5, 79, 0.5], [1, 81, 1], [2.5, 79, 0.5], [3, 76, 1], [8, 77, 0.5], [8.5, 76, 0.5], [9, 74, 0.5], [9.5, 72, 0.5], [10, 74, 1], [11, 79, 1]];
const QUIZ_CH = ['Dm', 'Bb', 'C', 'A'];
const RES_MEL: Note[] = [[0, 76, 2], [2, 77, 1], [3, 79, 1], [4, 81, 2], [6, 79, 2], [8, 77, 1.5], [9.5, 76, 0.5], [10, 74, 2], [12, 72, 4]];
const RES_CH = ['C', 'F', 'G', 'C'];

interface Track { bpm: number; len: number; beat(o: AudioNode, t: number, b: number, spb: number, tr: Running): void }
interface Running { name: TrackName; def: Track; g: GainNode; next: number; b: number; hurry: boolean }
type TrackName = 'title' | 'menu' | 'play' | 'quiz' | 'result';

const TRACKS: Record<TrackName, Track> = {
  title: { bpm: 100, len: 32, beat(o, t, b, spb) {
    const bar = Math.floor(b / 4), bb = b % 4, ch = bar === 6 && bb >= 2 ? 'G' : TITLE_CH[bar];
    hits(TITLE_MEL, b, spb, t, (tt, m, d) => { brass(o, tt, m, d * 0.95, 0.07); bell(o, tt, m + 12, 0.015, 0.5); });
    if (bb === 0 || bb === 2) { CH[ch].forEach((m) => brass(o, t, m + 12, spb * 1.85, 0.02)); bassN(o, t, ROOT[ch], spb * 0.9, 0.12); timp(o, t, ROOT[ch] + 12, bb ? 0.35 : 0.6); }
    if (bb === 3) bassN(o, t + spb * 0.5, ROOT[ch] + 7, spb * 0.45, 0.1);
    snare(o, t, bb === 0 ? 0.9 : 0.45);
    if (bb === 1) snare(o, t + spb * 0.5, 0.3);
    if (bb === 3) { snare(o, t + spb * 0.25, 0.35); snare(o, t + spb * 0.5, 0.45); snare(o, t + spb * 0.75, 0.6); }
    if (b === 0 || b === 16) crash(o, t, 0.9);
  } },
  menu: { bpm: 118, len: 16, beat(o, t, b, spb) {
    const ch = ['C', 'Am', 'F', 'G'][Math.floor(b / 4)], bb = b % 4, c = CH[ch];
    for (let i = 0; i < 2; i++) bell(o, t + i * spb * 0.5, c[(bb * 2 + i) % 3] + 24, 0.035, 0.45);
    if (bb === 0) { c.forEach((m) => pad(o, t, m + 12, spb * 3.9, 0.022)); brass(o, t, c[2] + 12, spb * 0.3, 0.05); }
    bassN(o, t, ROOT[ch] + (bb === 2 ? 7 : 0), spb * 0.45, 0.13);
    hat(o, t + spb * 0.5, 0.6);
    if (bb % 2) snare(o, t, 0.35); else kick(o, t, 0.55);
  } },
  play: { bpm: 146, len: 16, beat(o, t, b, spb, tr) {
    const ch = PLAY_CH[Math.floor(b / 4)], bb = b % 4, c = CH[ch];
    kick(o, t, 0.9); if (bb % 2) snare(o, t, 0.75);
    hat(o, t + spb * 0.5, 0.8);
    if (tr.hurry) { hat(o, t + spb * 0.25, 0.5); hat(o, t + spb * 0.75, 0.5); }
    bassN(o, t, ROOT[ch] + 12, spb * 0.4, 0.15); bassN(o, t + spb * 0.5, ROOT[ch] + 24, spb * 0.35, 0.11);
    if (bb === 0) { c.forEach((m) => brass(o, t, m + 12, spb * 0.25, 0.025)); timp(o, t, ROOT[ch] + 12, 0.4, 0.5); }
    if (bb === 1) c.forEach((m) => brass(o, t + spb * 0.5, m + 12, spb * 0.25, 0.025));
    if (bb === 3) c.forEach((m) => brass(o, t, m + 12, spb * 0.45, 0.028));
    hits(PLAY_RIFF, b, spb, t, (tt, m, d) => brass(o, tt, m, d * 0.9, 0.05));
    if (b === 0) crash(o, t, 0.6);
  } },
  quiz: { bpm: 108, len: 16, beat(o, t, b, spb) {
    const ch = QUIZ_CH[Math.floor(b / 4)], bb = b % 4, c = CH[ch];
    bassN(o, t, ROOT[ch] + 12, spb * 0.2, 0.14); bassN(o, t + spb * 0.5, ROOT[ch] + 19, spb * 0.15, 0.07);
    hat(o, t, 0.7);
    if (bb === 0) c.forEach((m) => pad(o, t, m + 12, spb * 3.9, 0.018));
    if (bb === 1 || bb === 3) bell(o, t + spb * 0.5, c[bb === 1 ? 2 : 1] + 24, 0.025, 0.35);
  } },
  result: { bpm: 72, len: 16, beat(o, t, b, spb) {
    const ch = RES_CH[Math.floor(b / 4)], bb = b % 4, c = CH[ch];
    hits(RES_MEL, b, spb, t, (tt, m, d) => { brass(o, tt, m, d * 0.95, 0.08); bell(o, tt, m + 12, 0.018, 0.8); });
    if (bb === 0) { c.forEach((m) => pad(o, t, m + 12, spb * 3.95, 0.03)); c.forEach((m) => brass(o, t, m, spb * 1.9, 0.018)); bassN(o, t, ROOT[ch], spb * 3.8, 0.1); timp(o, t, ROOT[ch] + 12, 0.6, 1.6); }
    if (bb === 2) c.forEach((m) => brass(o, t, m, spb * 1.9, 0.016));
    if (b >= 12) for (let k = 0; k < 4; k++) timp(o, t + (k * spb) / 4, 43, 0.15 + 0.12 * (b - 12 + k / 4), 0.25);
    if (b === 0) crash(o, t, 0.7);
  } },
};

// ---------- sequencer ----------
let TR: Running | null = null;
function pump(): void {
  if (!TR || !AC) return;
  const now = AC.currentTime;
  if (TR.next < now - 0.1) TR.next = now + 0.05;
  while (TR.next < now + 0.25) {
    const spb = 60 / (TR.def.bpm * (TR.hurry ? 1.15 : 1));
    TR.def.beat(TR.g, TR.next, TR.b % TR.def.len, spb, TR);
    TR.next += spb; TR.b++;
  }
}
function stopTrack(): void {
  if (!TR || !AC) return;
  const g = TR.g, t = AC.currentTime;
  g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.4);
  setTimeout(() => { try { g.disconnect(); } catch { /* gone */ } }, 1500);
  TR = null;
}
function startTrack(name: TrackName): void {
  const a = audio(); if (!a) return;
  stopTrack();
  const g = a.createGain(); g.connect(BGB);
  TR = { name, def: TRACKS[name], g, next: a.currentTime + 0.08 + Math.max(stingEnd - a.currentTime, 0), b: 0, hurry: false };
  if (!SCHED) SCHED = window.setInterval(pump, 40);
  pump();
}

// ---------- fanfares (one-off) ----------
function stinger(notes: Note[], chords: [number, number[], number][], len: number): void {
  const a = audio(); if (!a) return;
  stopTrack();
  const t = a.currentTime + 0.06, o = a.createGain(); o.connect(BGB);
  notes.forEach(([s, m, d]) => { brass(o, t + s, m, d ?? 0.3, 0.08); bell(o, t + s, m + 12, 0.018, 0.6); });
  chords.forEach(([s, ms, d]) => { ms.forEach((m) => brass(o, t + s, m, d, 0.022)); timp(o, t + s, ms[0] - 12, 0.6, 1.4); crash(o, t + s, 0.6); });
  stingEnd = t + len;
  setTimeout(() => { try { o.disconnect(); } catch { /* gone */ } }, (len + 3) * 1000);
}
const fanfareOpen = () => stinger([[0, 67, 0.1], [0.13, 67, 0.1], [0.26, 67, 0.1], [0.4, 72, 0.75], [1.2, 76, 0.28], [1.5, 79, 0.28], [1.8, 84, 1.4]], [[0.4, [48, 55, 60, 64], 0.8], [1.8, [48, 55, 60, 64, 67], 1.4]], 3.3);
const fanfareWin = () => stinger([[0, 72, 0.14], [0.17, 76, 0.14], [0.34, 79, 0.14], [0.52, 84, 1.1]], [[0.52, [48, 55, 60, 64], 1.1]], 1.9);

// ---------- crowd: a soft, muffled murmur that swells for cheers (no bright noise bursts) ----------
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
function voices(lv: number, dur: number, rise = true, form = 750): void {
  const a = AC!, t = a.currentTime + 0.02, n = Math.round(2 + 3 * lv);
  for (let i = 0; i < n; i++) {
    const f0 = 200 + Math.random() * 260, st = t + Math.random() * 0.35, d = dur * (0.45 + Math.random() * 0.45);
    if (!slot(st, d)) return;
    const o = osc('triangle', f0);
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
  const t = a.currentTime + 0.02;
  const s = nsrc(t, dur), bp = a.createBiquadFilter(), lp = a.createBiquadFilter(), g = a.createGain();
  bp.type = 'bandpass'; bp.Q.value = 0.7; bp.frequency.setValueAtTime(560, t); bp.frequency.linearRampToValueAtTime(760, t + dur * 0.4);
  lp.type = 'lowpass'; lp.frequency.value = 1800;
  adsr(g, t, at, 0.16 * lv, dur, dur * 0.5); s.connect(bp); bp.connect(lp); lp.connect(g); g.connect(CRB);
  voices(lv, dur);
  if (withClap) clap(lv * 0.8, dur * 1.1);
  duck(dur);
}
function ooh(): void {
  const a = audio(); if (!a || !unlocked || !audioReady) return;
  voices(0.6, 1.3, false, 480);
}

// ---------- screens ----------
const SCR_TRACK: Record<string, TrackName> = { 's-title': 'title', 's-select': 'menu', 's-events': 'menu', 's-game': 'play', 's-harvest': 'play', 's-quiz': 'quiz', 's-result': 'result' };
const SCR_BED: Record<string, number> = { 's-title': 0.04, 's-select': 0.028, 's-events': 0.028, 's-game': 0.015, 's-harvest': 0.015, 's-quiz': 0.008, 's-result': 0.04 };

function musicFor(id: string): void {
  if (!unlocked || !audioReady || !state.soundOn() || !audio()) return;
  crowdBed(SCR_BED[id] ?? 0.03);
  const name = SCR_TRACK[id];
  if (!name || (TR && TR.name === name)) return;
  startTrack(name);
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
  const first = curScreen === 's-title';
  const go = () => setTimeout(() => {
    if (!state.soundOn() || !AC || !MG) return;
    audioReady = true;
    const t = AC.currentTime;
    MG.gain.cancelScheduledValues(t); MG.gain.setValueAtTime(0, t); MG.gain.linearRampToValueAtTime(MASTER, t + 0.25);
    if (first) { fanfareOpen(); crowdBed(SCR_BED[curScreen] ?? 0.03); setTimeout(() => cheer(0.5, 3.4, 1, false), 900); }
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

export const music = {
  /** call on every screen change */
  screen(id: string): void {
    curScreen = id;
    musicFor(id);
  },
  /** last 10 seconds: faster tempo and busier hi-hats */
  hurry(on: boolean): void {
    if (TR) TR.hurry = on;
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
      stopTrack();
      MG.gain.cancelScheduledValues(AC.currentTime); MG.gain.setTargetAtTime(0, AC.currentTime, 0.05);
    }
  },
};

export const sfx = {
  /** call from a user gesture so iOS unlocks audio */
  unlock(): void { audio(); },
  count(): void { tone(660, 0.12, 'triangle', 0.14); },
  start(): void { tone(990, 0.28, 'triangle', 0.15); tone(1480, 0.28, 'triangle', 0.08, null, 0.05); },
  land(): void { tone(330, 0.1, 'triangle', 0.2); },
  perfect(): void { tone(880, 0.1, 'triangle', 0.13); tone(1320, 0.18, 'triangle', 0.13, null, 0.08); },
  fall(): void { tone(520, 0.5, 'triangle', 0.12, 200); },
  catch(): void { tone(740, 0.08, 'triangle', 0.12); },
  bad(): void { tone(300, 0.25, 'triangle', 0.16, 190); },
  whoosh(): void { noise(0.38, 500, 3200, 0.16); },
  tick(): void { tone(1250, 0.035, 'square', 0.035); },
  ok(): void { tone(784, 0.1, 'triangle', 0.13); tone(1175, 0.2, 'triangle', 0.13, null, 0.09); cheer(0.3, 1.1); },
  ng(): void { tone(330, 0.3, 'triangle', 0.14, 220); ooh(); },
  /** end of an event: winner's fanfare with applause */
  end(): void {
    if (unlocked && MG && audioReady) { fanfareWin(); clap(1, 3.2); cheer(0.8, 2.6); }
    else [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.12, null, i * 0.12));
  },
};
