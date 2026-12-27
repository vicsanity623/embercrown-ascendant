'use strict';
/* Pass 1: visual layer only. Game rules and save format live in game.js. */
const art=(d,fill='none')=>`<svg viewBox="0 0 34 34" aria-hidden="true" style="fill:${fill}"><path d="${d}"/></svg>`;
const KNIGHT=`<svg viewBox="0 0 50 50" style="stroke:none"><path fill="#c0392b" d="M25 4 Q40 12 42 32 Q43 42 46 46 Q25 41 4 46 Q7 42 8 32 Q10 12 25 4Z"/><ellipse cx="25" cy="24" rx="9" ry="11" fill="#07040a"/><circle cx="28.5" cy="23" r="1.8" fill="#ffe9b0"/><path d="M10 43 Q25 38 40 43" stroke="#f0b94a" stroke-width="2" fill="none"/></svg>`;
const CUR={stam:art('M19 2L7 20h9l-2 12 13-19h-9z','#6fe0ff'),gold:art('M17 3l9 11-9 17L8 14zM8 14h18','#a78bfa'),ore:art('M8 28L4 17l9-11 12 3 5 13-7 8z','#9fb0c8'),ember:art('M9 6h16l5 8-13 15L4 14zM4 14h26M17 29L12 14l5-8 5 8z','#5ee0ff')};
const NAV={home:'M4 16L17 5l13 11M8 14v15h18V14M14 29v-9h6v9',map:'M4 8l8-3 10 4 8-3v20l-8 3-10-4-8 3zM12 5v20M22 9v20',forge:'M5 12h20q-1 7-8 8v4h5v5H10v-5h4v-4Q6 18 5 12zM22 4l8 6',arena:'M6 5l18 18M28 5L10 23M7 22l5 5M27 22l-5 5',hero:ICON.armor};
RAR.splice(3,2,'Epic','Legendary');COL.splice(3,2,'#b455e8','#ff4438');
let lastXp=0;
header=function(){const e=$('top');if(!e)return;const p=Math.min(100,S.xp/need()*100);
 e.innerHTML=`<div class="hb"><div class="face" style="flex:none">${KNIGHT}<span class="lv">${S.lv}</span></div><div><div class="row"><b>Power ${fmt(power())}</b><button data-a="mute">${S.mute?'Sound off':'Sound on'}</button></div><div class="bar" title="EXP"><i style="width:${lastXp}%"></i></div></div></div><div class="pills">`+[['stam',S.stam+'/'+CONFIG.stamina],['gold',fmt(S.gold)],['ore',fmt(S.ore)],['ember',fmt(S.ember)]].map(([k,v])=>`<span class="pill" title="${k}">${CUR[k]}${v}</span>`).join('')+'</div>';
 const i=e.querySelector('.bar i');if(i&&lastXp!==p){void i.offsetWidth;i.style.width=p+'%'}lastXp=p};
function scene(){
 /* Elden Earth village: isometric rarity tile grid, dark streets,
    lit buildings, micro cloaked dudes wandering the plots. */
 const TILE=['#123a4a','#0e2f3f','#173a2e','#2a2150','#123a4a','#0e2f3f',
  '#0e7490','#b45309','#6d28d9','#166534','#123a4a','#0e2f3f','#991b1b','#173a2e'];
 let tiles='';
 for(let r=0;r<9;r++)for(let c=0;c<7;c++){
  const x=20+c*52+(r%2?26:0)-26,y=252+r*23;
  const col=TILE[(r*7+c*3)%TILE.length];
  tiles+=`<polygon points="${x},${y} ${x+26},${y+13} ${x},${y+26} ${x-26},${y+13}" fill="${col}" stroke="#0b1220" stroke-width="2"/>`}
 const dude=(x,y,cloak,dur,dx)=>`<g><animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dx/3};0 0" dur="${dur}s" repeatCount="indefinite"/>
  <path fill="${cloak}" d="M${x} ${y} q7 5 8 16 q0 4 2 6 q-10 -2 -20 0 q2 -2 2 -6 q1 -11 8 -16z"/>
  <ellipse cx="${x}" cy="${y+9}" rx="4" ry="5" fill="#07040a"/>
  <circle cx="${x+1.6}" cy="${y+8.5}" r=".9" fill="#ffe9b0"/></g>`;
 const bldg=(x,y,w,h,roof,wall)=>`<g>
  <polygon points="${x},${y} ${x+w/2},${y-16} ${x+w},${y} ${x+w/2},${y+14}" fill="${roof}"/>
  <polygon points="${x},${y} ${x+w/2},${y+14} ${x+w/2},${y+14+h} ${x},${y+h}" fill="${wall}"/>
  <polygon points="${x+w},${y} ${x+w/2},${y+14} ${x+w/2},${y+14+h} ${x+w},${y+h}" fill="${wall}" opacity=".72"/>
  <rect x="${x+w*.18}" y="${y+h*.34}" width="9" height="11" fill="#ffcf6a"/>
  <rect x="${x+w*.66}" y="${y+h*.34}" width="9" height="11" fill="#ffcf6a"/>
  <path d="M${x+w/2-7} ${y+14+h} v-16 q7 -8 14 0 v16z" fill="#ffb347"/></g>`;
 let em='';for(let i=0;i<16;i++)em+=`<circle class="em" cx="${(i*67)%350+5}" cy="${380+(i*29)%60}" r="${1+i%3*.7}" style="animation-delay:-${i*.37}s"/>`;
 return `<svg viewBox="0 0 360 440" role="img" aria-label="Elden village tile map"><defs>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0d1526"/><stop offset=".55" stop-color="#1c2447"/><stop offset="1" stop-color="#2a2150"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#ffb347"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient></defs>
 <path fill="url(#sky)" d="M0 0h360v440H0z"/>
 <circle cx="302" cy="52" r="24" fill="#fff0c4"/>
 <path fill="#1a2440" d="M0 190L70 84l55 84 60-104 80 118 45-58 50 72v54H0z"/>
 <path fill="#141e33" d="M0 226q90-52 180-10t180-18v42H0z"/>
 ${tiles}
 <path d="M168 440 Q176 360 186 300 Q196 244 210 206" stroke="#0a0f1c" stroke-width="26" fill="none"/>
 <path d="M168 440 Q176 360 186 300 Q196 244 210 206" stroke="#f0b94a" stroke-width="2" stroke-dasharray="10 12" fill="none" opacity=".8"/>
 <path d="M0 330 Q120 306 360 338" stroke="#0a0f1c" stroke-width="18" fill="none"/>
 <path d="M0 330 Q120 306 360 338" stroke="#f0b94a" stroke-width="2" stroke-dasharray="9 11" fill="none" opacity=".6"/>
 ${bldg(28,238,96,64,'#991b1b','#2a1a2e')}
 ${bldg(238,262,92,56,'#0e7490','#1c2440')}
 <g opacity=".92"><polygon points="238,168 292,140 346,168 292,192" fill="#3a3f63"/>
 <polygon points="238,168 292,192 292,232 238,208" fill="#252b50"/>
 <polygon points="346,168 292,192 292,232 346,208" fill="#1c2140"/>
 <path d="M258 232v-26q10-18 20 0v26zM306 232v-26q10-18 20 0v26z" fill="#0d1526"/></g>
 ${bldg(52,344,58,34,'#b45309','#33241a')}
 <circle cx="76" cy="300" r="52" fill="url(#glow)" opacity=".55"/>
 ${dude(150,356,'#c0392b',7,26)}${dude(228,388,'#6d28d9',9,-30)}
 ${dude(112,404,'#0e7490',8,20)}${dude(292,352,'#166534',10,-22)}
 ${dude(196,318,'#b45309',6,16)}
 <g fill="#14532d"><path d="M22 392l10-26 10 26zM318 404l10-26 10 26zM330 300l8-20 8 20z"/></g>
 ${em}</svg>`}
const spot=(a,x,y,t,dot)=>`<button class="spot ${dot?'dot':''}" data-a="${a}" style="left:${x}%;top:${y}%">${t}</button>`;
V.home=function(){return `<div class="scene"><div class="quests">${quests().map(q=>`<button data-a="quest:${q.id}" class="${q.ok?'ok':''}" ${q.ok?'':'disabled'}><span>${q.t}</span><b>${q.ok?'Claim':''}</b></button>`).join('')}</div>${scene()}`
 +spot('win:arena',80,40,'Arena',CONFIG.arenaTries>S.q.arena)+spot('win:forge',21,72,'Workshop',S.ore>=CONFIG.craftOre&&S.gold>=craftCost())+spot('win:shop',79,76,'Shop',S.daily!==today())+spot('win:patrol',22,93,'Patrol',hours()>=1)+'</div>'};
let open='';
function panel(){const h=hours();return open==='shop'?`<h3>Daily package, tier LV${tier()}</h3><p>${desc(dailyR())}</p>${S.daily!==today()?btn('daily','CLAIM FREE',true,'go'):'<p>Claimed. A new package arrives at midnight.</p>'}`
 :`<h3>Patrol rewards</h3><p>The higher your level, the higher your rewards.</p><div class="bar"><i style="width:${h/CONFIG.patrolHours*100}%"></i></div><p>${h.toFixed(2)} of ${CONFIG.patrolHours}h: ${desc(patrolR())}, ${Math.min(36,Math.floor(h*3))} AP Potions</p>${btn('patrol','CLAIM',h>=CONFIG.patrolHours,'go')+(h<CONFIG.patrolHours?`<p><b>Ready in <span id="patrolcd">${(()=>{const ms=(CONFIG.patrolHours-h)*3600000,s2=Math.ceil(ms/1000);return Math.floor(s2/3600)+'h '+String(Math.floor(s2%3600/60)).padStart(2,'0')+'m '+String(s2%60).padStart(2,'0')+'s'})()}</span></b></p><p><small>Patrol must fill completely (${CONFIG.patrolHours}h) before claiming.</small></p>`:'<p><b>Patrol full - ready to claim</b></p>')}`}
A.win=k=>{if(k==='arena'||k==='forge'){tab=k;return}open=k;modal(panel()+' '+btn('close','Close'))};
for(const k of['daily','patrol']){const f=A[k];A[k]=x=>{f(x);modal(panel()+' '+btn('close','Close'))}}
const baseRender=render;
render=function(){baseRender();const n=$('nav');if(!n)return;n.querySelectorAll('button').forEach(b=>{const k=b.dataset.a.split(':')[1];if(!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',art(NAV[k]))});
 const h=n.querySelector('[data-a="tab:home"]');if(h)h.classList.toggle('dot',S.daily!==today()||hours()>=1||quests().some(q=>q.ok))};
render();

setInterval(()=>{const e=document.getElementById('patrolcd');if(!e)return;
 const ms=(CONFIG.patrolHours-hours())*3600000,s2=Math.max(0,Math.ceil(ms/1000));
 e.textContent=Math.floor(s2/3600)+'h '+String(Math.floor(s2%3600/60)).padStart(2,'0')+'m '+String(s2%60).padStart(2,'0')+'s'},1000);
