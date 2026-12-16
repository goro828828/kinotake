import { SCORE } from './game/config';

export type EventId = 'stack' | 'harvest' | 'quiz';

export interface ResultRow {
  /** label HTML (may contain <b>) */
  label: string;
  pts: number;
}

export interface PlayResult {
  event: EventId;
  /** headline under the team badge, e.g. タイムアップ！ */
  reason: string;
  /** bonus rows (participation points are added on top) */
  rows: ResultRow[];
}

export interface EventDef {
  id: EventId;
  name: string;
  /** one-line rule shown on the event card */
  desc: string;
  /** what differs between the camps */
  teamNote: string;
  icon: { sym: string; viewBox: string };
  /** total points (incl. participation) needed for gold / silver / bronze */
  medals: [number, number, number];
}

export const EVENTS: Record<EventId, EventDef> = {
  stack: {
    id: 'stack',
    name: 'きのたけ積み上げ',
    desc: '30秒で、落とさず高く積もう',
    teamNote: 'きのこは広くて安定、たけのこは細くて難しい',
    icon: { sym: 'pkm', viewBox: '0 0 80 60' },
    medals: [400, 250, 150],
  },
  harvest: {
    id: 'harvest',
    name: '産地の収穫リレー',
    desc: 'インドのマンゴー、イタリアのピスタチオ、カカオをリレーで収穫',
    teamNote: 'きのこはカゴが広い、たけのこは動きが速い',
    icon: { sym: 'mango', viewBox: '0 0 40 40' },
    medals: [450, 300, 180],
  },
  quiz: {
    id: 'quiz',
    name: '産地クイズ',
    desc: 'マンゴーとピスタチオの産地を、国旗や○×であてよう（得点2倍）',
    teamNote: 'きのこはヒント1回、たけのこは速答×1.5',
    icon: { sym: 'globe', viewBox: '0 0 40 40' },
    medals: [600, 440, 280],
  },
};

export const EVENT_ORDER: EventId[] = ['stack', 'harvest', 'quiz'];

export function resultTotal(r: PlayResult): number {
  return SCORE.participation + r.rows.reduce((s, row) => s + row.pts, 0);
}

export type MedalId = 'gold' | 'silver' | 'bronze' | 'entry';

export function medalFor(ev: EventId, total: number): { id: MedalId; label: string } {
  const [g, s, b] = EVENTS[ev].medals;
  if (total >= g) return { id: 'gold', label: '金メダル' };
  if (total >= s) return { id: 'silver', label: '銀メダル' };
  if (total >= b) return { id: 'bronze', label: '銅メダル' };
  return { id: 'entry', label: '入賞' };
}
