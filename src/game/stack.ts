import { GAME, type PieceSpec } from './config';
import { ART } from '../assets/art';
import { sfx } from '../sound';
import { shake } from '../ui/common';

export type EndReason = 'timeup' | 'fall';

export interface StackResult {
  reason: EndReason;
  floors: number;
  perfects: number;
}

export interface StackEls {
  field: HTMLElement;
  /** stadium picture and high clouds (scrolls with the camera, behind the night sky) */
  worldBg: HTMLElement;
  /** night overlay and stars (fixed to the field) */
  night: HTMLElement;
  /** tower, pedestal, effects (scrolls with the camera) */
  world: HTMLElement;
  mover: HTMLElement;
  ground: HTMLElement;
  tip: HTMLElement;
}

export interface StackCallbacks {
  onTime(secondsLeft: number): void;
  onScore(score: number, floors: number): void;
  /** a piece landed on the tower */
  onPlace?(perfect: boolean, floors: number): void;
  onEnd(result: StackResult): void;
}

interface Placed {
  /** horizontal center, as an offset from the field center (px) — survives width changes */
  off: number;
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * The stacking game (look of the カットイン演出版: stadium background that scrolls away as the
 * tower grows and turns to a starry night, character pictures as pieces, a pedestal, gravity drop,
 * squash on landing, crumbs / sparkles).
 * Coordinates: x is an offset from the field's horizontal center; heights are measured
 * from the field bottom. This keeps the tower correct when the field is resized.
 */
export class StackGame {
  private W = 0;
  private H = 0;
  private stack: Placed[] = [];
  private perfects = 0;
  private mx: number; // mover center offset
  private dir = 1;
  private speed: number;
  private cam = 0;

  private running = false;
  private dropping = false;
  private over = false;
  private startAt = 0;
  private lastFrame = 0;
  private raf = 0;
  private watchdog = 0;
  private timers: number[] = [];
  private lastShownSec = -1;
  private ro: ResizeObserver | null = null;
  private onWinResize = () => this.resize();

  constructor(private spec: PieceSpec, private els: StackEls, private cb: StackCallbacks) {
    this.speed = spec.speed;
    this.measure();
    this.mx = this.minX();
    this.reset();
    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(els.field);
    } else {
      window.addEventListener('resize', this.onWinResize);
    }
  }

  // ---------- setup ----------
  private reset(): void {
    const { world, worldBg, mover, ground, tip } = this.els;
    const s = this.spec;
    world.querySelectorAll('.pc,.pop,.pt').forEach((e) => e.remove());
    for (const w of [world, worldBg]) {
      w.style.transition = 'none';
      w.style.transform = 'translateY(0)';
      void w.offsetHeight;
      w.style.transition = '';
    }
    this.buildBackground();
    this.setNight();
    ground.innerHTML = this.pedestalSvg();
    ground.style.width = `${s.w * 2}px`;
    ground.style.marginLeft = `${-s.w}px`;
    mover.innerHTML = '<i class="guide"></i>';
    mover.appendChild(this.pieceEl());
    mover.style.width = `${s.w}px`;
    mover.style.height = `${s.h}px`;
    mover.style.transition = 'none';
    tip.style.display = 'block';
    this.renderMover();
  }

  /** stadium picture sitting on the field bottom, and clouds higher up in the sky */
  private buildBackground(): void {
    const bg = this.els.worldBg;
    bg.innerHTML = '<div class="stad"></div>';
    const clouds = Array.from({ length: 10 }, (_, i) => {
      const r = rnd(24, 50);
      return `<i class="hc" style="--y:${(i + 1) * 170 - 60}px;width:${(r * 3).toFixed(0)}px;animation-duration:${rnd(40, 70).toFixed(0)}s;animation-delay:-${rnd(0, 70).toFixed(0)}s"><svg viewBox="-60 -34 120 46" aria-hidden="true"><g fill="#fff"><ellipse rx="54" ry="16"/><ellipse cx="18" cy="-10" rx="26" ry="18"/><ellipse cx="-20" cy="-6" rx="22" ry="14"/></g></svg></i>`;
    }).join('');
    bg.insertAdjacentHTML('beforeend', `<div class="hcs">${clouds}</div>`);
    this.sizeBackground();
  }

  /** the stadium picture covers the field (like background-size: cover), anchored to the bottom */
  private sizeBackground(): void {
    const st = this.els.worldBg.querySelector<HTMLElement>('.stad');
    if (!st || !this.W || !this.H) return;
    const k = Math.max(this.W / 400, this.H / 720);
    const iw = 400 * k, ih = 720 * k;
    st.style.width = `${iw}px`;
    st.style.height = `${ih}px`;
    st.style.left = `${(this.W - iw) / 2}px`;
    this.els.worldBg.querySelector<HTMLElement>('.hcs')!.style.bottom = `${ih}px`;
  }

  /** the sky darkens to night and stars come out as the camera climbs */
  private setNight(): void {
    const n = Math.max(0, Math.min(1, this.cam / GAME.nightAt));
    this.els.night.style.setProperty('--night', n.toFixed(3));
  }

  private pedestalSvg(): string {
    const w = this.spec.w * 2, cx = w / 2, pw = this.spec.w;
    // svg bottom sits 40px above the field bottom; the plate top is at groundSurface
    return `<svg viewBox="0 0 ${w} 52" width="${w}" height="52" aria-hidden="true">
      <ellipse cx="${cx}" cy="44" rx="${pw * 0.95}" ry="8" fill="#00000030"/>
      <rect x="${cx - 14}" y="12" width="28" height="30" fill="#8a5326" stroke="#2a140b" stroke-width="2"/>
      <ellipse cx="${cx}" cy="12" rx="${pw * 0.8}" ry="10" fill="#f4ead8" stroke="#2a140b" stroke-width="3"/>
      <ellipse cx="${cx}" cy="11" rx="${pw * 0.6}" ry="6" fill="#e2d3b6"/>
    </svg>`;
  }

  private pieceEl(): HTMLDivElement {
    const s = this.spec;
    const d = document.createElement('div');
    d.className = 'pc';
    d.style.width = `${s.w}px`;
    d.style.height = `${s.h}px`;
    d.innerHTML = `<img src="${ART[s.team]}" alt="" draggable="false">`;
    return d;
  }

  private measure(): void {
    this.W = this.els.field.clientWidth;
    this.H = this.els.field.clientHeight;
  }

  private half(): number { return this.spec.w / 2; }
  private maxX(): number { return Math.max(0, this.W / 2 - this.half() - GAME.sideMargin); }
  private minX(): number { return -this.maxX(); }

  /** Height (from field bottom) where the next piece's bottom lands. */
  private landBottom(n = this.stack.length): number {
    return GAME.groundSurface + n * this.spec.step;
  }
  private topOff(): number {
    return this.stack.length ? this.stack[this.stack.length - 1].off : 0;
  }

  private renderMover(): void {
    const x = this.W / 2 + this.mx - this.half();
    this.els.mover.style.transform = `translate(${x}px, ${GAME.moverTop}px)`;
    // dashed guide from the piece down to where it would land
    const g = this.els.mover.querySelector<HTMLElement>('.guide');
    if (g) g.style.height = `${Math.max(0, this.H - GAME.moverTop - this.spec.h - (this.landBottom() - this.cam))}px`;
  }

  private placeInWorld(el: HTMLElement, off: number, bottom: number): void {
    el.style.left = `calc(50% + ${off - this.half()}px)`;
    el.style.bottom = `${bottom}px`;
  }

  private moveCamera(cam: number): void {
    this.cam = cam;
    const t = `translateY(${cam}px)`;
    this.els.world.style.transform = t;
    this.els.worldBg.style.transform = t;
    this.setNight();
  }

  private updateCamera(): void {
    // keep the next landing spot below `cameraLine` of the field height
    const need = this.landBottom() - (1 - GAME.cameraLine) * this.H;
    const cam = Math.max(this.cam, need, 0);
    if (cam !== this.cam) this.moveCamera(cam);
  }

  // ---------- effects (world coordinates: x offset from center, bottom from field bottom) ----------
  private crumbs(off: number, bottom: number, n: number, cols: string[], sp = 220): void {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = rnd(0.3, 1) * sp, sz = rnd(3, 6);
      this.particle(off, bottom, `pt crumb`, `--dx:${(Math.cos(a) * v * 0.5).toFixed(0)}px;--up:${(Math.abs(Math.sin(a)) * v * 0.25 + 10).toFixed(0)}px;width:${sz}px;height:${sz}px;background:${cols[i % cols.length]};animation-duration:${rnd(0.45, 0.8).toFixed(2)}s`);
    }
  }

  private sparkle(off: number, bottom: number): void {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      this.particle(off, bottom, `pt star${i % 2 ? '' : ' gold'}`, `--dx:${(Math.cos(a) * 120).toFixed(0)}px;--dy:${(-Math.sin(a) * 120).toFixed(0)}px`);
    }
  }

  private particle(off: number, bottom: number, cls: string, style: string): void {
    const p = document.createElement('i');
    p.className = cls;
    p.style.cssText = `left:calc(50% + ${off}px);bottom:${bottom}px;${style}`;
    this.els.world.appendChild(p);
    this.later(() => p.remove(), 900);
  }

  // ---------- lifecycle ----------
  begin(): void {
    if (this.over || this.running) return;
    this.measure();
    this.running = true;
    this.startAt = performance.now();
    this.lastFrame = this.startAt;
    this.raf = requestAnimationFrame(this.loop);
    // rAF pauses in background tabs; the watchdog keeps the clock honest.
    this.watchdog = window.setInterval(() => this.tickTime(performance.now()), 250);
  }

  destroy(): void {
    this.running = false;
    this.over = true;
    cancelAnimationFrame(this.raf);
    clearInterval(this.watchdog);
    this.timers.forEach((t) => clearTimeout(t));
    this.timers = [];
    this.ro?.disconnect();
    window.removeEventListener('resize', this.onWinResize);
  }

  private later(fn: () => void, ms: number): void {
    this.timers.push(window.setTimeout(fn, ms));
  }

  private timeLeft(now: number): number {
    return GAME.durationSec - (now - this.startAt) / 1000;
  }

  /** returns false when the game ended */
  private tickTime(now: number): boolean {
    if (!this.running) return false;
    const left = this.timeLeft(now);
    const shown = Math.max(0, Math.ceil(left));
    if (shown !== this.lastShownSec) {
      this.lastShownSec = shown;
      this.cb.onTime(shown);
    }
    if (left <= 0) {
      this.end('timeup');
      return false;
    }
    return true;
  }

  private loop = (now: number): void => {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    if (!this.tickTime(now)) return;
    if (!this.dropping) {
      this.mx += this.dir * this.speed * dt;
      if (this.mx > this.maxX()) { this.mx = this.maxX(); this.dir = -1; }
      if (this.mx < this.minX()) { this.mx = this.minX(); this.dir = 1; }
      this.renderMover();
    }
    this.raf = requestAnimationFrame(this.loop);
  };

  private end(reason: EndReason): void {
    if (this.over) return;
    this.running = false;
    this.over = true;
    cancelAnimationFrame(this.raf);
    clearInterval(this.watchdog);
    this.cb.onEnd({ reason, floors: this.stack.length, perfects: this.perfects });
  }

  // ---------- input ----------
  drop(): void {
    if (!this.running || this.dropping || this.over) return;
    this.dropping = true;
    this.els.tip.style.display = 'none';

    const s = this.spec;
    const half = this.half();
    const off = this.mx;
    const n = this.stack.length;
    const bottom = this.landBottom(n);
    const dx = off - this.topOff();

    // gravity drop of the mover (screen coordinates): t = sqrt(2d/g), ease-in like a free fall
    const landTop = this.H - bottom - s.h + this.cam;
    const fallDist = Math.max(0, landTop - GAME.moverTop);
    const dur = Math.max(90, Math.round(Math.sqrt((2 * fallDist) / GAME.gravity) * 1000));
    const { mover, world } = this.els;
    mover.classList.add('falling');
    mover.style.transition = `transform ${dur}ms cubic-bezier(.55,.085,.68,.53)`;
    mover.style.transform = `translate(${this.W / 2 + off - half}px, ${landTop}px)`;

    this.later(() => {
      mover.classList.remove('falling');
      if (this.over) return; // time ran out while falling
      mover.style.transition = 'none';

      // fell off the tower (the first piece never falls)
      if (n > 0 && Math.abs(dx) > s.w * s.tol) {
        this.running = false;
        cancelAnimationFrame(this.raf);
        clearInterval(this.watchdog);
        const p = this.pieceEl();
        p.classList.add('off');
        this.placeInWorld(p, off, bottom);
        const r = dx > 0 ? 1 : -1;
        p.style.setProperty('--fx', `${90 * r}px`);
        p.style.setProperty('--fr', `${110 * r}deg`);
        world.appendChild(p);
        mover.style.transform = 'translate(-999px,0)';
        sfx.fall();
        shake();
        this.crumbs(off, bottom + s.h * 0.3, 16, ['#4b2414', '#e3b264']);
        this.later(() => this.end('fall'), 900);
        return;
      }

      let px = off;
      let perfect = false;
      if (n === 0) {
        perfect = Math.abs(off) <= GAME.perfectPx;
      } else if (Math.abs(dx) <= GAME.perfectPx) {
        px = this.topOff();
        perfect = true;
      }

      const p = this.pieceEl();
      p.classList.add('land');
      this.placeInWorld(p, px, bottom);
      // lower floors sit in front, so each stem tucks behind the cap below it
      p.style.zIndex = String(500 - n);
      world.appendChild(p);
      this.stack.push({ off: px });
      if (perfect) {
        this.perfects++;
        this.sparkle(px, bottom + s.h * 0.2);
      } else {
        this.crumbs(px, bottom + 4, 8, ['#e3b264', '#4b2414'], 140);
      }
      this.popText(perfect ? 'PERFECT! +30' : '+10', px, bottom + s.h + 6, perfect);
      sfx.land(); if (perfect) sfx.perfect();
      this.cb.onScore(this.score(), this.stack.length);
      this.cb.onPlace?.(perfect, this.stack.length);

      this.speed = Math.min(s.speed * GAME.maxSpeedRatio, this.speed * GAME.speedUp);
      this.updateCamera();
      // restart from the edge in the current direction of travel
      this.mx = this.dir > 0 ? this.minX() : this.maxX();
      this.renderMover();
      this.dropping = false;
    }, dur);
  }

  score(): number {
    return this.stack.length * 10 + this.perfects * 20;
  }

  private popText(txt: string, off: number, bottom: number, gold: boolean): void {
    const d = document.createElement('div');
    d.className = gold ? 'pop' : 'pop small';
    d.textContent = txt;
    d.style.bottom = `${bottom}px`;
    this.els.world.appendChild(d);
    // keep the label inside the field
    const lim = Math.max(0, this.W / 2 - d.offsetWidth / 2 - 6);
    d.style.left = `calc(50% + ${Math.max(-lim, Math.min(lim, off))}px)`;
    this.later(() => d.remove(), 900);
  }

  // ---------- resize (CLAUDE.md §10) ----------
  resize(): void {
    const w = this.els.field.clientWidth, h = this.els.field.clientHeight;
    if (w === 0 || h === 0) return; // hidden
    if (w === this.W && h === this.H) return;
    this.W = w;
    this.H = h;
    this.sizeBackground();
    this.mx = Math.max(this.minX(), Math.min(this.maxX(), this.mx));
    // recompute camera from scratch for the new height
    const need = this.landBottom() - (1 - GAME.cameraLine) * this.H;
    this.moveCamera(Math.max(0, need));
    if (!this.dropping) this.renderMover();
  }
}
