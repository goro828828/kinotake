// Start screen: the stadium builds up in steps — background, きのこ, たけのこ, the crowd, then the logo.
// A tap skips to the end. Sounds only play once audio is awake (browsers need a tap first).
import { confetti, CROWD, POW } from '../assets/art';
// the event logo (crown, laurels, ribbon) is one picture made by the client
import logoUrl from '../assets/img/logo.png';
// the start screen has its own character pictures (crowned きのこ, hatted たけのこ)
import kinoTitle from '../assets/img/kino-title.png';
import takeTitle from '../assets/img/take-title.png';

const titleImg = (src: string) => `<img class="art" src="${src}" alt="" draggable="false">`;
import { audioLive, music, sfx } from '../sound';
import { $, shake, showScreen } from './common';

export function titleHtml(): string {
  return `
  <section class="screen" id="s-title">
    <div class="t-bg" id="tBg"></div>
    <div class="t-lines"></div>
    <div class="conf" id="tConf"></div>
    <div class="t-logo"><h1><img class="t-logo-img" src="${logoUrl}" alt="きのたけカップ KINOTAKE CUP" draggable="false"></h1></div>
    <div class="t-chars">
      <div class="t-band k"><b>きのこ陣営 ENTRY!</b></div>
      <div class="t-band t"><b>たけのこ陣営 ENTRY!</b></div>
      <div class="k">${titleImg(kinoTitle)}<span class="pow">${POW}</span></div>
      <div class="t">${titleImg(takeTitle)}<span class="pow">${POW}</span></div>
      <div class="fans"><span class="crowd"><span class="bob"><img src="${CROWD.base}" alt="" draggable="false"><img class="fl l" src="${CROWD.fl}" alt="" draggable="false"><img class="fl r" src="${CROWD.fr}" alt="" draggable="false"></span></span></div>
    </div>
    <div class="t-foot">
      <button class="btn dark" id="startBtn" type="button">大会にエントリー</button>
      <small>遊んだ点数が、そのまま陣営への1票になる</small>
    </div>
    <div class="t-flash" id="tFlash"></div>
    <div class="t-skip">TAP TO SKIP</div>
  </section>`;
}

const PHASES = ['p1', 'p2', 'p3', 'p4', 'p5'];
let timers: number[] = [];

function flash(): void {
  const f = $('tFlash');
  f.classList.remove('on');
  void f.offsetWidth;
  f.classList.add('on');
}

function intro(): void {
  const ts = $('s-title');
  timers.forEach(clearTimeout);
  timers = [];
  ts.classList.remove(...PHASES, 'skip');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ts.classList.add(...PHASES); return; }
  void ts.offsetWidth;
  const at = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms));
  const hit = () => { flash(); shake(); if (audioLive()) sfx.land(); };
  at(60, () => { ts.classList.add('p1'); if (audioLive()) sfx.whoosh(); });
  at(850, () => { ts.classList.add('p2'); if (audioLive()) sfx.whoosh(); });
  at(1420, hit);
  at(1750, () => { ts.classList.add('p3'); if (audioLive()) sfx.whoosh(); });
  at(2320, hit);
  at(2700, () => { ts.classList.add('p4'); if (audioLive()) music.cheer(1, 2.6); });
  at(3300, () => { ts.classList.add('p5'); flash(); });
}

function skip(): void {
  const ts = $('s-title');
  if (ts.classList.contains('p5')) return;
  timers.forEach(clearTimeout);
  timers = [];
  ts.classList.add(...PHASES, 'skip');
}

export function initTitle(onStart: () => void): void {
  confetti($('tConf'), 26);
  $('s-title').addEventListener('pointerdown', skip);
  $('startBtn').addEventListener('click', () => { sfx.unlock(); onStart(); });
}

export function showTitle(): void {
  showScreen('s-title', 'きのたけカップ 地区大会');
  intro();
}
