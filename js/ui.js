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
 /* Elden Earth GPS map village: top-down dark map, street network,
    square plot clusters, mushrooms, crystals, spinning disc, blobs. */
 const plots=(x,y,cols,rows,cell,col,alpha)=>{
  let g=`<g opacity="${alpha||1}">`;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)
   g+=`<rect x="${x+c*cell}" y="${y+r*cell}" width="${cell-2}" height="${cell-2}" fill="${col}"/>`;
  return g+'</g>'};
 const mush=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k||1})">
  <path d="M-3 0 q1 -8 3 -9 q2 1 3 9z" fill="#f3e6d4"/>
  <path d="M-10 -8 q10 -13 20 0 q-10 4 -20 0z" fill="#d92b3a"/>
  <circle cx="-4" cy="-12" r="1.8" fill="#fff"/><circle cx="3" cy="-14" r="1.4" fill="#fff"/>
  <circle cx="6" cy="-10" r="1.1" fill="#fff"/></g>`;
 const crystal=(x,y,h,col)=>`<polygon points="${x},${y-h} ${x+7},${y} ${x-7},${y}" fill="${col}"/>
  <polygon points="${x},${y-h} ${x+7},${y} ${x},${y}" fill="#fff" opacity=".28"/>`;
 const blob=(x,y,col,dur,dx)=>`<g><animateTransform attributeName="transform" type="translate"
  values="0 0;${dx} ${dx/2};0 0" dur="${dur}s" repeatCount="indefinite"/>
  <ellipse cx="${x}" cy="${y+16}" rx="17" ry="5" fill="#000" opacity=".45"/>
  <circle cx="${x}" cy="${y}" r="15" fill="${col}"/>
  <circle cx="${x+13}" cy="${y+9}" r="10" fill="${col}"/>
  <circle cx="${x-6}" cy="${y-6}" r="5" fill="#fff" opacity=".55"/></g>`;
 const dude=(x,y,cloak,dur,dx)=>`<g><animateTransform attributeName="transform" type="translate"
  values="0 0;${dx} ${dx/3};0 0" dur="${dur}s" repeatCount="indefinite"/>
  <ellipse cx="${x}" cy="${y+20}" rx="11" ry="3.5" fill="#000" opacity=".5"/>
  <path fill="${cloak}" d="M${x} ${y} q8 6 9 18 q0 4 2 7 q-11 -2 -22 0 q2 -3 2 -7 q1 -12 9 -18z"/>
  <ellipse cx="${x}" cy="${y+10}" rx="4.5" ry="5.5" fill="#07040a"/>
  <circle cx="${x+1.8}" cy="${y+9.5}" r="1" fill="#ffe9b0"/></g>`;
 /* building footprints, like MapLibre blocks */
 let blocks='';
 const B=[[18,26,74,26],[104,20,96,30],[216,30,64,24],[292,18,58,34],[30,66,52,40],
  [96,62,120,22],[232,68,84,30],[326,64,30,52],[16,150,44,64],[300,150,48,58],
  [24,330,66,30],[268,352,76,28],[120,392,90,26],[238,404,64,24],[14,392,58,34]];
 for(const[x,y,w,h]of B)blocks+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#04070d"/>`;
 let em='';for(let i=0;i<14;i++)em+=`<circle class="em" cx="${(i*67)%350+5}" cy="${400+(i*29)%36}" r="${1+i%3*.6}" style="animation-delay:-${i*.37}s"/>`;
 return `<svg viewBox="0 0 360 440" role="img" aria-label="Elden GPS map village">
 <path fill="#0d1526" d="M0 0h360v440H0z"/>
 <g stroke="#22304d" stroke-width="7" fill="none">
  <path d="M-10 118 H370"/><path d="M-10 318 H370"/><path d="M70 -10 V450"/>
  <path d="M196 -10 V450"/><path d="M312 -10 V450"/>
  <path d="M-10 224 Q180 204 370 238"/></g>
 <g stroke="#2e4066" stroke-width="2" fill="none">
  <path d="M-10 58 H370"/><path d="M132 -10 V450"/><path d="M254 -10 V450"/>
  <path d="M-10 372 H370"/></g>
 ${blocks}
 <ellipse cx="180" cy="262" rx="196" ry="150" fill="none" stroke="#2dd4bf"
  stroke-width="2" stroke-dasharray="7 8" opacity=".65"/>
 ${plots(18,236,5,5,19,'#22d3ee')}
 ${plots(18,331,5,3,19,'#f5b301')}
 ${plots(113,331,4,3,19,'#a855f7')}
 ${plots(84,196,4,2,19,'#ef4444',.85)}
 ${plots(238,238,5,4,17,'#155e75',.8)}
 ${plots(238,306,5,2,17,'#7e22ce',.75)}
 ${mush(52,352,1.25)}${mush(84,368,1)}${mush(122,356,.9)}${mush(66,382,.8)}
 ${mush(268,292,.85)}${mush(292,300,.7)}
 ${crystal(158,196,34,'#dc2626')}${crystal(176,198,44,'#ef4444')}
 ${crystal(194,196,30,'#b91c1c')}${crystal(143,200,22,'#991b1b')}
 <g><animateTransform attributeName="transform" type="rotate" from="0 214 262" to="360 214 262" dur="7s" repeatCount="indefinite"/>
  <polygon points="214,232 240,262 214,292 188,262" fill="#f59e0b" opacity=".9"/>
  <polygon points="214,244 228,262 214,280 200,262" fill="#fbbf24"/>
  <circle cx="214" cy="262" r="6" fill="#fff7d6"/></g>
 ${blob(150,286,'#f5eeda',8,22)}
 ${blob(282,262,'#f9a8c9',9,-18)}
 ${dude(96,292,'#c0392b',7,26)}
 ${dude(248,356,'#6d28d9',9,-24)}
 ${dude(168,382,'#0e7490',8,18)}
 <g font-family="Georgia,serif" font-size="8" letter-spacing="2" fill="#f5c86e">
  <text x="26" y="232">LEGENDARY ESTATE</text>
  <text x="238" y="234">LEGENDARY ESTATE</text></g>
 ${em}</svg>`}
const spot=(a,x,y,t,dot)=>`<button class="spot ${dot?'dot':''}" data-a="${a}" style="left:${x}%;top:${y}%">${t}</button>`;
V.home=function(){return `<div class="scene"><div class="quests">${quests().map(q=>`<button data-a="quest:${q.id}" class="${q.ok?'ok':''}" ${q.ok?'':'disabled'}><span>${q.t}</span><b>${q.ok?'Claim':''}</b></button>`).join('')}</div>${scene()}`
 +spot('win:arena',60,60,'Arena',CONFIG.arenaTries>S.q.arena)+spot('win:forge',18,66,'Workshop',S.ore>=CONFIG.craftOre&&S.gold>=craftCost())+spot('win:shop',82,66,'Shop',S.daily!==today())+spot('win:patrol',30,88,'Patrol',hours()>=1)+'</div>'};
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
