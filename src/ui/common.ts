import { state } from '../state';
import { PLAY_LIMIT_ENABLED } from '../game/config';
import { sfx } from '../sound';

export const $ = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} not found`);
  return el as T;
};

export const fmt = (n: number): string => n.toLocaleString('ja-JP');

export type ScreenId = 's-select' | 's-events' | 's-game' | 's-harvest' | 's-quiz' | 's-result';

export function showScreen(id: ScreenId, barText: string): void {
  document.querySelectorAll<HTMLElement>('.screen').forEach((s) => s.classList.toggle('on', s.id === id));
  $('barTitle').textContent = barText;
}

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
  el.innerHTML = `<svg viewBox="0 0 100 120" aria-hidden="true"><use href="#${k ? 'km' : 'tp'}"/></svg>${k ? 'きのこ陣営' : 'たけのこ陣営'}`;
}
