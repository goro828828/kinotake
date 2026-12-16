/** choice: pick one text / ox: ○ or × / flag: pick the right flag */
export type QKind = 'choice' | 'ox' | 'flag';
/** category used to mix each play (one of each of product / flag / ox at least) */
export type QTag = 'product' | 'flag' | 'ox' | 'trivia';

export interface Question {
  kind: QKind;
  tag: QTag;
  q: string;
  /**
   * choice: texts, first is correct (shuffled at runtime)
   * flag:   flag ids (see FLAG_NAMES), first is correct (shuffled at runtime)
   * ox:     ['o'] or ['x'] — the correct answer
   */
  choices: string[];
  /** short explanation shown after answering */
  note: string;
}

export const QUIZ = {
  perPlay: 5,
  secPerQuestion: 10,
  /** クイズは他の種目の約2倍の得点（依頼：陣営への貢献を一番大きく） */
  perCorrect: 80,
  /** speed bonus = remaining seconds × this */
  speedPerSec: 4,
  /** takenoko multiplier for the speed bonus */
  takeSpeedMul: 1.5,
  /** kinoko hints per play (remove one wrong choice; only when 2+ wrong choices are left) */
  kinoHints: 1,
};

export const KIND_LABEL: Record<QKind, string> = { choice: '3択', ox: '○×', flag: '国旗' };

export const FLAG_NAMES: Record<string, string> = {
  india: 'インド', niger: 'ニジェール', ireland: 'アイルランド', italy: 'イタリア', france: 'フランス', mexico: 'メキシコ',
};

/**
 * 産地クイズ：マンゴーの山（インドのマンゴー）とピスタチオの里（イタリアのピスタチオ）。
 * 新しい商品を足すときは product / flag / ox の問題をそれぞれ追加すると出題がかたよらない。
 */
export const QUESTIONS: Question[] = [
  // --- product ---
  { kind: 'choice', tag: 'product', q: '「マンゴーの山」に使われているマンゴーは、どこの国のもの？', choices: ['インド', 'タイ', 'メキシコ'], note: 'マンゴーの山には、インドのマンゴーが使われている。' },
  { kind: 'choice', tag: 'product', q: '「ピスタチオの里」に使われているピスタチオは、どこの国のもの？', choices: ['イタリア', 'アメリカ', 'トルコ'], note: 'ピスタチオの里には、イタリアのピスタチオが使われている。' },
  { kind: 'choice', tag: 'product', q: 'インドのマンゴーを使っているのは、どっち？', choices: ['マンゴーの山', 'ピスタチオの里'], note: 'インドのマンゴー → きのこ陣営の「マンゴーの山」。' },
  { kind: 'choice', tag: 'product', q: 'イタリアのピスタチオを使っているのは、どっち？', choices: ['ピスタチオの里', 'マンゴーの山'], note: 'イタリアのピスタチオ → たけのこ陣営の「ピスタチオの里」。' },
  { kind: 'ox', tag: 'product', q: '「マンゴーの山」のマンゴーは、イタリアのものである。', choices: ['x'], note: 'イタリアはピスタチオ。マンゴーの山はインドのマンゴー。' },
  { kind: 'ox', tag: 'product', q: '「ピスタチオの里」のピスタチオは、イタリアのものである。', choices: ['o'], note: 'そのとおり。ピスタチオの里はイタリアのピスタチオ。' },
  // --- flag ---
  { kind: 'flag', tag: 'flag', q: '「マンゴーの山」のマンゴーの国。その国旗はどれ？', choices: ['india', 'niger', 'ireland'], note: 'オレンジ・白・緑の横じまに、青い輪（チャクラ）がインドの国旗。' },
  { kind: 'flag', tag: 'flag', q: '「ピスタチオの里」のピスタチオの国。その国旗はどれ？', choices: ['italy', 'ireland', 'mexico'], note: '緑・白・赤のたてじまがイタリアの国旗。' },
  { kind: 'flag', tag: 'flag', q: 'インドの国旗はどれ？ 似ている国旗に注意！', choices: ['india', 'niger', 'france'], note: 'ニジェールの国旗は真ん中がオレンジの丸。インドは青い輪。' },
  { kind: 'flag', tag: 'flag', q: 'イタリアの国旗はどれ？ 色の順番に注意！', choices: ['italy', 'ireland', 'france'], note: 'アイルランドは緑・白・オレンジ。イタリアは緑・白・赤。' },
  // --- ox ---
  { kind: 'ox', tag: 'ox', q: 'インドは、マンゴーの生産量が世界一の国である。', choices: ['o'], note: '世界のマンゴーの4割ほどがインドで作られているといわれる。' },
  { kind: 'ox', tag: 'ox', q: 'マンゴーとピスタチオは、どちらもウルシ科の植物である。', choices: ['o'], note: '実は親せき。カシューナッツもウルシ科のなかま。' },
  { kind: 'ox', tag: 'ox', q: 'ピスタチオは、熟すと殻が自然に割れる。', choices: ['o'], note: '熟すと殻にすき間ができる。中の緑の実が見えたら食べごろ。' },
  { kind: 'ox', tag: 'ox', q: 'マンゴーは、寒い地域でよく育つ果物である。', choices: ['x'], note: 'マンゴーは暑い地域の果物。インドのような熱帯・亜熱帯で育つ。' },
  { kind: 'ox', tag: 'ox', q: 'マンゴーの種は小さくて、1つの実にたくさん入っている。', choices: ['x'], note: 'マンゴーの種は大きくて平たいものが1つだけ。' },
  { kind: 'ox', tag: 'ox', q: 'ピスタチオは、木になる実である。', choices: ['o'], note: 'ピスタチオは木の実。落花生のように土の中にはできない。' },
  // --- trivia ---
  { kind: 'choice', tag: 'trivia', q: 'イタリア・シチリア島で、ピスタチオの名産地として知られる町は？', choices: ['ブロンテ', 'ヴェネツィア', 'フィレンツェ'], note: 'ブロンテのピスタチオは「緑の黄金」とも呼ばれる。' },
  { kind: 'choice', tag: 'trivia', q: 'インドで「果物の王様」と呼ばれ、国の果物にもなっているのは？', choices: ['マンゴー', 'バナナ', 'パパイヤ'], note: 'マンゴーはインドの国の果物。' },
  { kind: 'choice', tag: 'trivia', q: 'ピスタチオの殻の中の実は、何色？', choices: ['緑', '白', '赤'], note: 'あざやかな緑色。お菓子の色にもなっている。' },
  { kind: 'choice', tag: 'trivia', q: 'マンゴーの国・インドの首都は？', choices: ['ニューデリー', 'ムンバイ', 'コルカタ'], note: 'インドの首都はニューデリー。ムンバイは最大の都市。' },
  { kind: 'choice', tag: 'trivia', q: 'ピスタチオの国・イタリアの首都は？', choices: ['ローマ', 'ミラノ', 'ナポリ'], note: 'イタリアの首都はローマ。' },
];
