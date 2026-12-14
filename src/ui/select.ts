import { state, type Team } from '../state';
import { charImg } from '../assets/art';
import { $, playsText, showScreen, teamBar, teamBarHtml } from './common';
import { cutIn } from './cutin';
import { sfx } from '../sound';

export function selectHtml(): string {
  return `
  <section class="screen has-bg" id="s-select">
    <h2 class="sel-h">どっちの陣営で戦う？</h2>
    <p class="sub">陣営ごとに、遊び心地がちがう</p>
    <div class="teams">
      <button class="team k" data-team="kino" type="button">${charImg('kino')}<div><div class="h">きのこ陣営</div><div class="o">マンゴーの山｜インドのマンゴー</div><div class="d">安定の守りタイプ＋助っ人外国人選手</div></div></button>
      <button class="team t" data-team="take" type="button">${charImg('take')}<div><div class="h">たけのこ陣営</div><div class="o">ピスタチオの里｜イタリアのピスタチオ</div><div class="d">スピードの攻めタイプ＋助っ人外国人選手</div></div></button>
    </div>
    ${teamBarHtml('sel', '現在の陣営の勝ち点')}
    <p class="howto">3つの種目で、陣営に勝ち点を送ろう</p>
    <p class="lives" id="selPlays"></p>
  </section>`;
}

let busy = false;

export function initSelect(onPick: (team: Team) => void): void {
  document.querySelectorAll<HTMLButtonElement>('.team').forEach((b) =>
    b.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      sfx.unlock();
      const team = b.dataset.team as Team;
      state.team = team;
      await cutIn({
        team,
        title: team === 'kino' ? 'きのこ陣営\n参戦！' : 'たけのこ陣営\n参戦！',
        sub: team === 'kino' ? 'マンゴーの山・守りの安定タイプ' : 'ピスタチオの里・攻めのスピードタイプ',
      });
      busy = false;
      onPick(team);
    }),
  );
}

export function showSelect(back?: () => void): void {
  teamBar('sel');
  $('selPlays').textContent = playsText();
  showScreen('s-select', 'きのたけカップ 地区大会', back);
}
