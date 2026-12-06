// SVG symbols. All original drawings (no Meiji logos or package images).
// kinoko: dome-shaped chocolate cap (upper flavour layer + lower chocolate layer) on a thick cracker stem.
// takenoko: bamboo-shoot cone of tiered chocolate over a round cookie base.
const SYMBOLS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <linearGradient id="gMango" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd84d"/><stop offset=".65" stop-color="#ffb21a"/><stop offset="1" stop-color="#f08c00"/></linearGradient>
    <linearGradient id="gPista" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9e07a"/><stop offset="1" stop-color="#7fa634"/></linearGradient>
    <linearGradient id="gChoco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4429"/><stop offset="1" stop-color="#4f2a17"/></linearGradient>
    <linearGradient id="gCracker" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2b86c"/><stop offset=".45" stop-color="#f6dca0"/><stop offset="1" stop-color="#d9a957"/></linearGradient>
    <linearGradient id="gCookie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d38c"/><stop offset="1" stop-color="#d9a24f"/></linearGradient>

    <!-- mango kinoko body (100x120) -->
    <symbol id="kmb" viewBox="0 0 100 120">
      <path d="M33 54 H67 L69 102 Q69 111 60 111 H40 Q31 111 31 102 Z" fill="url(#gCracker)" stroke="#a8742f" stroke-width="2.5" stroke-linejoin="round"/>
      <g fill="#c48b3f"><circle cx="43" cy="78" r="1.8"/><circle cx="57" cy="86" r="1.8"/><circle cx="46" cy="98" r="1.8"/><circle cx="56" cy="71" r="1.8"/></g>
      <path d="M5 50 C5 22 25 8 50 8 C75 8 95 22 95 50 C95 59 89 64 80 64 H20 C11 64 5 59 5 50 Z" fill="url(#gChoco)" stroke="#3a1e10" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M7 45 C7 22 26 9.5 50 9.5 C74 9.5 93 22 93 45 C78 52 22 52 7 45 Z" fill="url(#gMango)"/>
      <path d="M7 45 C22 52 78 52 93 45" fill="none" stroke="#c46a00" stroke-width="2" opacity=".55"/>
      <path d="M20 34 Q25 22 39 16" fill="none" stroke="#fff6c8" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      <circle cx="46" cy="16" r="2.2" fill="#fff6c8" opacity=".9"/>
    </symbol>
    <symbol id="km" viewBox="0 0 100 120">
      <g fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round">
        <path d="M33 54 H67 L69 102 Q69 111 60 111 H40 Q31 111 31 102 Z"/>
        <path d="M5 50 C5 22 25 8 50 8 C75 8 95 22 95 50 C95 59 89 64 80 64 H20 C11 64 5 59 5 50 Z"/>
      </g>
      <use href="#kmb"/>
    </symbol>

    <!-- pistachio takenoko body (100x120) -->
    <symbol id="tpb" viewBox="0 0 100 120">
      <path d="M18 80 C16 98 28 114 50 114 C72 114 84 98 82 80 Z" fill="url(#gCookie)" stroke="#a8742f" stroke-width="2.5" stroke-linejoin="round"/>
      <g fill="#b9853c"><circle cx="32" cy="98" r="1.6"/><circle cx="44" cy="105" r="1.6"/><circle cx="58" cy="104" r="1.6"/><circle cx="69" cy="96" r="1.6"/><circle cx="50" cy="95" r="1.6"/></g>
      <path d="M50 6 C58 6 64 15 67.5 27 L69 33 C73 42 77 54 80 66 L81 72 C83 78 84 82 84 86 Q50 96 16 86 C16 82 17 78 19 72 L20 66 C23 54 27 42 31 33 L32.5 27 C36 15 42 6 50 6 Z" fill="url(#gPista)" stroke="#4d7417" stroke-width="2.5" stroke-linejoin="round"/>
      <g fill="none" stroke="#4d7417" stroke-width="2.2" stroke-linecap="round" opacity=".75">
        <path d="M33 29 Q50 36 67 29"/><path d="M24 52 Q50 61 76 52"/><path d="M19 72 Q50 82 81 72"/>
      </g>
      <g fill="none" stroke="#e6f3b0" stroke-width="2" stroke-linecap="round" opacity=".8">
        <path d="M36 33 Q50 38.5 64 33"/><path d="M27 56 Q50 64 73 56"/><path d="M22 76 Q50 85 78 76"/>
      </g>
      <g fill="#a8c95a"><circle cx="44" cy="44" r="1.5"/><circle cx="60" cy="46" r="1.5"/><circle cx="38" cy="64" r="1.5"/><circle cx="63" cy="67" r="1.5"/><circle cx="51" cy="21" r="1.5"/></g>
      <path d="M41 22 Q44 14 48 10" fill="none" stroke="#f4fad8" stroke-width="4" stroke-linecap="round" opacity=".9"/>
    </symbol>
    <symbol id="tp" viewBox="0 0 100 120">
      <g fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round">
        <path d="M18 80 C16 98 28 114 50 114 C72 114 84 98 82 80 Z"/>
        <path d="M50 6 C58 6 64 15 67.5 27 C73 42 79 60 84 86 Q50 96 16 86 C21 60 27 42 32.5 27 C36 15 42 6 50 6 Z"/>
      </g>
      <use href="#tpb"/>
    </symbol>

    <!-- stackable pieces -->
    <symbol id="pkm" viewBox="0 0 80 60">
      <path d="M29 30 H51 L52.5 53 Q52.5 58 47.5 58 H32.5 Q27.5 58 27.5 53 Z" fill="url(#gCracker)" stroke="#a8742f" stroke-width="2" stroke-linejoin="round"/>
      <g fill="#c48b3f"><circle cx="36" cy="45" r="1.3"/><circle cx="44" cy="51" r="1.3"/></g>
      <path d="M3 25 C3 10 18 2 40 2 C62 2 77 10 77 25 C77 30.5 73 34 67 34 H13 C7 34 3 30.5 3 25 Z" fill="url(#gChoco)" stroke="#3a1e10" stroke-width="2" stroke-linejoin="round"/>
      <path d="M4.5 22 C4.5 10 19 3.3 40 3.3 C61 3.3 75.5 10 75.5 22 C63 27.5 17 27.5 4.5 22 Z" fill="url(#gMango)"/>
      <path d="M15 17 Q19 9.5 30 6.5" fill="none" stroke="#fff6c8" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>
    </symbol>
    <symbol id="ptp" viewBox="0 0 60 70"><use href="#tpb" x="0" y="0" width="60" height="70"/></symbol>

    <!-- harvest relay items (40x40) -->
    <symbol id="mango" viewBox="0 0 40 40">
      <g transform="rotate(-28 20 21)">
        <path d="M21 4 C30 5 34 13 33 22 C32 31 26 37 18 37 C11 37 7 32 7 26 C7 20 11 18 12 13 C13 8 16 4 21 4 Z" fill="url(#gMango)" stroke="#c46a00" stroke-width="1.6"/>
        <path d="M28 10 C32 15 32 24 29 30" fill="none" stroke="#e8503a" stroke-width="3.2" stroke-linecap="round" opacity=".35"/>
        <path d="M13 19 Q14 13 18 10" fill="none" stroke="#fff6c8" stroke-width="2" stroke-linecap="round"/>
      </g>
      <path d="M26 6 C27 3 29 2 31 1.5" fill="none" stroke="#6b4a1d" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M29 3 C32 0 37 1 39 4 C35 6.5 31 6 29 3 Z" fill="#5f9a2a"/>
    </symbol>
    <symbol id="pista" viewBox="0 0 40 40">
      <g transform="rotate(18 20 20)">
        <path d="M20 3 C28 3 32 12 32 21 C32 31 27 37 20 37 C13 37 8 31 8 21 C8 12 12 3 20 3 Z" fill="#ead6aa" stroke="#a9874d" stroke-width="1.6"/>
        <path d="M20 6 C25 9 26.5 15 26 21 C25.5 27 23 32 20 33 C17 32 14.5 27 14 21 C13.5 15 15 9 20 6 Z" fill="#8fb63c" stroke="#5c7d1c" stroke-width="1.3"/>
        <path d="M20 9 C22.5 13 23 20 21.5 28" fill="none" stroke="#b85a7a" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>
        <path d="M11.5 14 Q12.5 9 15.5 6.5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
      </g>
    </symbol>
    <symbol id="cacao" viewBox="0 0 40 40"><path d="M20 3 C31 6 34 20 31 30 C28 37 12 37 9 30 C6 20 9 6 20 3 Z" fill="#c8742a" stroke="#8a4416" stroke-width="1.5"/><path d="M20 5 V35 M14 7 C11 16 11 26 13 33 M26 7 C29 16 29 26 27 33" stroke="#9a4f1a" stroke-width="2" fill="none" stroke-linecap="round"/></symbol>
    <symbol id="bug" viewBox="0 0 40 40"><g stroke="#3b2a20" stroke-width="2" stroke-linecap="round"><path d="M10 18 L4 14 M10 24 L3 24 M10 30 L4 34 M30 18 L36 14 M30 24 L37 24 M30 30 L36 34 M17 7 L13 2 M23 7 L27 2"/></g><ellipse cx="20" cy="25" rx="10" ry="12" fill="#5a4a6e"/><path d="M20 13 V37" stroke="#3b2f48" stroke-width="1.5"/><circle cx="20" cy="10" r="5.5" fill="#3b2f48"/><circle cx="18" cy="9" r="1.3" fill="#fff"/><circle cx="22" cy="9" r="1.3" fill="#fff"/></symbol>
    <symbol id="basket" viewBox="0 0 100 50"><path d="M5 12 H95 L85 47 H15 Z" fill="#d7a868" stroke="#5a3220" stroke-width="3" stroke-linejoin="round"/><path d="M10 24 H90 M13 35 H87 M35 12 L38 47 M65 12 L62 47 M50 12 V47" stroke="#a87444" stroke-width="2" fill="none"/><rect x="2" y="6" width="96" height="9" rx="4.5" fill="#5a3220"/></symbol>

    <!-- quiz -->
    <symbol id="globe" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#7fb5d9" stroke="#2b4a7a" stroke-width="2"/><path d="M9 13 C13 10 17 12 16 16 C15 20 10 19 9 23 C8 19 7 15 9 13 Z M22 7 C27 8 31 12 30 15 C27 16 25 13 22 15 C20 12 20 9 22 7 Z M21 22 C26 20 31 22 30 27 C28 32 24 34 22 31 C21 28 18 26 21 22 Z" fill="#6aa84f"/><ellipse cx="20" cy="20" rx="8" ry="17" fill="none" stroke="#2b4a7a" stroke-width="1"/><path d="M3 20 H37" stroke="#2b4a7a" stroke-width="1"/></symbol>
    <symbol id="f-india" viewBox="0 0 60 40"><rect width="60" height="13.4" fill="#ff9933"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.6" width="60" height="13.4" fill="#138808"/><circle cx="30" cy="20" r="5" fill="none" stroke="#0b3d91" stroke-width="1.3"/><circle cx="30" cy="20" r="1" fill="#0b3d91"/></symbol>
    <symbol id="f-niger" viewBox="0 0 60 40"><rect width="60" height="13.4" fill="#e05206"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.6" width="60" height="13.4" fill="#0db02b"/><circle cx="30" cy="20" r="4.2" fill="#e05206"/></symbol>
    <symbol id="f-ireland" viewBox="0 0 60 40"><rect width="20.1" height="40" fill="#169b62"/><rect x="20" width="20.1" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ff883e"/></symbol>
    <symbol id="f-italy" viewBox="0 0 60 40"><rect width="20.1" height="40" fill="#009246"/><rect x="20" width="20.1" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce2b37"/></symbol>
    <symbol id="f-france" viewBox="0 0 60 40"><rect width="20.1" height="40" fill="#0055a4"/><rect x="20" width="20.1" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ef4135"/></symbol>
    <symbol id="f-mexico" viewBox="0 0 60 40"><rect width="20.1" height="40" fill="#006847"/><rect x="20" width="20.1" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce1126"/><circle cx="30" cy="20" r="4" fill="#8c5a2b"/></symbol>

    <!-- result medal: disc colour comes from CSS color -->
    <symbol id="medal" viewBox="0 0 64 80">
      <path d="M14 2 H28 L36 30 H22 Z" fill="#d6402f"/><path d="M50 2 H36 L28 30 H42 Z" fill="#2f5fb3"/>
      <circle cx="32" cy="52" r="25" fill="currentColor" stroke="#4a2c1d" stroke-width="3"/>
      <circle cx="32" cy="52" r="18" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>
      <path d="M32 40 L35.5 48 L44 48.5 L37.5 54 L39.5 62.5 L32 58 L24.5 62.5 L26.5 54 L20 48.5 L28.5 48 Z" fill="#fff" opacity=".9"/>
    </symbol>

    <!-- UI icons (stroke = currentColor) -->
    <symbol id="i-snd" viewBox="0 0 24 24"><path d="M4 9.5 H7.5 L12 5.5 V18.5 L7.5 14.5 H4 Z" fill="currentColor"/><path d="M15.5 9 Q17.5 12 15.5 15 M18 6.5 Q22 12 18 17.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="i-mute" viewBox="0 0 24 24"><path d="M4 9.5 H7.5 L12 5.5 V18.5 L7.5 14.5 H4 Z" fill="currentColor"/><path d="M15.5 9.5 L20.5 14.5 M20.5 9.5 L15.5 14.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  </defs>
</svg>`;

export function injectSprites(): void {
  document.body.insertAdjacentHTML('afterbegin', SYMBOLS);
}

/** Inline SVG that references a symbol. */
export function useSvg(id: string, viewBox: string): string {
  return `<svg viewBox="${viewBox}" aria-hidden="true"><use href="#${id}"/></svg>`;
}
