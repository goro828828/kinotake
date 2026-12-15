// Picture art from the "カットイン演出版" (Claude artifact): the user's own character and crowd
// pictures, plus the drawn stadium, laurels, crown and ribbon. No logos or package images.
import type { Team } from '../state';
import kinoUrl from './img/kino.webp';
import takeUrl from './img/take.webp';
import kinoGoldUrl from './img/kino-gold.webp';
import takeGoldUrl from './img/take-gold.webp';
import crowdUrl from './img/crowd-mix-base.png';
import flagLUrl from './img/crowd-mix-fl.png';
import flagRUrl from './img/crowd-mix-fr.png';

/** mango きのこ / pistachio たけのこ, cut out as stickers (gold = tinted copy for big moments) */
export const ART = { kino: kinoUrl, take: takeUrl, kinoG: kinoGoldUrl, takeG: takeGoldUrl };
/** height / width of the character pictures */
export const ASP: Record<Team, number> = { kino: 1.0656, take: 1.1379 };
/** the cheering crowd (client's picture: きのこ and たけのこ fans mixed evenly), split into the crowd and the two flags (with the hands holding them) so the flags can wave */
export const CROWD = { base: crowdUrl, fl: flagLUrl, fr: flagRUrl };

export function charImg(team: Team, gold = false, cls = 'art'): string {
  return `<img class="${cls}" src="${ART[gold ? (`${team}G` as const) : team]}" alt="" draggable="false">`;
}

export const CONF_COLS = ['#e0332a', '#ffcf3a', '#2f7fe0', '#3fb34f', '#ff7ab0', '#ffffff', '#ff9a2e'];

let uid = 0;

const LAUREL = (() => {
  const B = (t: number): [number, number] => {
    const u = 1 - t;
    return [
      u * u * u * 40 + 3 * u * u * t * 18 + 3 * u * t * t * 8 + t * t * t * 22,
      u * u * u * 116 + 3 * u * u * t * 98 + 3 * u * t * t * 62 + t * t * t * 6,
    ];
  };
  const L: string[] = [];
  for (let t = 0.05; t < 0.97; t += 0.112) {
    const [x, y] = B(t), [x2, y2] = B(t + 0.01);
    const a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
    for (const sg of [-1, 1]) {
      const d = a + sg * 42, r = (d * Math.PI) / 180;
      const cx = (x + Math.cos(r) * 8.5).toFixed(1), cy = (y + Math.sin(r) * 8.5).toFixed(1);
      L.push(`<ellipse cx="${cx}" cy="${cy}" rx="9.5" ry="4.3" transform="rotate(${d.toFixed(1)} ${cx} ${cy})"/>`);
    }
  }
  L.push('<ellipse cx="22.5" cy="-1" rx="4.3" ry="9.5" transform="rotate(12 22.5 -1)"/>');
  return { stem: 'M40 116 C18 98 8 62 22 6', leaves: L.join('') };
})();

export function laurelSvg(cls: string): string {
  const g = `lg${uid++}`;
  return `<svg class="laurel ${cls}" viewBox="0 -12 60 132" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset=".55" stop-color="#f7c531"/><stop offset="1" stop-color="#e09410"/></linearGradient></defs><g fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"><path d="${LAUREL.stem}" fill="none" stroke-width="9" stroke-linecap="round"/>${LAUREL.leaves}</g><path d="${LAUREL.stem}" fill="none" stroke="#d98a10" stroke-width="3.5" stroke-linecap="round"/><g fill="url(#${g})">${LAUREL.leaves}</g></svg>`;
}

export const CROWN = `<svg class="crown" viewBox="0 0 80 52" aria-hidden="true"><defs><linearGradient id="crg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#f0a818"/></linearGradient></defs><path d="M11 46 L6 14 L25 28 L40 6 L55 28 L74 14 L69 46 Z" fill="url(#crg)" stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke"/><rect x="11" y="39" width="58" height="7" fill="#e39a12"/><circle cx="40" cy="31" r="4.5" fill="#e0332a" stroke="#fff" stroke-width="1.5"/><circle cx="24" cy="36" r="3" fill="#2f7fe0"/><circle cx="56" cy="36" r="3" fill="#2f7fe0"/><g fill="#ffe680" stroke="#fff" stroke-width="2"><circle cx="6" cy="13" r="4"/><circle cx="40" cy="5" r="4"/><circle cx="74" cy="13" r="4"/></g></svg>`;

export const RIBBON = `<svg class="ribbon" viewBox="0 0 300 64" aria-hidden="true"><path d="M2 22 H42 V56 H2 L15 39 Z" fill="#eaa91c" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M298 22 H258 V56 H298 L285 39 Z" fill="#eaa91c" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M30 50 L42 57 V46 Z M270 50 L258 57 V46 Z" fill="#a8700a"/><rect x="28" y="8" width="244" height="42" rx="7" fill="#fff8e6" stroke="#f0b52a" stroke-width="4"/><text x="150" y="38" text-anchor="middle" font-family="Hiragino Sans, Hiragino Kaku Gothic ProN, Noto Sans JP, sans-serif" font-weight="900" font-size="22" fill="#e0332a" textLength="214" lengthAdjust="spacingAndGlyphs">KINOTAKE CUP</text></svg>`;

/** "action lines" next to a character */
export const POW = `<svg viewBox="0 0 80 80" aria-hidden="true"><g stroke-linecap="round" fill="none"><g stroke="#4a2412" stroke-width="12"><path d="M42 34 L56 10"/><path d="M50 48 L74 38"/><path d="M30 28 L28 6"/></g><g stroke="#ffd84a" stroke-width="6.5"><path d="M42 34 L56 10"/><path d="M50 48 L74 38"/><path d="M30 28 L28 6"/></g></g></svg>`;

function flagSvg(x: number, y: number, k: string): string {
  const w = 32, h = 21, X = x + 1, Y = y + 1;
  let f = '';
  const v = (c: string[]) => c.map((col, i) => `<rect x="${X + (i * w) / 3}" y="${Y}" width="${w / 3 + 0.2}" height="${h}" fill="${col}"/>`).join('');
  const hz = (c: [string, number][]) => {
    let yy = Y;
    return c.map(([col, kk]) => {
      const r = `<rect x="${X}" y="${yy}" width="${w}" height="${h * kk + 0.2}" fill="${col}"/>`;
      yy += h * kk;
      return r;
    }).join('');
  };
  if (k === 'it') f = v(['#1d9b48', '#fff', '#d9312b']);
  else if (k === 'fr') f = v(['#2556b8', '#fff', '#e0332a']);
  else if (k === 'in') f = hz([['#ff9a2e', 1 / 3], ['#fff', 1 / 3], ['#1d9b48', 1 / 3]]) + `<circle cx="${X + w / 2}" cy="${Y + h / 2}" r="2.6" fill="none" stroke="#1f3f9a" stroke-width="1"/>`;
  else if (k === 'th') f = hz([['#d9312b', 1 / 6], ['#fff', 1 / 6], ['#23358f', 1 / 3], ['#fff', 1 / 6], ['#d9312b', 1 / 6]]);
  else if (k === 'jp') f = `<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="#fff"/><circle cx="${X + w / 2}" cy="${Y + h / 2}" r="6" fill="#d9312b"/>`;
  else if (k === 'br') f = `<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="#1d9b48"/><path d="M${X + 3} ${Y + h / 2} L${X + w / 2} ${Y + 2.5} L${X + w - 3} ${Y + h / 2} L${X + w / 2} ${Y + h - 2.5} Z" fill="#ffd21f"/><circle cx="${X + w / 2}" cy="${Y + h / 2}" r="4.6" fill="#2556b8"/>`;
  return `<line x1="${x}" y1="${y - 2}" x2="${x}" y2="${y + 56}" stroke="#8796aa" stroke-width="2"/><circle cx="${x}" cy="${y - 3}" r="2.4" fill="#f2c230"/>${f}<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="none" stroke="#0002"/>`;
}

/** Stadium picture (400x720): sky, stands full of fans, flags, field. `jumbo` adds the VS screen. */
function stadiumSvg(jumbo?: Record<Team, string>): string {
  let sd = 7;
  const R = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
  const SK = ['#f3cfa8', '#e0ad84', '#a8714d', '#f6dcc0'];
  const per = (x: number, y: number, k: number) =>
    `<rect x="${(x - 3.6 * k).toFixed(1)}" y="${(y - 1 * k).toFixed(1)}" width="${(7.2 * k).toFixed(1)}" height="${(8 * k).toFixed(1)}" rx="${(3 * k).toFixed(1)}" fill="${CONF_COLS[Math.floor(R() * CONF_COLS.length)]}"/><circle cx="${x.toFixed(1)}" cy="${(y - 4.2 * k).toFixed(1)}" r="${(2.9 * k).toFixed(1)}" fill="${SK[Math.floor(R() * 4)]}"/>`;
  const r1 = (x: number) => { const t = (x + 20) / 440; return 330 - 160 * t * (1 - t); };
  const r2 = (x: number) => { const t = (x + 20) / 440; return 486 - 68 * t * (1 - t); };
  let o = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 400 720" width="800" height="1440" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f7fe8"/><stop offset=".3" stop-color="#3f9cf3"/><stop offset=".46" stop-color="#a9dcff"/></linearGradient><linearGradient id="jb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a7cf0"/><stop offset="1" stop-color="#1640a8"/></linearGradient><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ad85a"/><stop offset="1" stop-color="#6fb93a"/></linearGradient></defs><rect width="400" height="720" fill="url(#sk)"/>`;
  o += ([[40, 96, 1], [352, 64, 0.85], [300, 178, 0.7], [66, 214, 0.62], [196, 36, 0.5], [150, 150, 0.45]] as const)
    .map(([x, y, k]) => `<g fill="#fff" opacity=".93" transform="translate(${x} ${y}) scale(${k})"><ellipse rx="36" ry="12"/><ellipse cx="-13" cy="-8" rx="17" ry="12"/><ellipse cx="12" cy="-12" rx="19" ry="15"/></g>`).join('');
  o += '<path d="M-20 330 Q200 250 420 330 L420 486 L-20 486 Z" fill="#d6e4f2"/>';
  for (let row = 0; row < 13; row++) for (let x = -14; x < 416; x += 8.6) { const xx = x + (row % 2) * 4.3, y = r1(xx) + 15 + row * 12.2; if (y < 480) o += per(xx, y, 1); }
  o += '<path d="M-20 325 Q200 245 420 325" fill="none" stroke="#f4f8fc" stroke-width="9"/><path d="M-20 331 Q200 251 420 331" fill="none" stroke="#9fb4cc" stroke-width="2"/>';
  o += ([[8, 'th'], [48, 'in'], [88, 'it'], [278, 'fr'], [318, 'br'], [358, 'jp']] as const).map(([x, k]) => flagSvg(x, r1(x) - 50, k)).join('');
  o += '<path d="M-20 486 Q200 452 420 486 L420 566 L-20 566 Z" fill="#c6d6ea"/>';
  for (let row = 0; row < 6; row++) for (let x = -14; x < 416; x += 11) { const xx = x + (row % 2) * 5.5, y = r2(xx) + 16 + row * 13.5; if (y < 562) o += per(xx, y, 1.3); }
  o += '<path d="M-20 484 Q200 450 420 484" fill="none" stroke="#f4f8fc" stroke-width="6"/>';
  o += ['#1c5fd6', '#ffd84a', '#e0332a', '#3fb34f', '#fff', '#ff9a2e', '#1c5fd6', '#ffd84a'].map((c, i) => `<rect x="${i * 50}" y="560" width="50" height="15" fill="${c}"/>`).join('') + '<rect y="560" width="400" height="15" fill="none" stroke="#ffffff99" stroke-width="1.5"/>';
  o += '<rect y="575" width="400" height="14" fill="#d9574a"/><path d="M0 580 H400 M0 585 H400" stroke="#fff" stroke-width=".8" opacity=".7"/><rect y="589" width="400" height="131" fill="url(#fd)"/>';
  for (let i = 0; i < 6; i++) o += `<rect y="${589 + i * 22}" width="400" height="11" fill="#ffffff" opacity=".07"/>`;
  o += '<g stroke="#fff" stroke-width="3" fill="none" opacity=".9"><path d="M200 589 V720"/><path d="M60 720 L138 589"/><path d="M340 720 L262 589"/><path d="M114 628 H286"/></g>';
  if (jumbo) {
    const ki = `<image href="${jumbo.kino}" xlink:href="${jumbo.kino}" x="${155 - 33 / ASP.kino}" y="200" width="${66 / ASP.kino}" height="66"/>`;
    const ta = `<image href="${jumbo.take}" xlink:href="${jumbo.take}" x="${245 - 33 / ASP.take}" y="200" width="${66 / ASP.take}" height="66"/>`;
    o += '<g stroke="#8796aa" stroke-width="7"><path d="M152 272 V340"/><path d="M248 272 V340"/></g><g stroke="#8796aa" stroke-width="2"><path d="M150 170 V158"/><path d="M250 170 V158"/></g><circle cx="150" cy="157" r="3" fill="#f2c230"/><circle cx="250" cy="157" r="3" fill="#f2c230"/>';
    o += '<rect x="110" y="168" width="180" height="108" rx="8" fill="#0f2f80" stroke="#fff" stroke-width="5"/><rect x="118" y="176" width="164" height="92" rx="4" fill="url(#jb)"/><path d="M118 176 H210 L182 268 H118 Z" fill="#fff" opacity=".08"/>';
    o += `<g fill="#fff" opacity=".85" transform="translate(116 182) scale(.6)">${LAUREL.leaves}</g><g fill="#fff" opacity=".85" transform="translate(284 182) scale(-.6 .6)">${LAUREL.leaves}</g>`;
    o += `${ki}${ta}<text x="200" y="230" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-style="italic" font-size="22" fill="#fff">VS</text>`;
  }
  return `${o}</svg>`;
}

const svgUrl = (t: string): string => {
  try {
    return URL.createObjectURL(new Blob([t], { type: 'image/svg+xml' }));
  } catch {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}`;
  }
};

/**
 * The jumbo screen embeds the character pictures. An SVG used as a CSS background cannot load
 * other files, so the pictures must be data: URLs inside it: fetch them first when they are files.
 */
async function asDataUrl(u: string): Promise<string> {
  if (u.startsWith('data:')) return u;
  const b = await (await fetch(u)).blob();
  return new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.readAsDataURL(b); });
}

/** Sets `--stadium` on the app (plain stands) and the title background (with the VS screen). */
export async function paintStadium(app: HTMLElement, titleBg: HTMLElement): Promise<void> {
  const plain = svgUrl(stadiumSvg());
  app.style.setProperty('--stadium', `url("${plain}")`);
  titleBg.style.backgroundImage = `url("${plain}")`;
  try {
    const [kino, take] = await Promise.all([asDataUrl(ART.kino), asDataUrl(ART.take)]);
    titleBg.style.backgroundImage = `url("${svgUrl(stadiumSvg({ kino, take }))}")`;
  } catch {
    /* keep the plain stands */
  }
}

/** Falling confetti pieces inside `el`. */
export function confetti(el: HTMLElement, n: number): void {
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  el.innerHTML = Array.from({ length: n }, () =>
    `<i style="left:${rnd(0, 100).toFixed(1)}%;background:${CONF_COLS[Math.floor(Math.random() * CONF_COLS.length)]};--dx:${rnd(-40, 40).toFixed(0)}px;--r:${rnd(360, 1080).toFixed(0)}deg;animation-duration:${rnd(4, 8).toFixed(1)}s;animation-delay:-${rnd(0, 8).toFixed(1)}s"></i>`).join('');
}
