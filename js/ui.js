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
/* Times Square village: real MapLibre 3D street view, locked zoom,
   rotate +-45 degrees only, menus live on the billboards. */
let tsMap=null,tsHolder=null;
function initTS(){
 const host=document.getElementById('tsmap');if(!host)return;
 if(tsHolder){host.appendChild(tsHolder);if(tsMap)setTimeout(()=>tsMap.resize(),30);return}
 tsHolder=document.createElement('div');tsHolder.id='tsinner';host.appendChild(tsHolder);
 if(!window.maplibregl){tsHolder.innerHTML='<p style="padding:20px">Times Square map loading…</p>';return}
 const TS=[-73.9855,40.7580];
 /* camera flies in from the sky, then locks: no rotate, no move */
 tsMap=new maplibregl.Map({container:tsHolder,interactive:false,
  style:'https://tiles.openfreemap.org/styles/dark',
  center:[-77.062,38.906],zoom:12.4,
  pitch:40,bearing:72,attributionControl:{compact:true},
  maxBounds:[[-77.072,38.860],[-76.998,38.919]]});
 tsMap.on('load',()=>{
  for(const l of tsMap.getStyle().layers){
   if(l.type==='symbol')tsMap.setLayoutProperty(l.id,'visibility','none');
   try{
    if(l.type==='background')tsMap.setPaintProperty(l.id,'background-color','#101a2e');
    else if(l.id.includes('water'))tsMap.setPaintProperty(l.id,'fill-color','#123a5c');
    else if(l.id.includes('building'))tsMap.setPaintProperty(l.id,'fill-color','#2a3560');
    else if(l.type==='fill')tsMap.setPaintProperty(l.id,'fill-color','#16223a');
    else if(l.type==='line')tsMap.setPaintProperty(l.id,'line-color','#33477a');
   }catch(e){}}
  const layers=tsMap.getStyle().layers;
  const label=layers.find(l=>l.type==='symbol');
  tsMap.addLayer({id:'ts-3d-buildings',type:'fill-extrusion',
   source:'openmaptiles','source-layer':'building',
   filter:['!=',['get','hide_3d'],true],
   paint:{'fill-extrusion-color':['interpolate',['linear'],['get','render_height'],
     0,'#3d4f7d',25,'#54679c',80,'#7c5cff',330,'#c4b5fd'],
    'fill-extrusion-height':['*',['get','render_height'],1.0],
    'fill-extrusion-base':['get','render_min_height'],
    'fill-extrusion-opacity':1,'fill-extrusion-vertical-gradient':true}},label&&label.id);
  if(tsMap.setFog)tsMap.setFog({color:'#0d1526','high-color':'#1c2447','horizon-blend':.08});
  tsMap.resize();
  tsMap.flyTo({center:[-77.0388,38.8895],zoom:16.15,pitch:74,bearing:90,
   duration:9000,curve:1.25,essential:true})})}
function scene(){return '<div id="tsmap"></div>'}
const spot=(a,x,y,t,dot)=>`<button class="spot ${dot?'dot':''}" data-a="${a}" style="left:${x}%;top:${y}%">${t}</button>`;
V.home=function(){return `<div class="scene"><div class="quests">${quests().map(q=>`<button data-a="quest:${q.id}" class="${q.ok?'ok':''}" ${q.ok?'':'disabled'}><span>${q.t}</span><b>${q.ok?'Claim':''}</b></button>`).join('')}</div>${scene()}`
 +spot('win:arena',81,40,'Arena',CONFIG.arenaTries>S.q.arena)+spot('win:forge',19,56,'Workshop',S.ore>=CONFIG.craftOre&&S.gold>=craftCost())+spot('win:shop',81,68,'Shop',S.daily!==today())+spot('win:patrol',20,84,'Patrol',hours()>=1)+'</div>'};
let open='';
function panel(){const h=hours();return open==='shop'?`<h3>Daily package, tier LV${tier()}</h3><p>${desc(dailyR())}</p>${S.daily!==today()?btn('daily','CLAIM FREE',true,'go'):'<p>Claimed. A new package arrives at midnight.</p>'}`
 :`<h3>Patrol rewards</h3><p>The higher your level, the higher your rewards.</p><div class="bar"><i style="width:${h/CONFIG.patrolHours*100}%"></i></div><p>${h.toFixed(2)} of ${CONFIG.patrolHours}h: ${desc(patrolR())}, ${Math.min(36,Math.floor(h*3))} AP Potions</p>${btn('patrol','CLAIM',h>=CONFIG.patrolHours,'go')+(h<CONFIG.patrolHours?`<p><b>Ready in <span id="patrolcd">${(()=>{const ms=(CONFIG.patrolHours-h)*3600000,s2=Math.ceil(ms/1000);return Math.floor(s2/3600)+'h '+String(Math.floor(s2%3600/60)).padStart(2,'0')+'m '+String(s2%60).padStart(2,'0')+'s'})()}</span></b></p><p><small>Patrol must fill completely (${CONFIG.patrolHours}h) before claiming.</small></p>`:'<p><b>Patrol full - ready to claim</b></p>')}`}
A.win=k=>{if(k==='arena'||k==='forge'){tab=k;return}open=k;modal(panel()+' '+btn('close','Close'))};
for(const k of['daily','patrol']){const f=A[k];A[k]=x=>{f(x);modal(panel()+' '+btn('close','Close'))}}
const baseRender=render;
render=function(){baseRender();if(tab==='home')initTS();const n=$('nav');if(!n)return;n.querySelectorAll('button').forEach(b=>{const k=b.dataset.a.split(':')[1];if(!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',art(NAV[k]))});
 const h=n.querySelector('[data-a="tab:home"]');if(h)h.classList.toggle('dot',S.daily!==today()||hours()>=1||quests().some(q=>q.ok))};
render();

setInterval(()=>{const e=document.getElementById('patrolcd');if(!e)return;
 const ms=(CONFIG.patrolHours-hours())*3600000,s2=Math.max(0,Math.ceil(ms/1000));
 e.textContent=Math.floor(s2/3600)+'h '+String(Math.floor(s2%3600/60)).padStart(2,'0')+'m '+String(s2%60).padStart(2,'0')+'s'},1000);
