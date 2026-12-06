(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function i(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=i(o);fetch(o.href,r)}})();const Ct=`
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
</svg>`;function $t(){document.body.insertAdjacentHTML("afterbegin",Ct)}function S(e,t){return`<svg viewBox="${t}" aria-hidden="true"><use href="#${e}"/></svg>`}const Mt={kino:{sym:"pkm",w:80,h:60,step:34,speed:150,tol:.62},take:{sym:"ptp",w:60,h:70,step:42,speed:130,tol:.55}},g={durationSec:30,warnSec:10,perfectPx:6,speedUp:1.06,maxSpeedRatio:2.2,cameraLine:.55,sideMargin:6,moverTop:14,groundSurface:30},T={participation:50,perFloor:10,perPerfect:20},Lt=3,St=1,it={kino:51240,take:49880},ct="kinotake.day.v1",Z="kinotake.contrib.v1",st="kinotake.sound.v1",X=new Map;function O(e,t){let i=null;try{i=localStorage.getItem(e)}catch{i=X.get(e)??null}if(i==null&&(i=X.get(e)??null),i==null)return t;try{return JSON.parse(i)}catch{return t}}function W(e,t){const i=JSON.stringify(t);X.set(e,i);try{localStorage.setItem(e,i)}catch{}}function qt(e=new Date){const t=i=>String(i).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function j(){const e=O(ct,null),t=qt();return!e||e.date!==t||typeof e.plays!="number"?{date:t,plays:0,bonus:0,qrUsed:!1}:e}const p={team:null,limit(){return Lt+j().bonus},remaining(){return 1/0},consumePlay(){return!0},qrUsed(){return j().qrUsed},useQr(){const e=j();return e.qrUsed?!1:(e.qrUsed=!0,e.bonus+=St,W(ct,e),!0)},teamPoints(){const e=O(Z,{kino:0,take:0});return{kino:it.kino+(Number(e.kino)||0),take:it.take+(Number(e.take)||0)}},addTeamPoints(e,t){const i=O(Z,{kino:0,take:0});i[e]=(Number(i[e])||0)+t,W(Z,i)},soundOn(){return O(st,!0)},setSound(e){W(st,e)}};let B=null;function dt(){if(!p.soundOn())return null;try{if(!B){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;B=new e}return B.state==="suspended"&&B.resume(),B}catch{return null}}function w(e,t,i="sine",s=.15,o,r=0){const a=dt();if(!a)return;const c=a.currentTime+r,l=a.createOscillator(),u=a.createGain();l.type=i,l.frequency.setValueAtTime(e,c),o&&l.frequency.exponentialRampToValueAtTime(o,c+t),u.gain.setValueAtTime(s,c),u.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(u).connect(a.destination),l.start(c),l.stop(c+t+.02)}const v={unlock(){dt()},count(){w(660,.12,"square",.06)},start(){w(990,.25,"square",.06)},land(){w(220,.09,"triangle",.2)},perfect(){w(880,.1,"triangle",.12),w(1320,.16,"triangle",.12,void 0,.08)},fall(){w(400,.5,"sawtooth",.06,90)},end(){w(523,.12,"triangle",.12),w(659,.12,"triangle",.12,void 0,.12),w(784,.25,"triangle",.12,void 0,.24)}},n=e=>{const t=document.getElementById(e);if(!t)throw new Error(`#${e} not found`);return t},$=e=>e.toLocaleString("ja-JP");function E(e,t){document.querySelectorAll(".screen").forEach(i=>i.classList.toggle("on",i.id===e)),n("barTitle").textContent=t}function _(e){return n(e).classList.contains("on")}let nt=0;function P(e){const t=n("toast");t.textContent=e,t.classList.add("on"),clearTimeout(nt),nt=window.setTimeout(()=>t.classList.remove("on"),1800)}function K(e,t=p.teamPoints()){const i=t.kino+t.take||1;n(`${e}K`).innerHTML=`きのこ陣営<b>${$(t.kino)}</b>`,n(`${e}T`).innerHTML=`たけのこ陣営<b>${$(t.take)}</b>`,n(`${e}BK`).style.width=`${t.kino/i*100}%`,n(`${e}BT`).style.width=`${t.take/i*100}%`}function ht(e,t){return`
    <div class="score-card">
      <div class="ttl">${t}</div>
      <div class="tb-lbl"><span id="${e}K"></span><span id="${e}T"></span></div>
      <div class="tb"><i id="${e}BK" style="background:var(--mango)"></i><i id="${e}BT" style="background:var(--pista)"></i></div>
    </div>`}function F(){return""}function J(e,t){const i=[];return e.hidden=!1,e.innerHTML="",["3","2","1","START!"].forEach((s,o)=>{i.push(window.setTimeout(()=>{e.innerHTML=`<span class="${s==="START!"?"go":""}">${s}</span>`,s==="START!"?v.start():v.count()},o*650))}),i.push(window.setTimeout(()=>{e.hidden=!0,t()},3*650+450)),()=>{i.forEach(s=>clearTimeout(s)),e.hidden=!0}}function ft(e,t){const i=t==="kino";e.className=`camp-badge ${i?"k":"t"}`,e.innerHTML=`<svg viewBox="0 0 100 120" aria-hidden="true"><use href="#${i?"km":"tp"}"/></svg>${i?"きのこ陣営":"たけのこ陣営"}`}function ot(e,t,i,s,o,r){let a=`<path d="M${e} ${t} Q${i} ${s} ${o} ${r}" fill="none" stroke="#e0a312" stroke-width="2.5" stroke-linecap="round"/>`;for(let c=1;c<=6;c++){const l=c/6.6,u=(1-l)**2*e+2*(1-l)*l*i+l*l*o,h=(1-l)**2*t+2*(1-l)*l*s+l*l*r,f=2*(1-l)*(i-e)+2*l*(o-i),k=2*(1-l)*(s-t)+2*l*(r-s),L=Math.atan2(k,f)*180/Math.PI;for(const H of[-40,40])a+=`<ellipse cx="${u.toFixed(1)}" cy="${h.toFixed(1)}" rx="8" ry="3.6" transform="rotate(${(L+H).toFixed(1)} ${u.toFixed(1)} ${h.toFixed(1)}) translate(6 0)" fill="#f7c429" stroke="#fff" stroke-width="1.2"/>`}return a}const Tt=[[92,22,20,"#f7c429"],[128,52,-30,"#e8503a"],[300,18,35,"#f7c429"],[268,48,-15,"#4fb3ff"],[352,92,25,"#e8503a"],[44,96,-20,"#f7c429"],[182,132,40,"#e8503a"],[226,128,-35,"#f7c429"]];function Et(){return`
<svg class="hero-svg" viewBox="0 0 400 250" role="img" aria-label="きのたけカップ 今大会はマンゴーの山 対 ピスタチオの里">
  <defs>
    <linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d8ce0"/><stop offset="1" stop-color="#a6dcff"/></linearGradient>
    <pattern id="hCrowd" width="14" height="10" patternUnits="userSpaceOnUse">
      <rect width="14" height="10" fill="#c9d6ee"/>
      <circle cx="3" cy="3" r="2.4" fill="#f28b82"/><circle cx="10" cy="4" r="2.4" fill="#8ab4f8"/>
      <circle cx="6.5" cy="8" r="2.4" fill="#fdd663"/><circle cx="12.5" cy="9" r="2" fill="#c58af9"/>
    </pattern>
  </defs>
  <rect width="400" height="250" fill="url(#hSky)"/>
  <g fill="#fff" opacity=".9">
    <ellipse cx="44" cy="40" rx="30" ry="11"/><ellipse cx="64" cy="33" rx="18" ry="11"/>
    <ellipse cx="350" cy="30" rx="34" ry="11"/><ellipse cx="330" cy="24" rx="18" ry="10"/>
    <ellipse cx="372" cy="64" rx="22" ry="8"/>
  </g>
  <!-- stands and field -->
  <path d="M0 150 Q200 104 400 150 V206 H0 Z" fill="url(#hCrowd)"/>
  <path d="M0 150 Q200 104 400 150" fill="none" stroke="#eef3fb" stroke-width="5"/>
  <path d="M0 196 Q200 178 400 196 V250 H0 Z" fill="#7fcd52"/>
  <path d="M0 214 Q200 198 400 214 M0 234 Q200 220 400 234" fill="none" stroke="#a3de7c" stroke-width="7"/>
  ${Tt.map(([t,i,s,o])=>`<rect x="${t}" y="${i}" width="7" height="4" rx="1" fill="${o}" transform="rotate(${s} ${t} ${i})"/>`).join("")}
  <!-- flags of origin: India (mango) / Italy (pistachio) -->
  <g>
    <line x1="14" y1="146" x2="14" y2="206" stroke="#eef3fb" stroke-width="2.5"/>
    <rect x="15" y="146" width="30" height="7" fill="#ff9933"/><rect x="15" y="153" width="30" height="7" fill="#fff"/><rect x="15" y="160" width="30" height="7" fill="#138808"/>
    <circle cx="30" cy="156.5" r="2.6" fill="none" stroke="#0b3d91" stroke-width="1"/>
    <line x1="386" y1="146" x2="386" y2="206" stroke="#eef3fb" stroke-width="2.5"/>
    <rect x="355" y="146" width="10" height="21" fill="#009246"/><rect x="365" y="146" width="10" height="21" fill="#fff"/><rect x="375" y="146" width="10" height="21" fill="#ce2b37"/>
  </g>
  <!-- crown, laurel, title -->
  ${ot(66,116,30,86,50,34)}
  ${ot(334,116,370,86,350,34)}
  <path d="M180 42 L175 16 L189 28 L200 8 L211 28 L225 16 L220 42 Z" fill="#f7c429" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="200" cy="30" r="3" fill="#e8503a"/>
  <text x="200" y="83" text-anchor="middle" class="hero-title" font-size="40" fill="#4a2c1d" stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke">きのたけカップ</text>
  <path d="M112 94 H288 L280 105 L288 116 H112 L120 105 Z" fill="#fff8e6" stroke="#f0b93a" stroke-width="2"/>
  <text x="200" y="110" text-anchor="middle" font-size="12.5" font-weight="900" letter-spacing="2" fill="#d6402f">KINOTAKE CUP</text>
  <!-- featured flavors -->
  <use href="#km" x="44" y="120" width="96" height="115"/>
  <use href="#tp" x="260" y="120" width="96" height="115"/>
  <text x="200" y="196" text-anchor="middle" font-size="30" font-weight="900" font-style="italic" fill="#d6402f" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke">VS</text>
  <g font-size="12" font-weight="900" text-anchor="middle" fill="#fff">
    <rect x="42" y="228" width="100" height="20" rx="10" fill="#e07a0a" stroke="#fff" stroke-width="2"/>
    <text x="92" y="242">マンゴーの山</text>
    <rect x="252" y="228" width="112" height="20" rx="10" fill="#5f8f24" stroke="#fff" stroke-width="2"/>
    <text x="308" y="242">ピスタチオの里</text>
  </g>
</svg>`}function Ht(){return`
  <section class="screen" id="s-select">
    <div class="hero">${Et()}</div>
    <h2 class="sel-h">どっちの陣営で戦う？</h2>
    <div class="teams">
      <button class="team k" data-team="kino" type="button">${S("km","0 0 100 120")}<div><div class="h">きのこ陣営</div><div class="o">マンゴーの山｜インドのマンゴー</div><div class="d">安定の守りタイプ＋助っ人外国人選手</div></div></button>
      <button class="team t" data-team="take" type="button">${S("tp","0 0 100 120")}<div><div class="h">たけのこ陣営</div><div class="o">ピスタチオの里｜イタリアのピスタチオ</div><div class="d">スピードの攻めタイプ＋助っ人外国人選手</div></div></button>
    </div>
    ${ht("sel","現在の陣営の勝ち点")}
    <p class="howto">3つの種目で、陣営に勝ち点を送ろう</p>
    <p class="lives" id="selPlays"></p>
  </section>`}function At(e){document.querySelectorAll(".team").forEach(t=>t.addEventListener("click",()=>{v.unlock(),p.team=t.dataset.team,e(p.team)}))}function ut(){K("sel"),n("selPlays").textContent=F(),E("s-select","きのたけカップ 地区大会")}const q={stack:{id:"stack",name:"きのたけ積み上げ",desc:"30秒で、落とさず高く積もう",teamNote:"きのこは広くて安定、たけのこは細くて難しい",icon:{sym:"pkm",viewBox:"0 0 80 60"},medals:[400,250,150]},harvest:{id:"harvest",name:"産地の収穫リレー",desc:"インドのマンゴー、イタリアのピスタチオ、カカオをリレーで収穫",teamNote:"きのこはカゴが広い、たけのこは動きが速い",icon:{sym:"mango",viewBox:"0 0 40 40"},medals:[450,300,180]},quiz:{id:"quiz",name:"産地クイズ",desc:"マンゴーとピスタチオの産地を、国旗や○×であてよう",teamNote:"きのこはヒント1回、たけのこは速答×1.5",icon:{sym:"globe",viewBox:"0 0 40 40"},medals:[300,220,140]}},Bt=["stack","harvest","quiz"];function Pt(e){return T.participation+e.rows.reduce((t,i)=>t+i.pts,0)}function pt(e,t){const[i,s,o]=q[e].medals;return t>=i?{id:"gold",label:"金メダル"}:t>=s?{id:"silver",label:"銀メダル"}:t>=o?{id:"bronze",label:"銅メダル"}:{id:"entry",label:"入賞"}}function Ft(){return`
  <section class="screen" id="s-events">
    <div class="res-top"><span id="evTeam"></span></div>
    <h2 style="margin-top:10px">種目をえらぼう</h2>
    <p class="sub">どの種目でも、勝ち点は陣営への1票になる</p>
    <div class="events">${Bt.map((t,i)=>{const s=q[t];return`<button class="event" data-event="${t}" type="button">
      <span class="ev-ic">${S(s.icon.sym,s.icon.viewBox)}<span class="ev-no">EVENT ${String(i+1).padStart(2,"0")}</span></span>
      <span class="ev-tx"><span class="ev-h">${s.name}</span><span class="ev-d">${s.desc}</span><span class="ev-n">${s.teamNote}</span></span>
    </button>`}).join("")}</div>
    <div class="actions">
      <p class="lives" id="evPlays"></p>
      <button class="btn line" id="evBack" type="button">陣営をえらびなおす</button>
    </div>
  </section>`}function Nt(e,t){document.querySelectorAll(".event").forEach(i=>i.addEventListener("click",()=>{if(v.unlock(),!p.team)return t();if(p.remaining()<=0){P("今日のプレイは終わり（また明日！）");return}e(p.team,i.dataset.event)})),n("evBack").addEventListener("click",t)}function mt(){ft(n("evTeam"),p.team??"kino");const e=p.remaining();n("evPlays").textContent=e>0?F():"今日のプレイは終わり（また明日！）",document.querySelectorAll(".event").forEach(t=>t.classList.toggle("off",e<=0)),E("s-events","種目をえらぶ")}class Rt{constructor(t,i,s){this.spec=t,this.els=i,this.cb=s,this.W=0,this.H=0,this.stack=[],this.perfects=0,this.dir=1,this.cam=0,this.running=!1,this.dropping=!1,this.over=!1,this.startAt=0,this.lastFrame=0,this.raf=0,this.watchdog=0,this.timers=[],this.lastShownSec=-1,this.ro=null,this.onWinResize=()=>this.resize(),this.loop=o=>{if(!this.running)return;const r=Math.min(.05,(o-this.lastFrame)/1e3);this.lastFrame=o,this.tickTime(o)&&(this.dropping||(this.mx+=this.dir*this.speed*r,this.mx>this.maxX()&&(this.mx=this.maxX(),this.dir=-1),this.mx<this.minX()&&(this.mx=this.minX(),this.dir=1),this.renderMover()),this.raf=requestAnimationFrame(this.loop))},this.speed=t.speed,this.measure(),this.mx=this.minX(),this.reset(),typeof ResizeObserver<"u"?(this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(i.field)):window.addEventListener("resize",this.onWinResize)}reset(){const{world:t,mover:i,ground:s,tip:o}=this.els,r=this.spec;t.querySelectorAll(".pc,.pop").forEach(a=>a.remove()),t.style.transition="none",t.style.transform="translateY(0)",t.offsetHeight,t.style.transition="",s.style.width=`${r.w+30}px`,s.style.marginLeft=`${-(r.w+30)/2}px`,i.innerHTML="",i.appendChild(this.pieceEl()),i.style.width=`${r.w}px`,i.style.height=`${r.h}px`,i.style.transition="none",o.style.display="block",this.renderMover()}pieceEl(){const t=this.spec,i=document.createElement("div");return i.className="pc",i.style.width=`${t.w}px`,i.style.height=`${t.h}px`,i.innerHTML=S(t.sym,`0 0 ${t.w} ${t.h}`),i}measure(){this.W=this.els.field.clientWidth,this.H=this.els.field.clientHeight}half(){return this.spec.w/2}maxX(){return Math.max(0,this.W/2-this.half()-g.sideMargin)}minX(){return-this.maxX()}landBottom(t=this.stack.length){return g.groundSurface+t*this.spec.step}topOff(){return this.stack.length?this.stack[this.stack.length-1].off:0}renderMover(){const t=this.W/2+this.mx-this.half();this.els.mover.style.transform=`translate(${t}px, ${g.moverTop}px)`}placeInWorld(t,i,s){t.style.left=`calc(50% + ${i-this.half()}px)`,t.style.bottom=`${s}px`}updateCamera(){const t=this.landBottom()-(1-g.cameraLine)*this.H,i=Math.max(this.cam,t,0);i!==this.cam&&(this.cam=i,this.els.world.style.transform=`translateY(${this.cam}px)`)}begin(){this.over||this.running||(this.measure(),this.running=!0,this.startAt=performance.now(),this.lastFrame=this.startAt,this.raf=requestAnimationFrame(this.loop),this.watchdog=window.setInterval(()=>this.tickTime(performance.now()),250))}destroy(){var t;this.running=!1,this.over=!0,cancelAnimationFrame(this.raf),clearInterval(this.watchdog),this.timers.forEach(i=>clearTimeout(i)),this.timers=[],(t=this.ro)==null||t.disconnect(),window.removeEventListener("resize",this.onWinResize)}later(t,i){this.timers.push(window.setTimeout(t,i))}timeLeft(t){return g.durationSec-(t-this.startAt)/1e3}tickTime(t){if(!this.running)return!1;const i=this.timeLeft(t),s=Math.max(0,Math.ceil(i));return s!==this.lastShownSec&&(this.lastShownSec=s,this.cb.onTime(s)),i<=0?(this.end("timeup"),!1):!0}end(t){this.over||(this.running=!1,this.over=!0,cancelAnimationFrame(this.raf),clearInterval(this.watchdog),this.cb.onEnd({reason:t,floors:this.stack.length,perfects:this.perfects}))}drop(){if(!this.running||this.dropping||this.over)return;this.dropping=!0,this.els.tip.style.display="none";const t=this.spec,i=this.half(),s=this.mx,o=this.stack.length,r=this.landBottom(o),a=s-this.topOff(),c=this.H-r-t.h+this.cam,l=c-g.moverTop,u=Math.max(140,Math.min(380,l*.9)),{mover:h,world:f}=this.els;h.style.transition=`transform ${u}ms cubic-bezier(.5,0,1,1)`,h.style.transform=`translate(${this.W/2+s-i}px, ${c}px)`,this.later(()=>{if(this.over)return;if(h.style.transition="none",o>0&&Math.abs(a)>t.w*t.tol){this.running=!1,cancelAnimationFrame(this.raf),clearInterval(this.watchdog);const A=this.pieceEl();this.placeInWorld(A,s,r),A.style.transition="transform .7s cubic-bezier(.4,0,1,1), opacity .7s",f.appendChild(A),h.style.transform="translate(-999px,0)",v.fall(),requestAnimationFrame(()=>requestAnimationFrame(()=>{const et=a>0?1:-1;A.style.transform=`translate(${60*et}px, 260px) rotate(${80*et}deg)`,A.style.opacity="0"})),this.later(()=>this.end("fall"),900);return}let k=s,L=!1;o===0?L=Math.abs(s)<=g.perfectPx:Math.abs(a)<=g.perfectPx&&(k=this.topOff(),L=!0);const H=this.pieceEl();this.placeInWorld(H,k,r),H.style.zIndex=String(500-o),f.appendChild(H),this.stack.push({off:k}),L&&this.perfects++,this.popText(L?"PERFECT! +30":"+10",k,r+t.h+6,L),L?v.perfect():v.land(),this.cb.onScore(this.score(),this.stack.length),this.speed=Math.min(t.speed*g.maxSpeedRatio,this.speed*g.speedUp),this.updateCamera(),this.mx=this.dir>0?this.minX():this.maxX(),this.renderMover(),this.dropping=!1},u)}score(){return this.stack.length*10+this.perfects*20}popText(t,i,s,o){const r=document.createElement("div");r.className=o?"pop":"pop small",r.textContent=t,r.style.bottom=`${s}px`,this.els.world.appendChild(r);const a=Math.max(0,this.W/2-r.offsetWidth/2-6);r.style.left=`calc(50% + ${Math.max(-a,Math.min(a,i))}px)`,this.later(()=>r.remove(),900)}resize(){const t=this.els.field.clientWidth,i=this.els.field.clientHeight;if(t===0||i===0||t===this.W&&i===this.H)return;this.W=t,this.H=i,this.mx=Math.max(this.minX(),Math.min(this.maxX(),this.mx)),this.dropping||this.renderMover();const s=this.landBottom()-(1-g.cameraLine)*this.H;this.cam=Math.max(0,s),this.els.world.style.transform=`translateY(${this.cam}px)`}}function Qt(){return`
  <section class="screen" id="s-game">
    <div class="hud">
      <div class="box"><div class="lb">SCORE</div><div class="vl" id="hScore">0</div></div>
      <div class="box"><div class="lb">段数</div><div class="vl" id="hFloor">0</div></div>
      <div class="box"><div class="lb">のこり</div><div class="vl" id="hTime">30</div></div>
    </div>
    <div class="field" id="field">
      <div class="world" id="world"><div class="ground" id="ground"></div></div>
      <div class="mover" id="mover"></div>
      <div class="tip" id="tip">タップで落とす</div>
      <div class="count" id="count" hidden>3</div>
    </div>
    <button class="btn dark taphint" id="dropBtn" type="button">タップして積む</button>
    <p class="lives" id="hPlays"></p>
  </section>`}let C=null,N=null;function R(){C==null||C.drop()}function zt(){n("field").addEventListener("pointerdown",e=>{e.preventDefault(),R()}),n("dropBtn").addEventListener("pointerdown",e=>{e.preventDefault(),R()}),n("dropBtn").addEventListener("click",e=>{e.detail===0&&R()}),document.addEventListener("keydown",e=>{e.code!=="Space"||!_("s-game")||(e.preventDefault(),e.repeat||R())})}function Ot(e,t){C==null||C.destroy(),N==null||N(),E("s-game",`種目：${q.stack.name}`),n("hScore").textContent="0",n("hFloor").textContent="0",n("hTime").textContent=String(g.durationSec),n("hTime").classList.remove("warn"),n("hPlays").textContent=F();const i=new Rt(Mt[e],{field:n("field"),world:n("world"),mover:n("mover"),ground:n("ground"),tip:n("tip")},{onTime(s){n("hTime").textContent=String(s),n("hTime").classList.toggle("warn",s<=g.warnSec)},onScore(s,o){n("hScore").textContent=$(s),n("hFloor").textContent=String(o)},onEnd(s){i.destroy(),C===i&&(C=null),v.end(),t({event:"stack",reason:s.reason==="timeup"?"タイムアップ！":"落としてしまった！",rows:[{label:`積んだ段数 <b>${s.floors}</b>段 × ${T.perFloor}`,pts:s.floors*T.perFloor},{label:`PERFECT <b>${s.perfects}</b>回 × ${T.perPerfect}`,pts:s.perfects*T.perPerfect}]})}});C=i,N=J(n("count"),()=>i.begin())}const It={kino:{w:96,speed:340},take:{w:66,speed:480}},I=[{sym:"mango",name:"マンゴー",place:"インド"},{sym:"pista",name:"ピスタチオ",place:"イタリア"},{sym:"cacao",name:"カカオ",place:"カカオ農園"}],d={durationSec:30,legSec:10,itemSize:38,spawnStart:.75,spawnEnd:.42,fallStart:170,fallAccel:6,badRate:.22,stunSec:.7,basketBottom:12,basketH:46,perItem:10,comboEvery:5,perCombo:20};class Dt{constructor(t,i,s){this.spec=t,this.els=i,this.cb=s,this.W=0,this.H=0,this.bx=0,this.target=null,this.keyDir=0,this.items=[],this.caught=0,this.combo=0,this.combos=0,this.leg=-1,this.stunUntil=0,this.nextSpawn=0,this.running=!1,this.over=!1,this.startAt=0,this.lastFrame=0,this.raf=0,this.watchdog=0,this.lastShownSec=-1,this.ro=null,this.loop=o=>{if(!this.running)return;const r=Math.min(.05,(o-this.lastFrame)/1e3);if(this.lastFrame=o,!this.tickTime(o))return;const a=this.elapsed(o);if(o>=this.stunUntil){this.els.basket.classList.remove("stun");const h=this.spec.speed*r;if(this.keyDir!==0)this.bx+=this.keyDir*h;else if(this.target!=null){const f=this.target-this.bx;this.bx+=Math.max(-h,Math.min(h,f))}this.bx=this.clampX(this.bx),this.renderBasket()}if(this.nextSpawn-=r,this.nextSpawn<=0){const h=Math.min(1,a/d.durationSec);this.nextSpawn=d.spawnStart+(d.spawnEnd-d.spawnStart)*h,this.spawn(a)}const c=d.itemSize,l=this.basketTop(),u=this.spec.w/2;for(let h=this.items.length-1;h>=0;h--){const f=this.items[h];if(f.y+=f.vy*r,f.y+c>=l+6&&f.y<l+18&&Math.abs(f.x-this.bx)<u+c*.25){this.catchItem(f,o),f.el.remove(),this.items.splice(h,1);continue}if(f.y>this.H){f.el.remove(),this.items.splice(h,1),f.bad||(this.combo=0);continue}f.el.style.transform=`translate(${f.x-c/2}px, ${f.y}px)`}this.raf=requestAnimationFrame(this.loop)},i.layer.querySelectorAll(".item,.pop").forEach(o=>o.remove()),i.basket.style.width=`${t.w}px`,i.basket.style.height=`${d.basketH}px`,i.basket.classList.remove("stun"),this.measure(),this.bx=this.W/2,this.renderBasket(),typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(i.field))}measure(){this.W=this.els.field.clientWidth,this.H=this.els.field.clientHeight}resize(){const t=this.els.field.clientWidth,i=this.els.field.clientHeight;!t||!i||(this.W=t,this.H=i,this.bx=this.clampX(this.bx),this.renderBasket())}clampX(t){const i=this.spec.w/2+4;return Math.max(i,Math.min(this.W-i,t))}basketTop(){return this.H-d.basketBottom-d.basketH}renderBasket(){this.els.basket.style.transform=`translate(${this.bx-this.spec.w/2}px, ${this.basketTop()}px)`}pointTo(t){this.target=t,this.keyDir=0}setDir(t){this.keyDir=t,t!==0&&(this.target=null)}begin(){this.running||this.over||(this.measure(),this.running=!0,this.startAt=performance.now(),this.lastFrame=this.startAt,this.nextSpawn=.2,this.raf=requestAnimationFrame(this.loop),this.watchdog=window.setInterval(()=>this.tickTime(performance.now()),250))}destroy(){var t;this.running=!1,this.over=!0,cancelAnimationFrame(this.raf),clearInterval(this.watchdog),(t=this.ro)==null||t.disconnect()}elapsed(t){return(t-this.startAt)/1e3}tickTime(t){if(!this.running)return!1;const i=this.elapsed(t),s=d.durationSec-i,o=Math.max(0,Math.ceil(s));o!==this.lastShownSec&&(this.lastShownSec=o,this.cb.onTime(o));const r=Math.min(I.length-1,Math.floor(i/d.legSec));return r!==this.leg&&(this.leg=r,this.cb.onLeg(r),r>0&&this.pop("バトンタッチ！",this.W/2,this.H*.4,!0)),s<=0?(this.end(),!1):!0}end(){this.over||(this.destroy(),this.cb.onEnd({caught:this.caught,combos:this.combos}))}score(){return this.caught*d.perItem+this.combos*d.perCombo}spawn(t){const i=d.itemSize,s=Math.random()<d.badRate,o=s?"bug":I[Math.max(0,this.leg)].sym,r=document.createElement("div");r.className=s?"item bad":"item",r.style.width=`${i}px`,r.style.height=`${i}px`,r.innerHTML=S(o,"0 0 40 40");const a=i/2+4,c=a+Math.random()*Math.max(0,this.W-a*2),l=(d.fallStart+d.fallAccel*t)*(.85+Math.random()*.3),u={el:r,x:c,y:-i,vy:l,bad:s};r.style.transform=`translate(${c-i/2}px, ${-i}px)`,this.els.layer.appendChild(r),this.items.push(u)}catchItem(t,i){const s=this.basketTop()-10;t.bad?(this.combo=0,this.stunUntil=i+d.stunSec*1e3,this.els.basket.classList.add("stun"),this.pop("いたっ！",this.bx,s,!1,!0),v.fall()):(this.caught++,this.combo++,this.combo%d.comboEvery===0?(this.combos++,this.pop(`${this.combo} COMBO! +${d.perItem+d.perCombo}`,this.bx,s,!0),v.perfect()):(this.pop(`+${d.perItem}`,this.bx,s,!1),v.land())),this.cb.onScore(this.score(),this.caught,this.combo)}pop(t,i,s,o,r=!1){const a=document.createElement("div");a.className=`pop${o?"":" small"}${r?" bad":""}`,a.textContent=t,a.style.left=`${i}px`,a.style.top=`${s-24}px`,this.els.layer.appendChild(a),window.setTimeout(()=>a.remove(),900)}}function Zt(){return`
  <section class="screen" id="s-harvest">
    <div class="hud">
      <div class="box"><div class="lb">SCORE</div><div class="vl" id="vScore">0</div></div>
      <div class="box"><div class="lb">収穫</div><div class="vl" id="vCaught">0</div></div>
      <div class="box"><div class="lb">のこり</div><div class="vl" id="vTime">30</div></div>
    </div>
    <div class="legs" id="vLegs">${I.map((e,t)=>`<span class="leg" data-i="${t}">${S(e.sym,"0 0 40 40")}<span>${t+1}走 ${e.place}</span></span>`).join("")}</div>
    <div class="field" id="vField">
      <div class="layer" id="vLayer"></div>
      <div class="basket" id="vBasket">${S("basket","0 0 100 50")}</div>
      <div class="tip" id="vTip">ドラッグか ◀ ▶ でカゴを動かそう<br><small>虫に当たると少し動けなくなる</small></div>
      <div class="count" id="vCount" hidden>3</div>
    </div>
    <div class="pad">
      <button class="btn dark" id="vLeft" type="button" aria-label="左へ">◀</button>
      <button class="btn dark" id="vRight" type="button" aria-label="右へ">▶</button>
    </div>
    <p class="lives" id="vPlays"></p>
  </section>`}let b=null,Q=null;const M={left:!1,right:!1};function Y(){b==null||b.setDir((M.right?1:0)-(M.left?1:0))}function rt(e,t){const i=n(e),s=r=>{r.preventDefault(),M[t]=!0,Y(),n("vTip").style.display="none"},o=()=>{M[t]&&(M[t]=!1,Y())};i.addEventListener("pointerdown",s),["pointerup","pointercancel","pointerleave"].forEach(r=>i.addEventListener(r,o)),i.addEventListener("contextmenu",r=>r.preventDefault())}function Wt(){const e=n("vField"),t=s=>{if(s.pointerType!=="mouse"&&s.buttons===0&&s.type==="pointermove")return;const o=e.getBoundingClientRect();b==null||b.pointTo(s.clientX-o.left),n("vTip").style.display="none"};e.addEventListener("pointerdown",s=>{s.preventDefault(),t(s)}),e.addEventListener("pointermove",t),rt("vLeft","left"),rt("vRight","right");const i=(s,o)=>{if(_("s-harvest")){if(s.code==="ArrowLeft"||s.code==="KeyA")M.left=o;else if(s.code==="ArrowRight"||s.code==="KeyD")M.right=o;else return;s.preventDefault(),o&&(n("vTip").style.display="none"),Y()}};document.addEventListener("keydown",s=>i(s,!0)),document.addEventListener("keyup",s=>i(s,!1))}function G(e){document.querySelectorAll("#vLegs .leg").forEach(t=>{const i=Number(t.dataset.i);t.classList.toggle("on",i===e),t.classList.toggle("done",i<e)})}function jt(e,t){b==null||b.destroy(),Q==null||Q(),M.left=M.right=!1,E("s-harvest",`種目：${q.harvest.name}`),n("vScore").textContent="0",n("vCaught").textContent="0",n("vTime").textContent=String(d.durationSec),n("vTime").classList.remove("warn"),n("vPlays").textContent=F(),n("vTip").style.display="block",G(0);const i=new Dt(It[e],{field:n("vField"),layer:n("vLayer"),basket:n("vBasket")},{onTime(s){n("vTime").textContent=String(s),n("vTime").classList.toggle("warn",s<=10)},onScore(s,o){n("vScore").textContent=$(s),n("vCaught").textContent=String(o)},onLeg:G,onEnd(s){b===i&&(b=null),G(I.length),v.end(),t({event:"harvest",reason:"ゴール！タイムアップ",rows:[{label:`収穫した原料 <b>${s.caught}</b>個 × ${d.perItem}`,pts:s.caught*d.perItem},{label:`${d.comboEvery}連続コンボ <b>${s.combos}</b>回 × ${d.perCombo}`,pts:s.combos*d.perCombo}]})}});b=i,Q=J(n("vCount"),()=>i.begin())}const m={perPlay:5,secPerQuestion:10,perCorrect:40,speedPerSec:2,takeSpeedMul:1.5,kinoHints:1},Gt={choice:"3択",ox:"○×",flag:"国旗"},Ut={india:"インド",niger:"ニジェール",ireland:"アイルランド",italy:"イタリア",france:"フランス",mexico:"メキシコ"},Vt=[{kind:"choice",tag:"product",q:"「マンゴーの山」に使われているマンゴーは、どこの国のもの？",choices:["インド","タイ","メキシコ"],note:"マンゴーの山には、インドのマンゴーが使われている。"},{kind:"choice",tag:"product",q:"「ピスタチオの里」に使われているピスタチオは、どこの国のもの？",choices:["イタリア","アメリカ","トルコ"],note:"ピスタチオの里には、イタリアのピスタチオが使われている。"},{kind:"choice",tag:"product",q:"インドのマンゴーを使っているのは、どっち？",choices:["マンゴーの山","ピスタチオの里"],note:"インドのマンゴー → きのこ陣営の「マンゴーの山」。"},{kind:"choice",tag:"product",q:"イタリアのピスタチオを使っているのは、どっち？",choices:["ピスタチオの里","マンゴーの山"],note:"イタリアのピスタチオ → たけのこ陣営の「ピスタチオの里」。"},{kind:"ox",tag:"product",q:"「マンゴーの山」のマンゴーは、イタリアのものである。",choices:["x"],note:"イタリアはピスタチオ。マンゴーの山はインドのマンゴー。"},{kind:"ox",tag:"product",q:"「ピスタチオの里」のピスタチオは、イタリアのものである。",choices:["o"],note:"そのとおり。ピスタチオの里はイタリアのピスタチオ。"},{kind:"flag",tag:"flag",q:"「マンゴーの山」のマンゴーの国。その国旗はどれ？",choices:["india","niger","ireland"],note:"オレンジ・白・緑の横じまに、青い輪（チャクラ）がインドの国旗。"},{kind:"flag",tag:"flag",q:"「ピスタチオの里」のピスタチオの国。その国旗はどれ？",choices:["italy","ireland","mexico"],note:"緑・白・赤のたてじまがイタリアの国旗。"},{kind:"flag",tag:"flag",q:"インドの国旗はどれ？ 似ている国旗に注意！",choices:["india","niger","france"],note:"ニジェールの国旗は真ん中がオレンジの丸。インドは青い輪。"},{kind:"flag",tag:"flag",q:"イタリアの国旗はどれ？ 色の順番に注意！",choices:["italy","ireland","france"],note:"アイルランドは緑・白・オレンジ。イタリアは緑・白・赤。"},{kind:"ox",tag:"ox",q:"インドは、マンゴーの生産量が世界一の国である。",choices:["o"],note:"世界のマンゴーの4割ほどがインドで作られているといわれる。"},{kind:"ox",tag:"ox",q:"マンゴーとピスタチオは、どちらもウルシ科の植物である。",choices:["o"],note:"実は親せき。カシューナッツもウルシ科のなかま。"},{kind:"ox",tag:"ox",q:"ピスタチオは、熟すと殻が自然に割れる。",choices:["o"],note:"熟すと殻にすき間ができる。中の緑の実が見えたら食べごろ。"},{kind:"ox",tag:"ox",q:"マンゴーは、寒い地域でよく育つ果物である。",choices:["x"],note:"マンゴーは暑い地域の果物。インドのような熱帯・亜熱帯で育つ。"},{kind:"ox",tag:"ox",q:"マンゴーの種は小さくて、1つの実にたくさん入っている。",choices:["x"],note:"マンゴーの種は大きくて平たいものが1つだけ。"},{kind:"ox",tag:"ox",q:"ピスタチオは、木になる実である。",choices:["o"],note:"ピスタチオは木の実。落花生のように土の中にはできない。"},{kind:"choice",tag:"trivia",q:"イタリア・シチリア島で、ピスタチオの名産地として知られる町は？",choices:["ブロンテ","ヴェネツィア","フィレンツェ"],note:"ブロンテのピスタチオは「緑の黄金」とも呼ばれる。"},{kind:"choice",tag:"trivia",q:"インドで「果物の王様」と呼ばれ、国の果物にもなっているのは？",choices:["マンゴー","バナナ","パパイヤ"],note:"マンゴーはインドの国の果物。"},{kind:"choice",tag:"trivia",q:"ピスタチオの殻の中の実は、何色？",choices:["緑","白","赤"],note:"あざやかな緑色。お菓子の色にもなっている。"},{kind:"choice",tag:"trivia",q:"マンゴーの国・インドの首都は？",choices:["ニューデリー","ムンバイ","コルカタ"],note:"インドの首都はニューデリー。ムンバイは最大の都市。"},{kind:"choice",tag:"trivia",q:"ピスタチオの国・イタリアの首都は？",choices:["ローマ","ミラノ","ナポリ"],note:"イタリアの首都はローマ。"}];function Xt(){return`
  <section class="screen" id="s-quiz">
    <div class="hud">
      <div class="box"><div class="lb">SCORE</div><div class="vl" id="qScore">0</div></div>
      <div class="box"><div class="lb">問題</div><div class="vl" id="qNum">1/${m.perPlay}</div></div>
      <div class="box"><div class="lb">のこり</div><div class="vl" id="qTime">${m.secPerQuestion}</div></div>
    </div>
    <div class="qwrap">
      <div class="qbar"><i id="qBar"></i></div>
      <div class="qcard"><div class="qno" id="qNo">Q1</div><div class="qtext" id="qText"></div></div>
      <div class="choices" id="qChoices"></div>
      <div class="qfb" id="qFb"></div>
      <div class="count" id="qCount" hidden>3</div>
    </div>
    <button class="btn line" id="qHint" type="button"></button>
    <p class="lives" id="qPlays"></p>
  </section>`}let y=null,z=null;function U(e){const t=e.slice();for(let i=t.length-1;i>0;i--){const s=Math.floor(Math.random()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return t}function Kt(){const e=U(Vt),t=[];for(const i of["product","flag","ox"]){const s=e.find(o=>o.tag===i&&!t.includes(o));s&&t.push(s)}for(const i of e){if(t.length>=m.perPlay)break;t.includes(i)||t.filter(s=>s.kind===i.kind).length>=2||t.push(i)}for(const i of e)t.length<m.perPlay&&!t.includes(i)&&t.push(i);return U(t).map(i=>{if(i.kind==="ox")return{q:i,choices:["o","x"],answer:i.choices[0]==="o"?0:1};const s=U(i.choices.slice());return{q:i,choices:s,answer:s.indexOf(i.choices[0])}})}function Yt(e,t,i){const s=`<span class="ck">${i+1}</span>`;return e.q.kind==="ox"?`<button class="choice" data-i="${i}" data-v="${t}" type="button" aria-label="${t==="o"?"まる":"ばつ"}">${t==="o"?"○":"×"}<small>${t==="o"?"まる":"ばつ"}</small></button>`:e.q.kind==="flag"?`<button class="choice" data-i="${i}" type="button" aria-label="国旗 ${i+1}">${s}<svg viewBox="0 0 60 40" aria-hidden="true"><use href="#f-${t}"/></svg><span class="fname"></span></button>`:`<button class="choice" data-i="${i}" type="button">${s}${t}</button>`}function _t(e){return e.correct*m.perCorrect+e.speed}function vt(e){clearInterval(e.timer),clearTimeout(e.next)}function gt(e){const t=e.list[e.i];return t?Array.from(n("qChoices").querySelectorAll(".choice")).filter(i=>Number(i.dataset.i)!==t.answer&&!i.disabled).length:0}function D(e){const t=n("qHint");if(t.classList.toggle("info",e.team!=="kino"),e.team==="kino"){const i=!e.locked&&gt(e)>=2;t.style.display="",t.disabled=e.hints<=0||!i,t.textContent=e.hints<=0?"ヒントは使用済み":!e.locked&&!i?`この問題はヒントなし（のこり${e.hints}回）`:`ヒント：まちがいを1つ消す（のこり${e.hints}回）`}else t.style.display="",t.disabled=!0,t.textContent=`たけのこ陣営：速答ボーナス ×${m.takeSpeedMul}`}function bt(e){const t=e.list[e.i];e.locked=!1,n("qNum").textContent=`${e.i+1}/${e.list.length}`,n("qNo").innerHTML=`Q${e.i+1}<span class="qkind">${Gt[t.q.kind]}</span>`,n("qText").textContent=t.q.q,n("qFb").textContent="",n("qFb").className="qfb",n("qChoices").className=`choices ${t.q.kind==="ox"?"ox":t.q.kind==="flag"?"flags":""}`,n("qChoices").innerHTML=t.choices.map((i,s)=>Yt(t,i,s)).join(""),n("qChoices").querySelectorAll(".choice").forEach(i=>i.addEventListener("click",()=>tt(Number(i.dataset.i)))),D(e),e.startAt=performance.now(),at(),e.timer=window.setInterval(at,100)}function yt(e){return Math.max(0,m.secPerQuestion-(performance.now()-e.startAt)/1e3)}function at(){const e=y;if(!e||e.locked)return;const t=yt(e);n("qTime").textContent=String(Math.ceil(t)),n("qTime").classList.toggle("warn",t<=3),n("qBar").style.width=`${t/m.secPerQuestion*100}%`,n("qBar").classList.toggle("warn",t<=3),t<=0&&tt(-1)}function tt(e){const t=y;if(!t||t.locked)return;t.locked=!0,clearInterval(t.timer);const i=t.list[t.i],s=yt(t),o=e===i.answer;let r=0;if(o){const c=t.team==="take"?m.takeSpeedMul:1,l=Math.round(s*m.speedPerSec*c);t.correct++,t.speed+=l,r=m.perCorrect+l,v.perfect()}else v.fall();n("qChoices").querySelectorAll(".choice").forEach(c=>{const l=Number(c.dataset.i);c.disabled=!0,l===i.answer?c.classList.add("right"):l===e&&c.classList.add("wrong");const u=c.querySelector(".fname");u&&(u.textContent=Ut[i.choices[l]]??"")});const a=n("qFb");a.className=`qfb ${o?"ok":"ng"}`,a.innerHTML=`<b>${o?`せいかい！ +${r}`:e<0?"時間切れ…":"ざんねん…"}</b><span>${i.q.note}</span>`,n("qScore").textContent=$(_t(t)),D(t),t.next=window.setTimeout(()=>{t.i++,t.i<t.list.length?bt(t):Jt(t)},2e3)}function Jt(e){vt(e),y===e&&(y=null),v.end();const t=e.list.length;e.finish({event:"quiz",reason:e.correct===t?"全問正解！":`${t}問中 ${e.correct}問 正解！`,rows:[{label:`正解 <b>${e.correct}</b>問 × ${m.perCorrect}`,pts:e.correct*m.perCorrect},{label:`スピードボーナス${e.team==="take"?`（×${m.takeSpeedMul}）`:""}`,pts:e.speed}]})}function te(){const e=y;if(!e||e.locked||e.team!=="kino"||e.hints<=0||gt(e)<2)return;const t=e.list[e.i],i=Array.from(n("qChoices").querySelectorAll(".choice")).filter(o=>Number(o.dataset.i)!==t.answer&&!o.disabled);if(!i.length)return;const s=i[Math.floor(Math.random()*i.length)];s.disabled=!0,s.classList.add("gone"),e.hints--,D(e)}function ee(){n("qHint").addEventListener("click",te),document.addEventListener("keydown",e=>{if(!_("s-quiz")||!y||y.locked)return;const t=["Digit1","Digit2","Digit3","Numpad1","Numpad2","Numpad3"].indexOf(e.code);if(t<0)return;const i=t%3,s=n("qChoices").querySelector(`.choice[data-i="${i}"]`);s&&!s.disabled&&tt(i)})}function ie(e,t){y&&vt(y),z==null||z(),E("s-quiz",`種目：${q.quiz.name}`);const i={team:e,list:Kt(),i:0,correct:0,speed:0,hints:e==="kino"?m.kinoHints:0,startAt:0,locked:!0,timer:0,next:0,finish:t};y=i,n("qScore").textContent="0",n("qNum").textContent=`1/${i.list.length}`,n("qTime").textContent=String(m.secPerQuestion),n("qTime").classList.remove("warn"),n("qBar").style.width="100%",n("qNo").textContent="Q1",n("qChoices").className="choices",n("qText").textContent="",n("qChoices").innerHTML="",n("qFb").textContent="",n("qPlays").textContent=F(),D(i),z=J(n("qCount"),()=>{y===i&&bt(i)})}function se(){return`
  <section class="screen" id="s-result">
    <div class="res-top">
      <span id="rTeam"></span>
      <div class="res-ev" id="rEvent"></div>
      <div class="res-head">
        <svg class="res-medal" id="rMedal" viewBox="0 0 64 80" aria-hidden="true"><use href="#medal"/></svg>
        <div>
          <div class="res-rank" id="rRank"></div>
          <div class="reason" id="rReason">タイムアップ！</div>
          <div class="big">+<span id="rPts">0</span><small>pt</small></div>
        </div>
      </div>
      <div class="sub">陣営に勝ち点を加算しました</div>
    </div>
    <div class="breakdown" id="rRows"></div>
    ${ht("r","陣営の勝ち点（あなたの分を加算後）")}
    <div class="actions">
      <button class="btn dark" id="again" type="button">もう一度プレイ</button>
      <div class="row2">
        <button class="btn line" id="other" type="button">ほかの種目</button>
        <button class="btn line" id="share" type="button">結果をシェア</button>
      </div>
      <button class="btn line" id="qr" type="button">パッケージのQRで追加プレイ</button>
    </div>
    <p class="note">試作版：勝ち点・陣営の数値はデモ用の仮の値です</p>
  </section>`}let x=null,V=0;function ne(e,t){n("again").addEventListener("click",()=>{x&&p.remaining()>0&&e(x.team,x.event)}),n("other").addEventListener("click",t),n("qr").addEventListener("click",()=>{p.useQr()&&(xt(),P("追加プレイが1回ふえました！"))}),n("share").addEventListener("click",()=>void re())}function xt(){const e=n("again"),t=n("qr");t.hidden=!0;{e.disabled=!1,e.textContent="もう一度プレイ";return}}function oe(e,t){const i=Pt(t);p.addTeamPoints(e,i),x={team:e,event:t.event,total:i},ft(n("rTeam"),e);const s=pt(t.event,i),o=n("rMedal");o.setAttribute("class",`res-medal m-${s.id}`),o.style.animation="none",o.getBoundingClientRect(),o.style.animation="",n("rRank").textContent=s.label,n("rEvent").textContent=`種目：${q[t.event].name}`,n("rReason").textContent=t.reason,n("rRows").innerHTML=[`<div><span>参加点</span><span>+${T.participation}</span></div>`,...t.rows.map(h=>`<div><span>${h.label}</span><span>+${$(h.pts)}</span></div>`),`<div><span>合計</span><span>+${$(i)}</span></div>`].join(""),n("rPts").textContent="0";const r=p.teamPoints(),a={...r,[e]:r[e]-i};K("r",a),E("s-result","結果"),requestAnimationFrame(()=>requestAnimationFrame(()=>K("r",r))),cancelAnimationFrame(V);const c=performance.now(),l=900,u=h=>{const f=Math.min(1,(h-c)/l),k=1-Math.pow(1-f,3);n("rPts").textContent=$(Math.round(i*k)),f<1&&(V=requestAnimationFrame(u))};V=requestAnimationFrame(u),xt()}async function re(){if(!x)return;const e=x.team==="kino"?"きのこ":"たけのこ",t=pt(x.event,x.total),i=`きのたけカップ「${q[x.event].name}」で${t.label}！${e}陣営に +${$(x.total)} pt 貢献 #きのたけカップ`,s=location.href.split("#")[0];if(typeof navigator.share=="function")try{await navigator.share({title:"きのたけカップ",text:i,url:s});return}catch(o){if((o==null?void 0:o.name)==="AbortError")return}try{await navigator.clipboard.writeText(`${i} ${s}`),P("シェア文をコピーしました")}catch{P(i)}}$t();n("app").innerHTML=`
  <div class="bar"><span id="barTitle">きのたけカップ 地区大会</span><button class="snd" id="snd" type="button" aria-label="効果音"></button></div>
  ${Ht()}
  ${Ft()}
  ${Qt()}
  ${Zt()}
  ${Xt()}
  ${se()}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
`;function kt(){const e=p.soundOn(),t=n("snd");t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${e?"i-snd":"i-mute"}"/></svg>`,t.setAttribute("aria-pressed",String(e)),t.title=e?"効果音：オン":"効果音：オフ"}n("snd").addEventListener("click",()=>{p.setSound(!p.soundOn()),kt()});kt();const ae={stack:Ot,harvest:jt,quiz:ie};function wt(e,t){if(!p.consumePlay()){P("今日のプレイは終わり（また明日！）");return}ae[t](e,i=>oe(e,i))}At(()=>mt());Nt(wt,ut);zt();Wt();ee();ne(wt,mt);let lt=0;document.addEventListener("touchend",e=>{const t=Date.now();t-lt<=350&&e.preventDefault(),lt=t},{passive:!1});document.addEventListener("gesturestart",e=>e.preventDefault());document.addEventListener("dblclick",e=>e.preventDefault());ut();
