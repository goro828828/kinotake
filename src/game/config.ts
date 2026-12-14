import type { Team } from '../state';

export interface PieceSpec {
  /** which character picture is stacked */
  team: Team;
  /** piece width / height in px (the picture's own shape) */
  w: number;
  h: number;
  /** height gained per floor (with overlap), px */
  step: number;
  /** initial horizontal speed, px/s */
  speed: number;
  /** allowed offset before falling, as a ratio of width */
  tol: number;
}

// CLAUDE.md §4 — pieces are the character pictures (カットイン演出版): きのこ is wider, たけのこ is narrower and taller
export const SPEC: Record<Team, PieceSpec> = {
  kino: { team: 'kino', w: 98, h: 104, step: 58, speed: 150, tol: 0.62 },
  take: { team: 'take', w: 86, h: 98, step: 55, speed: 130, tol: 0.55 },
};

export const GAME = {
  durationSec: 30,
  warnSec: 10,
  perfectPx: 6,
  speedUp: 1.06,
  maxSpeedRatio: 2.2,
  /** camera keeps the tower top below this ratio of the field height (from the top) */
  cameraLine: 0.55,
  /** side margin of the moving piece, px */
  sideMargin: 6,
  /** top position of the moving piece, px */
  moverTop: 18,
  /** distance from field bottom to the top of the pedestal plate, px */
  groundSurface: 82,
  /** falling speed-up, px/s² (the piece drops with gravity) */
  gravity: 2600,
  /** tower height (px) at which the sky has fully turned to night */
  nightAt: 1400,
};

// CLAUDE.md §5
export const SCORE = {
  participation: 50,
  perFloor: 10,
  perPerfect: 20,
};

// CLAUDE.md §6
/** false = daily limit and QR bonus are switched off (unlimited plays). Set true to bring back §6. */
export const PLAY_LIMIT_ENABLED = false;
export const DAILY_PLAYS = 3;
export const QR_BONUS_PER_DAY = 1;

export const DEMO_TEAM_POINTS: Record<Team, number> = { kino: 51240, take: 49880 };

export function totalPoints(floors: number, perfects: number): number {
  return SCORE.participation + floors * SCORE.perFloor + perfects * SCORE.perPerfect;
}
