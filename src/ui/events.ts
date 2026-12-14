// Event select: a rotating "stage select" wheel. Swipe / drag, ◀ ▶, arrow keys, or tap a token.
// Tapping the front token (or the play button) starts that event.
import { state, type Team } from '../state';
import { useSvg } from '../assets/sprites';
import { ART, ASP } from '../assets/art';
import { EVENTS, EVENT_ORDER, type EventId } from '../games';
import { $, campBadge, playsText, showScreen, toast } from './common';
import { audioLive, sfx } from '../sound';

const N = EVENT_ORDER.length;
/** stacking: two きのこ pictures on a tray (as in the カットイン演出版) */
const STACK_ICON = `<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="8" y="52" width="44" height="6" rx="3" fill="#a86a2a"/><image href="${ART.kino}" x="16" y="${52 - 28 * ASP.kino}" width="28" height="${28 * ASP.kino}"/><image href="${ART.kino}" x="18" y="${52 - 28 * ASP.kino - 17}" width="28" height="${28 * ASP.kino}"/></svg>`;
const RAY: Record<EventId, string> = { stack: '#ffe27a', harvest: '#ffc9b8', quiz: '#bfe0ff' };

export function eventsHtml(): string {
  const toks = EVENT_ORDER.map((id, i) => {
    const e = EVENTS[id];
    return `<button class="tok ${id}" type="button" tabindex="-1" data-i="${i}" aria-label="${e.name}"><span class="disc">${id === 'stack' ? STACK_ICON : useSvg(e.icon.sym, e.icon.viewBox)}</span><span class="no">EVENT ${String(i + 1).padStart(2, '0')}</span><span class="lbl">${e.name}</span></button>`;
  }).join('');
  const arrow = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  return `
  <section class="screen has-bg" id="s-events">
    <div class="res-top"><span id="evTeam"></span></div>
    <h2 style="margin-top:8px">種目をえらぼう</h2>
    <p class="sub">どの種目でも、勝ち点は陣営への1票になる</p>
    <div class="wheel" id="wheel" tabindex="0" role="group" aria-roledescription="回転式メニュー" aria-label="種目。左右の矢印キーかスワイプで回す">
      <div class="w-rays"></div><div class="w-stage"><i></i><i></i></div>
      <div class="w-ring">${toks}</div>
      <button class="w-arr l" id="wPrev" type="button" aria-label="前の種目">${arrow('M15 5l-7 7 7 7')}</button>
      <button class="w-arr r" id="wNext" type="button" aria-label="次の種目">${arrow('M9 5l7 7-7 7')}</button>
    </div>
    <div class="w-dots" aria-hidden="true">${EVENT_ORDER.map(() => '<i></i>').join('')}</div>
    <div class="w-info" id="wInfo" aria-live="polite"><b id="wName"></b><span id="wDesc"></span><em id="wNote"></em></div>
    <button class="btn dark" id="wPlay" type="button">この種目であそぶ</button>
    <p class="lives" id="evPlays"></p>
    <div class="actions"><button class="btn line" id="evBack" type="button">陣営をえらびなおす</button></div>
  </section>`;
}

let toks: HTMLElement[] = [];
let dots: HTMLElement[] = [];
let pos = 0, target = 0, raf = 0, last = 0, sel = -1, moved = false;
let drag: { x: number; p: number; vx: number; lx: number; lt: number } | null = null;
let lastEvent: EventId = 'stack';
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const mod = (n: number) => ((n % N) + N) % N;

function info(i: number): void {
  const id = EVENT_ORDER[i], e = EVENTS[id];
  $('wName').textContent = e.name;
  $('wDesc').textContent = e.desc;
  $('wNote').textContent = e.teamNote;
  const inf = $('wInfo');
  inf.classList.remove('swap'); void inf.offsetWidth; inf.classList.add('swap');
  $('wheel').style.setProperty('--evc', RAY[id]);
  toks.forEach((t, k) => t.classList.toggle('on', k === i));
  dots.forEach((d, k) => d.classList.toggle('on', k === i));
}

function layout(): void {
  const w = $('wheel').clientWidth || 360, R = Math.min(w * 0.33, 150);
  toks.forEach((el, i) => {
    const th = ((i - pos) / N) * Math.PI * 2, sn = Math.sin(th), d = (Math.cos(th) + 1) / 2;
    el.style.transform = `translate(${(sn * R).toFixed(1)}px,${(-(1 - d) * 38).toFixed(1)}px) scale(${(0.48 + 0.52 * d).toFixed(3)})`;
    el.style.zIndex = String(Math.round(d * 100));
    el.style.opacity = (0.5 + 0.5 * d).toFixed(2);
    el.style.filter = d > 0.97 ? 'none' : `saturate(${(0.45 + 0.55 * d).toFixed(2)}) brightness(${(0.78 + 0.22 * d).toFixed(2)})`;
  });
  const s = mod(Math.round(pos));
  if (s !== sel) {
    if (sel >= 0 && audioLive()) sfx.tick();
    sel = s;
    info(s);
  }
}

function step(t: number): void {
  const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
  last = t;
  if (!drag) {
    pos += (target - pos) * (1 - Math.pow(0.0009, dt));
    if (Math.abs(target - pos) < 0.002) pos = target;
  }
  layout();
  if (drag || pos !== target) raf = requestAnimationFrame(step);
  else { raf = 0; last = 0; }
}

function kick(): void {
  if (RM() && !drag) { pos = target; layout(); return; }
  if (!raf) { last = 0; raf = requestAnimationFrame(step); }
}
const go = (n: number) => { target = n; kick(); };
function goTo(i: number): void {
  let d = mod(i - mod(Math.round(target)));
  if (d > N / 2) d -= N;
  go(Math.round(target) + d);
}

export function initEvents(onPick: (team: Team, ev: EventId) => void, onBack: () => void): void {
  const wheel = $('wheel');
  toks = Array.from(wheel.querySelectorAll<HTMLElement>('.tok'));
  dots = Array.from(document.querySelectorAll<HTMLElement>('.w-dots i'));

  const pick = (i: number) => {
    sfx.unlock();
    if (!state.team) return onBack();
    if (state.remaining() <= 0) { toast('今日のプレイは終わり（また明日！）'); return; }
    lastEvent = EVENT_ORDER[i];
    onPick(state.team, lastEvent);
  };

  wheel.addEventListener('pointerdown', (e) => {
    if (e.button || (e.target as HTMLElement).closest('.w-arr')) return;
    const n = performance.now();
    drag = { x: e.clientX, p: pos, vx: 0, lx: e.clientX, lt: n };
    moved = false;
    kick();
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 7) moved = true;
    pos = drag.p - dx / ((wheel.clientWidth || 360) * 0.5);
    const n = performance.now();
    if (n - drag.lt > 4) { drag.vx = (e.clientX - drag.lx) / (n - drag.lt); drag.lx = e.clientX; drag.lt = n; }
  });
  const release = () => {
    if (!drag) return;
    const w = wheel.clientWidth || 360, fresh = performance.now() - drag.lt < 90;
    const v = fresh ? (drag.vx * 1000) / (w * 0.5) : 0; // flick keeps spinning a little
    target = Math.round(pos - v * 0.22);
    drag = null;
    kick();
  };
  document.addEventListener('pointerup', release);
  document.addEventListener('pointercancel', release);

  toks.forEach((t, i) => t.addEventListener('click', () => {
    if (moved) { moved = false; return; }
    if (i === sel && Math.abs(target - pos) < 0.05) pick(i);
    else goTo(i);
  }));
  $('wPrev').addEventListener('click', () => go(Math.round(target) - 1));
  $('wNext').addEventListener('click', () => go(Math.round(target) + 1));
  wheel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(target) - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(target) + 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(sel < 0 ? 0 : sel); }
  });
  $('wPlay').addEventListener('click', () => pick(sel < 0 ? 0 : sel));
  $('evBack').addEventListener('click', onBack);
  window.addEventListener('resize', () => { if ($('s-events').classList.contains('on')) layout(); });
}

export function showEvents(back?: () => void): void {
  campBadge($('evTeam'), state.team ?? 'kino');
  const left = state.remaining();
  $('evPlays').textContent = left > 0 ? playsText() : '今日のプレイは終わり（また明日！）';
  $<HTMLButtonElement>('wPlay').disabled = left <= 0;
  showScreen('s-events', '種目をえらぶ', back);
  // spin in from one turn back to the last event played
  const ev = $('s-events');
  ev.classList.remove('enter'); void ev.offsetWidth; ev.classList.add('enter');
  const i = Math.max(0, EVENT_ORDER.indexOf(lastEvent));
  target = i;
  sel = -1;
  pos = RM() ? i : i - N;
  kick();
}
