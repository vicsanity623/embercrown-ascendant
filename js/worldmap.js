'use strict';
/* World map: 5E constellation, portrait zigzag, crimson Three.js flames on bottom.
   Realm I 1-50, then 100 stages per realm. Unlock costs gold, last two embers. */
const UNLOCK=[null,{gold:50000},{gold:150000},{gold:400000},{gold:1000000},{gold:2500000},
 {gold:6000000},{gold:15000000},{ember:500},{ember:2000}];
const ISLE_COL=['#8a9a5e','#7fae7a','#d8c9a3','#8a7a9a','#7a8a94','#6a86a8','#c9bc96','#5a4478','#a85a3a','#d9a94e'];
let worldView=true,wmStopFire=null,wmFireEl=null;
/* migrate saves: pad done to 10 realms, grandfather realms already entered */
(function(){S.done=S.done.map(a=>{const b=Array(10).fill(0);a.forEach((v,i)=>b[i]=v||0);return b});
 S.realmUnlocked=S.realmUnlocked||[true];
 for(let r=1;r<10;r++)if(S.done[0][r]>0)S.realmUnlocked[r]=true;
 if(S.realm>9)S.realm=9;})();
const realmComplete=r=>S.done[0][r]>=stagesIn(r);
const allRealmsCleared=()=>REALMS.every((_,r)=>realmComplete(r));
if(S.hard&&!allRealmsCleared())S.hard=0;
A.hard=()=>{if(!S.hard&&!allRealmsCleared()){toast('Hard unlocks after all 10 realms are cleared');return}S.hard^=1};
const canUnlock=r=>r>0&&!S.realmUnlocked[r]&&realmComplete(r-1);
function isleSVG(i){
 const c=ISLE_COL[i];let lm='';
 if(i===0||i===4)lm='<rect x="-30" y="-72" width="24" height="72" fill="#4a3a2a"/><path d="M-36 -72 L-18 -98 L0 -72Z" fill="#3f5a48"/><rect x="8" y="-54" width="20" height="54" fill="#4a3a2a"/><path d="M3 -54 L18 -76 L33 -54Z" fill="#3f5a48"/><rect x="-21" y="-52" width="7" height="13" rx="3" fill="#ffd98a"/>';
 else if(i===1||i===5||i===7)lm=[-36,0,36].map((x,k)=>`<path d="M${x-19} 0 L${x} ${-46-k*8} L${x+19} 0Z" fill="${i===1?'#345442':i===5?'#384864':'#2c1e44'}" ${i===7?'stroke="#9a6ad0"':''}/>`).join('')+(i===5?'<path d="M7 -84 L-5 -56 L7 -56 L-7 -26 L23 -62 L11 -62 L21 -84Z" fill="#ffd94d"/>':'');
 else if(i===2)lm='<path d="M-34 0 L-20 -74 L-6 0Z" fill="#efe6cc" stroke="#b3a276"/><path d="M4 0 L17 -54 L30 0Z" fill="#efe6cc" stroke="#b3a276"/>';
 else if(i===3)lm=[-40,0,40].map(x=>`<path d="M${x} 0 V-42 M${x} -30 L${x-19} -46 M${x} -34 L${x+18} -50" stroke="#4a3550" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${x-19}" cy="-46" r="5" fill="#b06ab0"/><circle cx="${x+18}" cy="-50" r="5" fill="#b06ab0"/>`).join('');
 else if(i===6)lm='<path d="M-54 -56 H54 L42 -76 H-42Z" fill="#d9cba4" stroke="#b3a276"/>'+[-38,0,38].map(x=>`<rect x="${x-9}" y="-56" width="18" height="56" rx="8" fill="#efe8d2" stroke="#b3a276"/>`).join('');
 else if(i===8)lm='<rect x="-27" y="-128" width="54" height="128" fill="#7a3a22"/><path d="M-36 -128 L0 -172 L36 -128Z" fill="#4a2412"/><rect x="-8" y="-108" width="16" height="24" rx="8" fill="#ffb84d"/><path d="M0 -180 Q12 -204 4 -224 Q-8 -202 0 -180Z" fill="#ff8a3d"/>';
 else if(i===9)lm='<circle cx="0" cy="-42" r="52" fill="#ffd94d" opacity=".28"/><path d="M-44 -14 L-36 -68 L-11 -40 L0 -82 L12 -40 L38 -68 L46 -14Z" fill="#d9a94e" stroke="#8a6a1a" stroke-width="3"/>';
 const isle=i===9?'':`<path d="M-84 0 H84 L62 34 H-62Z" fill="${c}"/><ellipse cx="0" cy="0" rx="84" ry="13" fill="${c}"/><path d="M-62 32 H62 L26 80 H-26Z" fill="#3a2c50"/>`;
 return `<svg viewBox="-78 -168 156 248" preserveAspectRatio="xMidYMid slice" style="width:54px;height:46px;flex:none">${isle}${lm}</svg>`;
}
const WM_PTS=[[27,86],[69,77.5],[29,69],[71,60.5],[31,52],[69,43.5],[33,35],[71,26.5],[36,18],[62,9.5]];
V.worldMap=function(){
 const nodes=REALMS.map((name,i)=>{
  const[x,y]=WM_PTS[i],open=realmOpen(i),doneR=realmComplete(i),unlockable=canUnlock(i);
  const cost=UNLOCK[i],costTxt=cost?(cost.gold?fmt(cost.gold)+' Gold':fmt(cost.ember)+' Embers'):'';
  const state=doneR?'Complete':open?S.done[0][i]+'/'+stagesIn(i)+' cleared':unlockable?'Unlock · '+costTxt:'Locked · '+costTxt;
  const badge=doneR?'<span class="wm-badge done">✓</span>':unlockable?'<span class="wm-badge next">!</span>':'';
  const left=x<50;
  return `<button class="wm-node ${open||unlockable?'':'locked'} ${left?'':'rev'}" data-a="wmrealm:${i}" style="top:${y}%;${left?'left:3%;right:13%':'left:13%;right:3%'}">
   ${isleSVG(i)}
   <span class="wm-label"><b>${ROMAN[i]} · ${name.toUpperCase()}</b><small>Stages ${realmRange(i)} · ${state}</small></span>
   ${badge}</button>`;
 }).join('');
 return `<div class="wm-wrap">
  <canvas id="wmSky"></canvas>
  <div class="wm-title">WORLD MAP</div>
  ${nodes}
  <div class="wm-mode">${btn('hard',S.hard?'HARD':allRealmsCleared()?'NORMAL':'NORMAL · HARD LOCKED',true,'go')}</div>
 </div>
 <style>
 .wm-wrap{position:relative;height:calc(100dvh - 190px);min-height:620px;overflow:hidden;border-radius:14px;
  background:radial-gradient(ellipse at 50% 40%,#2a2138,#171126 60%,#0b0714);border:2px solid #6b1a1a}
 #wmSky{position:absolute;inset:0;width:100%;height:100%}
 .wm-title{position:absolute;top:10px;left:0;right:0;text-align:center;color:#f3e5c3;
  font:700 19px Georgia,serif;letter-spacing:4px;text-shadow:0 2px 8px #000;z-index:3}
 .wm-node{position:absolute;transform:translateY(-50%);height:50px;display:flex;align-items:center;gap:8px;
  background:rgba(13,9,26,.62);border:1px solid rgba(201,168,255,.35);border-radius:12px;
  padding:2px 10px 2px 4px;z-index:2;text-align:left}
 .wm-node.rev{flex-direction:row-reverse;text-align:right;padding:2px 4px 2px 10px}
 .wm-node.locked{opacity:.55;filter:saturate(.5)}
 .wm-label{flex:1;min-width:0;color:#f3e5c3;font-family:Georgia,serif;
  text-shadow:0 1px 4px #000,0 0 12px #000;pointer-events:none}
 .wm-label b{font-size:14px;letter-spacing:.5px;white-space:nowrap}
 .wm-label small{display:block;color:#d9b878;font-size:11px;line-height:1.3;white-space:nowrap}
 .wm-badge{flex:none;width:26px;height:26px;border-radius:50%;z-index:3;
  display:flex;align-items:center;justify-content:center;font:700 15px Georgia,serif;color:#fff}
 .wm-badge.done{background:#2e7d32;border:2px solid #eaffea}
 .wm-badge.next{background:#ffb84d;color:#7a4a00;border:2px solid #7a4a00;animation:wmPulse 1.5s infinite}
 @keyframes wmPulse{50%{box-shadow:0 0 18px 5px rgba(255,184,77,.85)}}
 .wm-mode{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:4}
 </style>`;
};
function drawWmSky(){
 const cv=document.getElementById('wmSky');if(!cv)return;
 const w=cv.clientWidth||360,h=cv.clientHeight||640;cv.width=w*2;cv.height=h*2;
 const c=cv.getContext('2d');c.scale(2,2);
 /* nebula */
 [[.27,.26,'90,60,160'],[.76,.66,'60,40,140'],[.72,.19,'160,80,120'],[.24,.78,'40,90,140']].forEach(([fx,fy,col])=>{
  const g=c.createRadialGradient(w*fx,h*fy,0,w*fx,h*fy,w*.55);
  g.addColorStop(0,`rgba(${col},.30)`);g.addColorStop(1,`rgba(${col},0)`);
  c.fillStyle=g;c.fillRect(0,0,w,h)});
 /* milky way */
 for(let i=0;i<50;i++){const t=i/49,y=h*.94-t*h*.85,x=w/2+Math.sin(t*7)*w*.19;
  c.fillStyle='rgba(200,190,255,.05)';c.beginPath();c.ellipse(x,y,w*.1,34,0,0,7);c.fill()}
 /* crown outline */
 const cp=[[.19,.89],[.27,.44],[.42,.66],[.5,.35],[.6,.66],[.73,.44],[.81,.89]];
 c.strokeStyle='rgba(255,217,77,.34)';c.lineWidth=2.5;c.beginPath();
 cp.forEach(([fx,fy],i)=>i?c.lineTo(w*fx,h*fy):c.moveTo(w*fx,h*fy));c.stroke();
 cp.forEach(([fx,fy])=>{c.fillStyle='rgba(255,217,77,.5)';c.beginPath();c.arc(w*fx,h*fy,3.5,0,7);c.fill()});
 /* stars */
 let seed=42;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
 for(let i=0;i<650;i++){const x=rnd()*w,y=rnd()*h,r=rnd()<.85?1:1.8;
  c.fillStyle=`rgba(255,244,214,${.25+rnd()*.75})`;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 /* constellation path */
 const pts=WM_PTS.map(([fx,fy])=>[w*fx/100,h*fy/100]);
 c.strokeStyle='rgba(201,168,255,.35)';c.lineWidth=5;c.beginPath();
 pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
 c.strokeStyle='rgba(230,215,255,.9)';c.lineWidth=1.6;c.stroke();
 if(realmComplete(0)){c.strokeStyle='#ffcd50';c.lineWidth=3;c.beginPath();
  c.moveTo(pts[0][0],pts[0][1]);c.lineTo(pts[1][0],pts[1][1]);c.stroke()}
 /* orbit rings */
 pts.forEach(([x,y],i)=>{c.strokeStyle=i<=1?'rgba(255,217,140,.30)':'rgba(180,160,255,.26)';
  c.lineWidth=1.4;c.beginPath();c.ellipse(x,y,58,35,0,0,7);c.stroke()});
}
function wmFlames(on){
 if(on&&!wmFireEl&&window.startFire){
  wmFireEl=document.createElement('div');
  wmFireEl.style.cssText='position:fixed;left:0;right:0;bottom:-70px;height:250px;z-index:5;pointer-events:none;opacity:.96';
  document.body.append(wmFireEl);
  wmStopFire=startFire(wmFireEl,[0x8f0013,0xe0112b,0xffb03a],1.2);
 }else if(!on&&wmFireEl){
  if(wmStopFire)wmStopFire();wmFireEl.remove();wmFireEl=null;wmStopFire=null;
 }
}
const stageMapView=V.stageMap;
V.map=function(){return worldView?V.worldMap():stageMapView()};
A.worldmap=()=>{worldView=true;render()};
A.wmrealm=x=>{
 const i=+x;
 if(realmOpen(i)){S.realm=i;worldView=false;render();return}
 if(canUnlock(i)){
  const cost=UNLOCK[i],have=cost.gold?S.gold:S.ember,need=cost.gold||cost.ember;
  const label=cost.gold?fmt(need)+' Gold':fmt(need)+' Embers';
  confirmBox('Unlock '+REALMS[i],
   `<p>Stages ${realmRange(i)}. Unlock cost: <b>${label}</b>.</p><p>You have ${fmt(have)}.</p>`,
   have>=need?'Unlock':'Not enough',()=>{
    if(have<need)return;
    if(cost.gold)S.gold-=need;else S.ember-=need;
    S.realmUnlocked[i]=true;S.realm=i;worldView=false;save();toast(REALMS[i]+' unlocked!');render();
   });
  return;
 }
 toast('Clear '+REALMS[i-1]+' first (all '+stagesIn(i-1)+' stages)');
};
const wmRender=render;
render=function(){wmRender();
 const onWorld=tab==='map'&&worldView&&!document.getElementById('fsbattle');
 if(onWorld)drawWmSky();
 wmFlames(onWorld);
};
render();
