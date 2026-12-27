/* Pass F: AP potions, animated sweep/repeat, loot art grid. */
(function(){
const ensureAP=()=>{if(S.apPot==null)S.apPot=3;if(!S.apDay)S.apDay=''};
const oldHeader=header;
header=function(){ensureAP();oldHeader();const e=$('top');if(!e)return;
 e.innerHTML=e.innerHTML.replace(/<span class="pill" title="stam">([\s\S]*?)<\/span>/,
  `<button class="pill" data-a="apmenu" title="Action Point - tap to refill">$1 · Potions ${S.apPot}</button>`)};
const EIGHT=8*3600*1000;
const gauge=()=>{if(!S.freeAt)S.freeAt=Date.now()-EIGHT;return Math.min(1,(Date.now()-S.freeAt)/EIGHT)};
const remain=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/3600)+'h '+String(Math.floor(s%3600/60)).padStart(2,'0')+'m '+String(s%60).padStart(2,'0')+'s'};
A.apmenu=()=>{ensureAP();const g=gauge(),free=g>=1;
 modal(`<h3>Action Point</h3><p><b>${S.stam}/${CONFIG.stamina} AP</b> · AP Potions: <b>${S.apPot}</b></p>
 <p>AP is spent on battles and crafting runs. It recharges over time, or instantly with an AP Potion. Potions come from Patrol rewards (about 3 per hour, up to 36).</p>
 <div class="bar"><i style="width:${S.stam/CONFIG.stamina*100}%"></i></div>
 <p>${btn('apuse','Use AP Potion (full refill)',S.apPot>0&&S.stam<CONFIG.stamina,'go')}
 ${btn('apfree',free?"Claim free refill + Adventurer's Shard":'Free refill in '+remain(EIGHT-(Date.now()-S.freeAt)),free)}
 <p><small>Free refill gauge (8h) - claim for a full refill plus 1 Adventurer's Shard, the only way to upgrade Adventurer's Rune (1 shard per level, forever)</small></p>
 <div class="bar"><i style="width:${g*100}%"></i></div>
 ${btn('close','Close')}</p>`)};
A.apuse=()=>{ensureAP();if(S.apPot>0){S.apPot--;S.stam=CONFIG.stamina;beep(980,.2);toast('AP refilled')}A.close();render()};
A.apfree=()=>{ensureAP();if(gauge()>=1){S.freeAt=Date.now();S.stam=CONFIG.stamina;
 S.advShard=(S.advShard||0)+1;beep(980,.2);toast("Free refill + 1 Adventurer's Shard");save()}A.close();render()};
const oldPatrol=A.patrol;
A.patrol=()=>{ensureAP();const pot=Math.min(36,Math.floor(hours()*3));oldPatrol();if(pot>0){S.apPot+=pot;toast('+'+pot+' AP Potions')}save();render()};
/* loot art: one drawn icon per material, deterministic shape+color */
const SHAPES=['M17 3 L29 14 L24 30 L10 30 L5 14 Z','M17 3 Q30 14 26 26 Q17 33 8 26 Q4 14 17 3','M6 28 L14 6 L22 18 L28 8 L28 28 Z','M17 4 a13 13 0 1 0 .1 0 M17 11 a6 6 0 1 0 .1 0','M8 6 h18 v18 h-18 Z M13 11 h8 v8 h-8 Z','M17 3 L21 13 L32 14 L23 21 L26 32 L17 25 L8 32 L11 21 L2 14 L13 13 Z'];
const HUES=['#ff9a52','#8fe3ff','#a6d977','#e8c87a','#9fb0c8','#c9a8ff','#ff7a9a','#7ae0c8','#ff5a5a','#5ad0ff','#d8ff5a','#ffb0e8'];
function matIcon(m){let h=0;for(const ch of m)h=(h*31+ch.charCodeAt(0))>>>0;
 return `<svg viewBox="0 0 34 34" width="40" height="40"><path d="${SHAPES[h%6]}" fill="${HUES[(h>>4)%12]}" stroke="#2a1f14" stroke-width="1.5"/><path d="M11 10 l5-4" stroke="rgba(255,255,255,.7)" stroke-width="2.5" stroke-linecap="round"/></svg>`}
const CUR={gold:['Gold','#f0c94a'],xp:['EXP','#7ae08a'],ore:['Ore','#b8c4d8'],ember:['Embers','#ff8a3a']};
window.lootGrid=function(t){
 const row=(icon,name,qty,cls)=>`<div class="lootrow ${cls||''}">${icon}<span>${name}</span><b>${qty}</b></div>`;
 const sec=(title,rows)=>rows.length?`<div class="lootsec">${title}</div>${rows.join('')}`:'';
 const rew=[];for(const k in t.w)if(t.w[k]&&isFinite(t.w[k]))
  rew.push(row(matIcon(k),CUR[k]?CUR[k][0]:k,fmt(t.w[k]),'rew'));
 const ing=Object.keys(t.got).sort((a,b)=>t.got[b]-t.got[a])
  .map(m=>row(matIcon(m),MATS[m][0],'x'+t.got[m]));
 const agg={};for(const x of t.extra){const m=x.match(/^(.*?) x(\d+)$/);
  if(m)agg[m[1]]=(agg[m[1]]||0)+ +m[2];else agg[x]=(agg[x]||0)+1}
 const spec=Object.keys(agg).sort((a,b)=>agg[b]-agg[a])
  .map(x=>row(matIcon(x),x,agg[x]>1?'x'+agg[x]:'','spec'));
 const html=sec('REWARDS',rew)+sec('INGREDIENTS',ing)+sec('SPECIAL DROPS',spec);
 return html?`<div class="lootlist">${html}</div>`:'<p>No rewards.</p>';
};for(const x of t.extra){const m=x.match(/^(.*?) x(\d+)$/);if(m)agg[m[1]]=(agg[m[1]]||0)+ +m[2];else agg[x]=(agg[x]||0)+1}
 for(const x in agg)cells.push(`<div class="lootcell">${matIcon(x)}<b>${agg[x]>1?'x'+agg[x]:''}</b><small>${x}</small></div>`);
 return cells.length?`<div class="lootgrid">${cells.join('')}</div>`:'<p>No rewards.</p>';
};
const style=document.createElement('style');
style.textContent='#modal{align-items:flex-start;padding-top:calc(env(safe-area-inset-top,0px) + 118px);padding-bottom:104px}#modal>div{max-height:calc(100dvh - 232px);overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y}#modal>div>p:last-child{position:sticky;bottom:0;background:linear-gradient(transparent,#cfb176 30%);padding:14px 0 4px;margin:0}.lootlist{text-align:left;margin:8px 0}.lootsec{font:700 12px Georgia,serif;letter-spacing:.18em;color:#f0c94a;margin:12px 2px 5px}.lootrow{display:flex;align-items:center;gap:10px;background:linear-gradient(180deg,#232c4a,#161f38);border:1px solid #3a4a75;border-left:3px solid #c9a44a;border-radius:8px;padding:4px 12px 4px 6px;margin:4px 0;color:#e8ecff}.lootrow svg{width:28px;height:28px;flex:none}.lootrow span{flex:1;font-size:15px}.lootrow b{color:#ffe9b0;font-size:16px}.lootrow.rew{border-left-color:#f0c94a}.lootrow.spec{border-left-color:#c9a8ff}';
document.head.append(style);
/* animated run: knight dashes, progress counts, then loot grid */
function runAnim(title,total,done){
 anim++;const id=anim;
 modal(`<h3>${title}</h3><div id="sweepwrap" style="position:relative;border-radius:10px;overflow:hidden;background:radial-gradient(ellipse at 70% 0,#3a1020,#0a0614 70%)"><canvas id="cv" width="420" height="180" style="width:100%;display:block;position:relative;z-index:2"></canvas></div><div id="end"><p id="prog">0/${total}</p></div>`);
 let stopSweepFire=null;
 if(window.startFire){const wrap=$('sweepwrap');
  const pal=S.realm>=7?[0x2a0a4a,0x7c3aed,0xe9d5ff]:[0x8f0013,0xff3d00,0xffb03a];
  stopSweepFire=startFire(wrap,pal,1.15);
  wrap.querySelectorAll('div').forEach(d=>d.style.zIndex='1');}
 const done0=done;done=()=>{if(stopSweepFire)stopSweepFire();done0()};
 const cv=$('cv'),c=cv.getContext('2d'),t0=performance.now(),dur=Math.min(2600,700+total*160);
 (function frame(now){
  if(id!==anim)return;
  const p=Math.min(1,(now-t0)/dur),n=Math.floor(p*total);
  c.clearRect(0,0,420,180);
  c.fillStyle='#f5c542';c.beginPath();c.arc(368,34,17,0,7);c.fill();
  c.fillStyle='rgba(245,197,66,.18)';c.beginPath();c.arc(368,34,30,0,7);c.fill();
  c.fillStyle='#0d0a1c';
  for(let k=0;k<9;k++){const x=((k*64-(now/22)%64)+448)%448-14,h=54+((k*37)%70);
   c.beginPath();c.moveTo(x,140);c.lineTo(x+9,140-h);c.lineTo(x+18,140);c.closePath();c.fill();
   c.fillStyle='rgba(245,197,66,.75)';c.fillRect(x+7,140-h+16,3,9);c.fillStyle='#0d0a1c'}
  c.fillStyle='rgba(255,150,50,.85)';
  for(let k=0;k<26;k++){const ex=(k*67+now/9)%420,ey=170-((k*43+now/14)%150);
   c.fillRect(ex,ey,2,2)}
  c.fillStyle='rgba(10,6,16,.88)';c.fillRect(0,138,420,42);
  c.fillStyle='rgba(255,200,120,.25)';for(let k=0;k<8;k++){const x=((k*70-(now/6)%70)+420)%420;c.fillRect(x,150+(k%3)*9,26,3)}
  const kx=70+Math.sin(now/90)*6,ky=138-Math.abs(Math.sin(now/110))*8;
  c.save();c.translate(kx,ky);
  /* scarf */
  c.strokeStyle='#a02818';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(-4,-62);
  for(let i=1;i<=4;i++)c.lineTo(-4-i*13,-62+Math.sin(now/160-i)*6);
  c.stroke();
  /* cloak */
  const cg=c.createLinearGradient(-26,-78,28,0);
  cg.addColorStop(0,'#c0392b');cg.addColorStop(1,'#5a120e');
  c.fillStyle=cg;c.beginPath();c.moveTo(0,-78);
  c.quadraticCurveTo(24,-58,30,-2);c.quadraticCurveTo(0,-12,-30,-2);
  c.quadraticCurveTo(-24,-58,0,-78);c.fill();
  c.strokeStyle='#f0b94a';c.lineWidth=2.6;
  c.beginPath();c.moveTo(-28,-7);c.quadraticCurveTo(0,-16,28,-7);c.stroke();
  /* hood void face */
  c.fillStyle='#a02818';c.beginPath();c.ellipse(0,-66,14,18,0,0,7);c.fill();
  c.fillStyle='#07040a';c.beginPath();c.ellipse(2,-66,8.5,12.5,0,0,7);c.fill();
  c.fillStyle='#ffe9b0';c.beginPath();c.arc(5,-68,1.7,0,7);c.fill();
  /* stabbing sword */
  const th=Math.max(0,Math.sin(now/130))*22;
  c.save();c.translate(16+th,-44);
  c.fillStyle='#eef3ff';c.beginPath();c.moveTo(3,-2);c.lineTo(42,0);c.lineTo(3,2);c.closePath();c.fill();
  c.fillStyle='#f0b94a';c.fillRect(-1,-5,4,10);c.restore();
  c.restore();
  for(let k=0;k<3;k++){const mx=420-((now/3+k*150)%520);if(mx<130)continue;
   /* prism shardling */
   c.save();c.translate(mx,104+Math.sin(now/240+k*2)*7);
   for(let i=0;i<7;i++){const a=now/700+i/7*6.28,r=30;
    c.save();c.translate(Math.cos(a)*r,Math.sin(a)*r*.78);c.rotate(a);
    c.fillStyle='#1c1c38';c.beginPath();c.moveTo(0,-13);c.lineTo(5,0);c.lineTo(0,13);c.lineTo(-5,0);c.closePath();c.fill();
    c.strokeStyle=['#ff7a9a','#ffd94a','#8fe3ff'][i%3];c.lineWidth=1.4;c.stroke();c.restore()}
   c.fillStyle='#fff';c.beginPath();c.arc(0,0,5.5,0,7);c.fill();
   c.fillStyle='#14142a';c.beginPath();c.arc(0,0,2.5,0,7);c.fill();
   c.restore()}
  c.fillStyle='rgba(0,0,0,.6)';c.fillRect(60,162,300,10);
  c.fillStyle='#f0b94a';c.fillRect(60,162,300*p,10);
  const pr=$('prog');if(pr)pr.textContent=n+'/'+total+' runs';
  if(p<1)requestAnimationFrame(frame);else done();
 })(t0);
}
A.sweep=x=>{const n=+x,r=S.realm,h=S.hard,c=count();
 if(!won(r,n,h)||!canFight(r,n,h)||S.stam<c*CONFIG.stageCost||power()<requiredCP(stageFoes(r,n,h)))return;
 const t={w:{},got:{},extra:[],wins:c};
 for(let i=0;i<c;i++){S.stam-=CONFIG.stageCost;tally(t,reward(r,n,h))}
 save();runAnim('Sweeping '+REALMS[r]+' '+globalStage(r,n),c,()=>{
  const e=$('end');if(e)e.innerHTML=`<h3>Completed x${c}</h3>${lootGrid(t)}${closeBtn}`;
  fly();beep(900,.3);render()})};
A.repeat=x=>{const n=+x,r=S.realm,h=S.hard,c=count();
 if(!canFight(r,n,h)||S.stam<c*CONFIG.stageCost)return;
 if(!won(r,n,h)){toast('First clear must be fought with Start');return}
 book();const t={w:{},got:{},extra:[],wins:0};let used=0,lost=false;
 while(used<c&&S.stam>=CONFIG.stageCost){used++;S.stam-=CONFIG.stageCost;
  const res=fight(stageFoes(r,n,h));
  if(res.win){t.wins++;tally(t,reward(r,n,h))}else{lost=true;break}}
 save();runAnim('Repeating '+REALMS[r]+' '+globalStage(r,n),used,()=>{
  const e=$('end');if(e)e.innerHTML=`<h3>${t.wins} of ${used} runs won${lost?' - stopped at a loss':''}</h3>${lootGrid(t)}${closeBtn}`;
  if(t.wins)fly();beep(t.wins?900:200,.3);render()})};
render();
})();
