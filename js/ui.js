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
function scene(){let em='';for(let i=0;i<16;i++)em+=`<circle class="em" cx="${(i*67)%350+5}" cy="${380+(i*29)%60}" r="${1+i%3*.7}" style="animation-delay:-${i*.37}s"/>`;
 const house=(x,y,roof)=>`<path fill="#2a2038" d="M${x} ${y}h100v70H${x}z"/><path fill="${roof}" d="M${x-10} ${y}l60-42 60 42z"/><path fill="#ffcf6a" d="M${x+12} ${y+18}h18v18h-18zM${x+70} ${y+18}h18v18h-18z"/>`;
 return `<svg viewBox="0 0 360 440" role="img" aria-label="Village at dusk"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#151d48"/><stop offset=".6" stop-color="#6b4a86"/><stop offset="1" stop-color="#e58a5c"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffb347"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#sky)" d="M0 0h360v440H0z"/><circle cx="290" cy="55" r="24" fill="#fff0c4"/><path fill="#39406e" d="M0 210L70 90l55 85 60-105 80 120 45-60 50 75v70H0z"/><path fill="#252b50" d="M0 230q90-55 180-10t180-20v240H0z"/><path fill="#20352c" d="M0 295q100-30 190 0t170-10v155H0z"/>
<path fill="#8d86a6" d="M205 175q55-40 120 0v55H205z"/><path fill="#252b50" d="M218 230v-22q9-18 18 0v22zm28 0v-27q19-30 38 0v27zm48 0v-22q9-18 18 0v22z"/>
${house(35,255,'#7a2f35')}${house(230,315,'#2f5f7a')}<circle cx="85" cy="310" r="55" fill="url(#glow)"/><path fill="#ff9c33" d="M70 325v-18q15-24 30 0v18z"/><path fill="#1a1424" d="M112 225h18v-45h-18z"/>
<path fill="#c9a46a" d="M150 440q10-70 30-110t-5-70h15q35 50 10 90t0 90z" opacity=".5"/><path fill="#6a4324" d="M65 385h50v30H65z"/><path fill="#e9b949" d="M65 385q25-28 50 0zM86 388h8v14h-8z"/>${em}</svg>`}
const spot=(a,x,y,t,dot)=>`<button class="spot ${dot?'dot':''}" data-a="${a}" style="left:${x}%;top:${y}%">${t}</button>`;
V.home=function(){return `<div class="scene"><div class="quests">${quests().map(q=>`<button data-a="quest:${q.id}" class="${q.ok?'ok':''}" ${q.ok?'':'disabled'}><span>${q.t}</span><b>${q.ok?'Claim':''}</b></button>`).join('')}</div>${scene()}`
 +spot('win:arena',73,35,'Arena',CONFIG.arenaTries>S.q.arena)+spot('win:forge',24,80,'Workshop',S.ore>=CONFIG.craftOre&&S.gold>=craftCost())+spot('win:shop',78,88,'Shop',S.daily!==today())+spot('win:patrol',25,99,'Patrol',hours()>=1)+'</div>'};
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
