import './styles.css';
import { injectSprites } from './assets/sprites';
import { state, type Team } from './state';
import type { EventId, PlayResult } from './games';
import { $, initBack, quitHtml, toast } from './ui/common';
import { music, sfx } from './sound';
import { paintStadium } from './assets/art';
import { titleHtml, initTitle, showTitle } from './ui/title';
import { cutinHtml } from './ui/cutin';
import { selectHtml, initSelect, showSelect } from './ui/select';
import { eventsHtml, initEvents, showEvents } from './ui/events';
import { gameHtml, initGame, startStack } from './ui/game';
import { harvestHtml, initHarvest, startHarvest } from './ui/harvest';
import { quizHtml, initQuiz, startQuiz } from './ui/quiz';
import { resultHtml, initResult, showResult } from './ui/result';

injectSprites();

$('app').innerHTML = `
  <div class="bar"><button class="back" id="back" type="button" aria-label="もどる" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="quit" id="quit" type="button" hidden>やめる</button><span id="barTitle">きのたけカップ 地区大会</span><button class="snd" id="snd" type="button" aria-label="音（BGM・効果音）"></button></div>
  ${titleHtml()}
  ${selectHtml()}
  ${eventsHtml()}
  ${gameHtml()}
  ${harvestHtml()}
  ${quizHtml()}
  ${resultHtml()}
  ${cutinHtml()}
  ${quitHtml}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
`;
void paintStadium($('app'), $('tBg'));

// sound toggle
function renderSound(): void {
  const on = state.soundOn();
  const b = $('snd');
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${on ? 'i-snd' : 'i-mute'}"/></svg>`;
  b.setAttribute('aria-pressed', String(on));
  b.title = on ? '音：オン' : '音：オフ';
}
// one button sound for ordinary buttons (game controls, quiz answers and the team buttons have their own)
document.addEventListener('click', (e) => {
  const b = (e.target as Element | null)?.closest?.('button');
  if (!b || b.disabled || b.matches('#dropBtn, #vLeft, #vRight, .choice, .team, .tok, #snd')) return;
  sfx.button();
});

$('snd').addEventListener('click', () => {
  state.setSound(!state.soundOn());
  renderSound();
  music.toggled();
});
renderSound();

const STARTERS: Record<EventId, (team: Team, finish: (r: PlayResult) => void, quit: () => void) => void> = {
  stack: startStack,
  harvest: startHarvest,
  quiz: startQuiz,
};

/** Consumes one of today's plays (shared by all events) and starts the event. */
function play(team: Team, ev: EventId): void {
  if (!state.consumePlay()) {
    toast('今日のプレイは終わり（また明日！）');
    return;
  }
  STARTERS[ev](team, (r) => showResult(team, r), toEvents);
}

const toSelect = () => showSelect(showTitle);
const toEvents = () => showEvents(toSelect);
initBack();
initTitle(toSelect);
initSelect(toEvents);
initEvents(play, toSelect);
initGame();
initHarvest();
initQuiz();
initResult(play, toEvents);

// Prevent double-tap / pinch zoom on iOS Safari (touch-action handles most browsers).
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 350) e.preventDefault();
  lastTouchEnd = now;
}, { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault());

showTitle();
