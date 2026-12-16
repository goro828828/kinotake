import { state } from '../state';
import { PLAY_LIMIT_ENABLED } from '../game/config';
import { sfx, music } from '../sound';
import { charImg } from '../assets/art';

export const $ = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} not found`);
  return el as T;
};

export const fmt = (n: number): string => n.toLocaleString('ja-JP');

export type ScreenId = 's-title' | 's-select' | 's-events' | 's-game' | 's-harvest' | 's-quiz' | 's-result';

let backTo: (() => void) | null = null;
let quitFn: (() => void) | null = null;

/** Shows one screen. `back` puts a ‹ button in the header that runs it. */
export function showScreen(id: ScreenId, barText: string, back?: () => void): void {
  document.querySelectorAll<HTMLElement>('.screen').forEach((s) => s.classList.toggle('on', s.id === id));
  $('barTitle').textContent = barText;
  backTo = back ?? null;
  $('back').hidden = !back;
  setQuit(null);
  music.screen(id);
}

export function initBack(): void {
  $('back').addEventListener('click', () => backTo?.());
  // やめる: every game can be left midway (after a confirm; no points are added)
  $('quit').addEventListener('click', () => { if (quitFn) $('dlg').hidden = false; });
  $('dlgNo').addEventListener('click', () => { $('dlg').hidden = true; });
  $('dlgYes').addEventListener('click', () => { const f = quitFn; $('dlg').hidden = true; f?.(); });
}

/** Shows the やめる button in the header while a game runs (call after showScreen). */
export function setQuit(fn: (() => void) | null): void {
  quitFn = fn;
  $('quit').hidden = !fn;
  $('dlg').hidden = true;
}

export const quitHtml = `<div class="dlg" id="dlg" hidden role="dialog" aria-modal="true" aria-labelledby="dlgT"><div class="dlg-box"><p id="dlgT">ゲームをやめますか？</p><small>ここまでのポイントは、陣営に入りません</small><div class="dlg-acts"><button class="btn line" id="dlgNo" type="button">つづける</button><button class="btn dark" id="dlgYes" type="button">やめる</button></div></div></div>`;

/** Shakes the whole app once (big moments). */
export function shake(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const app = $('app');
  app.classList.remove('shake');
  void app.offsetWidth;
  app.classList.add('shake');
}

export const wait = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

export function isOn(id: ScreenId): boolean {
  return $(id).classList.contains('on');
}

let toastTimer = 0;
export function toast(msg: string): void {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove('on'), 1800);
}

/** Render the kinoko/takenoko points bar. */
export function teamBar(prefix: string, pts = state.teamPoints()): void {
  const sum = pts.kino + pts.take || 1;
  $(`${prefix}K`).innerHTML = `きのこ陣営<b>${fmt(pts.kino)}</b>`;
  $(`${prefix}T`).innerHTML = `たけのこ陣営<b>${fmt(pts.take)}</b>`;
  $(`${prefix}BK`).style.width = `${(pts.kino / sum) * 100}%`;
  $(`${prefix}BT`).style.width = `${(pts.take / sum) * 100}%`;
}

export function teamBarHtml(prefix: string, title: string): string {
  return `
    <div class="score-card">
      <div class="ttl">${title}</div>
      <div class="tb-lbl"><span id="${prefix}K"></span><span id="${prefix}T"></span></div>
      <div class="tb"><i id="${prefix}BK" style="background:var(--mango)"></i><i id="${prefix}BT" style="background:var(--pista)"></i></div>
    </div>`;
}

export function playsText(): string {
  if (!PLAY_LIMIT_ENABLED) return '';
  return `今日のプレイ　残り ${state.remaining()} / ${state.limit()} 回`;
}

/** 3, 2, 1, START! on an overlay element; returns a cancel function. */
export function countdown(el: HTMLElement, onDone: () => void): () => void {
  const timers: number[] = [];
  el.hidden = false;
  el.innerHTML = '';
  ['3', '2', '1', 'START!'].forEach((txt, i) => {
    timers.push(window.setTimeout(() => {
      // a fresh element restarts the pop animation
      el.innerHTML = `<span class="${txt === 'START!' ? 'go' : ''}">${txt}</span>`;
      txt === 'START!' ? sfx.start() : sfx.count();
    }, i * 650));
  });
  timers.push(window.setTimeout(() => {
    el.hidden = true;
    onDone();
  }, 3 * 650 + 450));
  return () => {
    timers.forEach((t) => clearTimeout(t));
    el.hidden = true;
  };
}

/** Camp badge (icon + name) used on the events screen. */
export function campBadge(el: HTMLElement, team: 'kino' | 'take'): void {
  const k = team === 'kino';
  el.className = `camp-badge ${k ? 'k' : 't'}`;
  el.innerHTML = `${charImg(team)}${k ? 'きのこ陣営' : 'たけのこ陣営'}`;
}
