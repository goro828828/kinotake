// Cut-ins: a character slides across a slanted band with a headline.
// big = event start / finish / camp choice (dims the screen, shakes, confetti);
// small = a strip near the bottom during play (PERFECT streaks, last 10 seconds…), never blocks input.
import type { Team } from '../state';
import { charImg, CONF_COLS, POW } from '../assets/art';
import { sfx, music } from '../sound';
import { $, shake } from './common';

const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function cutinHtml(): string {
  const conf = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2 + (Math.random() - 0.5) * 0.4, d = 150 + Math.random() * 130;
    return `<i style="--x:calc(-50% + ${(Math.cos(a) * d).toFixed(0)}px);--y:calc(-50% + ${(Math.sin(a) * d).toFixed(0)}px);--r:${(Math.random() * 1080 - 540).toFixed(0)}deg;--c:${CONF_COLS[i % CONF_COLS.length]}"></i>`;
  }).join('');
  return `<div class="cutin" id="ci" aria-hidden="true"><div class="ci-dim"></div><div class="ci-burst"></div><div class="ci-conf">${conf}</div><div class="ci-band"></div><div class="ci-pow">${POW}</div><div class="ci-char"></div><div class="ci-text"><b></b><small></small></div><div class="ci-flash"></div></div>`;
}

export interface CutInOpts {
  team: Team;
  title: string;
  sub?: string;
  size?: 'big' | 'small';
  /** small only: show the strip at the top of the screen (games where the action is at the bottom) */
  top?: boolean;
  /** ms */
  dur?: number;
  /** gold version of the character and band */
  gold?: boolean;
  /**
   * what it sounds like: 'cheer' (crowd, for finishes and results), 'fanfare' (an event starts),
   * a number = that step of the rising scale (streaks), 'none' = only the swish
   */
  sound?: 'cheer' | 'fanfare' | 'none' | number;
}

/** Shrinks the headline until its longest line fits (lines break only at \n). */
function fit(b: HTMLElement): void {
  b.style.fontSize = '';
  const box = b.parentElement!.clientWidth;
  let size = parseFloat(getComputedStyle(b).fontSize);
  while (b.scrollWidth > box && size > 16) {
    size -= 1;
    b.style.fontSize = `${size}px`;
  }
}

let timer = 0;
let settle: (() => void) | null = null;

/** Plays a cut-in; resolves when it is gone (a newer cut-in ends the previous one early). */
export function cutIn({ team, title, sub = '', size = 'big', top = false, dur = 1500, gold = false, sound = 'none' }: CutInOpts): Promise<void> {
  return new Promise((res) => {
    const c = $('ci');
    if (settle) { clearTimeout(timer); settle(); }
    const d = RM ? 500 : dur;
    c.style.setProperty('--dur', `${d}ms`);
    c.className = 'cutin';
    void c.offsetWidth; // restart the animations
    c.className = `cutin on ${size}${top ? ' top' : ''} ${gold ? 'gold' : team}`;
    c.querySelector('.ci-char')!.innerHTML = charImg(team, gold);
    const b = c.querySelector<HTMLElement>('.ci-text b')!;
    b.textContent = title;
    fit(b);
    const s = c.querySelector<HTMLElement>('.ci-text small')!;
    s.textContent = sub;
    s.hidden = !sub;
    sfx.whoosh();
    if (size === 'big') shake();
    if (sound === 'cheer') music.cheer(size === 'big' ? 0.85 : 0.42, size === 'big' ? 2.3 : 1.3);
    else if (sound === 'fanfare') sfx.fanfare();
    else if (typeof sound === 'number') sfx.scale(sound);
    settle = () => { c.className = 'cutin'; settle = null; res(); };
    timer = window.setTimeout(() => settle?.(), d);
  });
}

/** Removes a cut-in that is still showing (e.g. when leaving a game). */
export function clearCutIn(): void {
  if (settle) { clearTimeout(timer); settle(); }
}
