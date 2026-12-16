import type { Team } from '../state';
import { SPEC, GAME, SCORE } from '../game/config';
import { StackGame } from '../game/stack';
import { EVENTS, type PlayResult } from '../games';
import { $, countdown, fmt, isOn, playsText, setQuit, showScreen } from './common';
import { clearCutIn, cutIn } from './cutin';
import { music, sfx } from '../sound';

const STARS = Array.from({ length: 60 }, () => {
  const sz = (Math.random() * 1.6 + 0.6).toFixed(1);
  return `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 80).toFixed(1)}%;width:${sz}px;height:${sz}px;animation-delay:-${(Math.random() * 2).toFixed(2)}s"></i>`;
}).join('');

export function gameHtml(): string {
  return `
  <section class="screen" id="s-game">
    <div class="hud">
      <div class="box"><div class="lb">SCORE</div><div class="vl" id="hScore">0</div></div>
      <div class="box"><div class="lb">段数</div><div class="vl" id="hFloor">0</div></div>
      <div class="box"><div class="lb">のこり</div><div class="vl" id="hTime">30</div></div>
    </div>
    <div class="field" id="field">
      <div class="world bg" id="worldBg"></div>
      <div class="night" id="night"><div class="stars">${STARS}</div></div>
      <div class="world" id="world"><div class="ground" id="ground"></div></div>
      <div class="mover" id="mover"></div>
      <div class="tip" id="tip">タップで落として、ぴったり重ねよう</div>
      <div class="count" id="count" hidden>3</div>
    </div>
    <button class="btn dark taphint" id="dropBtn" type="button">タップして積む</button>
    <p class="lives" id="hPlays"></p>
  </section>`;
}

let game: StackGame | null = null;
let cancelCount: (() => void) | null = null;

function drop(): void {
  game?.drop();
}

export function initGame(): void {
  // One input path per gesture: pointerdown on the field and on the button (not click),
  // so a tap never fires twice. `dropping` in StackGame guards against mashing.
  $('field').addEventListener('pointerdown', (e) => { e.preventDefault(); drop(); });
  $('dropBtn').addEventListener('pointerdown', (e) => { e.preventDefault(); drop(); });
  // keyboard activation of the focused button (Enter); Space is handled below
  $('dropBtn').addEventListener('click', (e) => { if (e.detail === 0) drop(); });
  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || !isOn('s-game')) return;
    e.preventDefault();
    if (!e.repeat) drop();
  });
}

export function startStack(team: Team, finish: (r: PlayResult) => void, quit: () => void): void {
  game?.destroy();
  cancelCount?.();
  showScreen('s-game', `種目：${EVENTS.stack.name}`);
  setQuit(() => {
    game?.destroy();
    game = null;
    cancelCount?.();
    music.hurry(false);
    clearCutIn();
    quit();
  });

  $('hScore').textContent = '0';
  $('hFloor').textContent = '0';
  $('hTime').textContent = String(GAME.durationSec);
  $('hTime').classList.remove('warn');
  $('hPlays').textContent = playsText();

  let streak = 0;
  const g = new StackGame(
    SPEC[team],
    { field: $('field'), worldBg: $('worldBg'), night: $('night'), world: $('world'), mover: $('mover'), ground: $('ground'), tip: $('tip') },
    {
      onTime(sec) {
        $('hTime').textContent = String(sec);
        $('hTime').classList.toggle('warn', sec <= GAME.warnSec);
        if (sec === GAME.warnSec) {
          music.hurry(true);
          void cutIn({ team, title: 'ラスト10秒！', size: 'small', dur: 900 });
        }
      },
      onPlace(perfect, floors) {
        streak = perfect ? streak + 1 : 0;
        if (perfect && streak >= 2) void cutIn({ team, title: `PERFECT ×${streak}`, sub: 'ぴったり連続！', size: 'small', dur: 950, gold: streak >= 4, sound: streak - 1 });
        else if (floors % 5 === 0) void cutIn({ team, title: `${floors}段 突破！`, sub: 'まだまだ積める', size: 'small', dur: 950, sound: floors / 5 });
      },
      onScore(score, floors) {
        $('hScore').textContent = fmt(score);
        $('hFloor').textContent = String(floors);
      },
      async onEnd(r) {
        setQuit(null);
        g.destroy();
        if (game === g) game = null;
        music.hurry(false);
        sfx.end();
        await cutIn({ team, title: r.reason === 'timeup' ? 'TIME UP！' : 'FINISH！', sub: `${r.floors}段 積んだ`, dur: 1300, sound: 'cheer' });
        if (!isOn('s-game')) return;
        finish({
          event: 'stack',
          reason: r.reason === 'timeup' ? 'タイムアップ！' : '落としてしまった！',
          rows: [
            { label: `積んだ段数 <b>${r.floors}</b>段 × ${SCORE.perFloor}`, pts: r.floors * SCORE.perFloor },
            { label: `PERFECT <b>${r.perfects}</b>回 × ${SCORE.perPerfect}`, pts: r.perfects * SCORE.perPerfect },
          ],
        });
      },
    },
  );
  game = g;
  void cutIn({ team, title: EVENTS.stack.name, sub: '30秒で高く積め！', sound: 'fanfare' }).then(() => {
    if (game !== g || !isOn('s-game')) return;
    cancelCount = countdown($('count'), () => g.begin());
  });
}
