/* Pass C - battle scene & juice. Overrides show() from game.js. */
(function(){
const PALETTES=[['#1b2a4a','#3f5a35','#f0b94a'],['#14261e','#2e5a3a','#7fe0a8'],['#2a1e3f','#4a3566','#c9a8ff'],['#33181f','#5a2e35','#ff9a7a'],['#1a2433','#33506b','#8fd0ff'],['#26261a','#55552e','#ffe27a'],['#241a2e','#453257','#e8d8ff'],['#101820','#1f3a4a','#6ae0d8'],['#33120f','#5c2418','#ffb03a']];
const MON=['wisp','slime','skeleton','golem','dragon'];
function knight(c,x,y,t,atk,hurt){
 c.save();c.translate(x,y+Math.sin(t/300)*2);
 if(hurt)c.translate((Math.random()-.5)*4,0);
 // cape
 c.fillStyle='#8a1f2d';c.beginPath();c.moveTo(-14,-58);c.quadraticCurveTo(-34,-20,-26,2);c.lineTo(-6,2);c.closePath();c.fill();
 // legs
 c.fillStyle='#3a4356';c.fillRect(-11,-26,9,26);c.fillRect(3,-26,9,26);
 c.fillStyle='#22293a';c.fillRect(-13,-4,13,5);c.fillRect(2,-4,13,5);
 // torso armor
 const g=c.createLinearGradient(-16,-62,16,-24);g.addColorStop(0,'#d8e2f2');g.addColorStop(.5,'#8fa3c4');g.addColorStop(1,'#5a6d8f');
 c.fillStyle=g;c.beginPath();c.moveTo(-16,-62);c.lineTo(16,-62);c.lineTo(12,-24);c.lineTo(-12,-24);c.closePath();c.fill();
 c.fillStyle='#f0b94a';c.fillRect(-16,-34,32,4);
 c.fillStyle='#c0392b';c.beginPath();c.arc(0,-48,5,0,7);c.fill();
 // shield arm
 c.fillStyle='#7a8db0';c.beginPath();c.moveTo(16,-60);c.lineTo(30,-56);c.lineTo(28,-30);c.quadraticCurveTo(22,-22,16,-30);c.closePath();c.fill();
 c.strokeStyle='#f0b94a';c.lineWidth=2;c.stroke();
 // sword arm + slash
 const sw=atk>0?Math.sin((1-atk)*Math.PI):0;
 c.save();c.translate(-14,-56);c.rotate(-.4-sw*1.6);
 c.fillStyle='#8fa3c4';c.fillRect(-4,-2,14,7);
 c.fillStyle='#eef3ff';c.beginPath();c.moveTo(8,-3);c.lineTo(46,-1);c.lineTo(52,1);c.lineTo(46,3);c.lineTo(8,3);c.closePath();c.fill();
 c.fillStyle='#f0b94a';c.fillRect(6,-6,4,12);
 if(sw>.3){c.strokeStyle='rgba(255,230,150,'+(sw*.8)+')';c.lineWidth=5;c.beginPath();c.arc(10,0,52,-.9,.7);c.stroke()}
 c.restore();
 // helmet
 c.fillStyle='#c8d4ea';c.beginPath();c.arc(0,-74,13,Math.PI,0);c.lineTo(13,-62);c.lineTo(-13,-62);c.closePath();c.fill();
 c.fillStyle='#1a2030';c.fillRect(-9,-70,18,4);
 c.fillStyle='#e03a3a';c.beginPath();c.moveTo(-2,-87);c.quadraticCurveTo(14,-92,18,-80);c.quadraticCurveTo(8,-82,-2,-80);c.closePath();c.fill();
 if(hurt){c.fillStyle='rgba(255,60,60,.35)';c.fillRect(-20,-90,44,92)}
 c.restore();
}
function monster(c,kind,x,y,s,t,atk,hurt,boss){
 c.save();c.translate(x,y+Math.sin(t/260+x)*3);c.scale(s,s);
 if(atk>0)c.translate(-Math.sin((1-atk)*Math.PI)*22,0);
 if(boss){c.strokeStyle='rgba(255,80,80,.5)';c.lineWidth=3;c.beginPath();c.arc(0,-34,46+Math.sin(t/200)*4,0,7);c.stroke()}
 if(kind==='wisp'){
  const g=c.createRadialGradient(0,-40,4,0,-36,34);g.addColorStop(0,'#d8fbff');g.addColorStop(.6,'#5ac8e0');g.addColorStop(1,'rgba(60,140,200,.15)');
  c.fillStyle=g;c.beginPath();c.arc(0,-38,30,0,7);c.fill();
  c.beginPath();c.moveTo(-18,-16);c.quadraticCurveTo(0,6,18,-16);c.quadraticCurveTo(8,-24,0,-14);c.quadraticCurveTo(-8,-24,-18,-16);c.fill();
  c.fillStyle='#0d2a3a';c.beginPath();c.arc(-9,-42,4,0,7);c.arc(9,-42,4,0,7);c.fill();
 }else if(kind==='slime'){
  const sq=1+Math.sin(t/220)*.06;c.scale(1,sq);
  const g=c.createLinearGradient(0,-56,0,0);g.addColorStop(0,'#a8e063');g.addColorStop(1,'#4a8f2e');
  c.fillStyle=g;c.beginPath();c.moveTo(-34,0);c.quadraticCurveTo(-36,-52,0,-56);c.quadraticCurveTo(36,-52,34,0);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-12,-40,10,6,-.5,0,7);c.fill();
  c.fillStyle='#1e3a12';c.beginPath();c.arc(-11,-26,4.5,0,7);c.arc(11,-26,4.5,0,7);c.fill();
  c.strokeStyle='#1e3a12';c.lineWidth=2.5;c.beginPath();c.arc(0,-16,8,.2,Math.PI-.2);c.stroke();
 }else if(kind==='skeleton'){
  c.strokeStyle='#e8e4d8';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(0,-58);c.lineTo(0,-24);c.moveTo(0,-50);c.lineTo(-24,-34);c.moveTo(0,-50);c.lineTo(24,-40);c.moveTo(0,-24);c.lineTo(-14,0);c.moveTo(0,-24);c.lineTo(14,0);c.stroke();
  c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.arc(0,-50+i*8,13,.3,Math.PI-.3);c.stroke()}
  c.fillStyle='#f2eee2';c.beginPath();c.arc(0,-72,15,0,7);c.fill();c.fillRect(-8,-62,16,8);
  c.fillStyle='#14100c';c.beginPath();c.arc(-6,-74,4.5,0,7);c.arc(6,-74,4.5,0,7);c.fill();
  c.fillStyle='#ff5040';c.beginPath();c.arc(-6,-74,1.8,0,7);c.arc(6,-74,1.8,0,7);c.fill();
 }else if(kind==='golem'){
  c.fillStyle='#6b7280';c.beginPath();c.moveTo(-26,-64);c.lineTo(26,-64);c.lineTo(32,-22);c.lineTo(18,0);c.lineTo(-18,0);c.lineTo(-32,-22);c.closePath();c.fill();
  c.fillStyle='#565e6b';c.fillRect(-44,-60,16,44);c.fillRect(28,-60,16,44);
  c.fillStyle='#7d8595';c.beginPath();c.arc(0,-74,16,0,7);c.fill();
  c.fillStyle='#ffb03a';c.beginPath();c.arc(-6,-76,3.4,0,7);c.arc(6,-76,3.4,0,7);c.fill();
  c.strokeStyle='rgba(255,176,58,.8)';c.lineWidth=2;c.beginPath();c.moveTo(-14,-50);c.lineTo(-4,-38);c.lineTo(-12,-28);c.moveTo(10,-56);c.lineTo(16,-42);c.stroke();
 }else{ // dragon
  c.fillStyle='#7a2436';c.beginPath();c.moveTo(-6,-44);c.quadraticCurveTo(-58,-86,-70,-40);c.quadraticCurveTo(-44,-52,-38,-30);c.quadraticCurveTo(-20,-44,-6,-34);c.closePath();c.fill();
  c.fillStyle='#a83246';c.beginPath();c.ellipse(0,-30,30,24,0,0,7);c.fill();
  c.beginPath();c.moveTo(16,-46);c.quadraticCurveTo(40,-66,52,-52);c.lineTo(58,-40);c.lineTo(40,-36);c.quadraticCurveTo(26,-30,16,-36);c.closePath();c.fill();
  c.fillStyle='#f0d8a8';c.beginPath();c.moveTo(34,-58);c.lineTo(28,-72);c.lineTo(42,-62);c.closePath();c.fill();
  c.fillStyle='#ffd23a';c.beginPath();c.arc(42,-50,3.6,0,7);c.fill();
  c.fillStyle='#5c1a28';c.fillRect(-22,-14,12,14);c.fillRect(10,-14,12,14);
  c.strokeStyle='#a83246';c.lineWidth=7;c.beginPath();c.moveTo(-28,-22);c.quadraticCurveTo(-52,-8,-58,4);c.stroke();
 }
 if(boss){c.fillStyle='#f0b94a';c.beginPath();c.moveTo(-14,-92);c.lineTo(-10,-104);c.lineTo(-4,-94);c.lineTo(0,-106);c.lineTo(4,-94);c.lineTo(10,-104);c.lineTo(14,-92);c.closePath();c.fill()}
 if(hurt){c.fillStyle='rgba(255,60,60,.3)';c.fillRect(-46,-104,92,106)}
 c.restore();
}
show=function(res,msg){
 anim++;const id=anim;
 modal('<canvas id="cv" width="420" height="240" style="width:100%;border-radius:10px"></canvas><div id="end"><button data-a="skip">Skip</button> <button id="spd">x1</button></div>');
 const cv=$('cv'),c=cv&&cv.getContext('2d');if(!c)return;
 const pal=PALETTES[(S.realm||0)%9];
 let i=0,speed=1,last=performance.now(),acc=0;
 const parts=[],nums=[];
 const spdBtn=$('spd');if(spdBtn)spdBtn.onclick=()=>{speed=speed===1?2:1;spdBtn.textContent='x'+speed};
 show.skip=()=>{i=res.ev.length};
 const end=()=>{
  const e=$('end');if(e)e.innerHTML=`<h3>${res.win?'Victory':'Defeated'}</h3><p>${res.win?msg:'Upgrade gear, craft, spend stat points or level your pets, then retry.'}</p>`+closeBtn;
  if(res.win){fly();[660,880,1100].forEach((f,k)=>setTimeout(()=>beep(f,.18),k*90))}else beep(150,.35);
  if(res.win&&res.foes.some(f=>f.boss))shake();
 };
 const burst=(x,y,col,n)=>{for(let k=0;k<n;k++)parts.push({x,y,vx:(Math.random()-.5)*5,vy:-Math.random()*4-1,l:1,col,r:2+Math.random()*3})};
 function frame(now){
  if(id!==anim)return;
  const dt=Math.min(50,now-last);last=now;acc+=dt*speed;
  const stepMs=Math.max(90,Math.min(340,5200/Math.max(1,res.ev.length)));
  let cur=res.ev[Math.min(i,res.ev.length-1)];
  while(acc>=stepMs&&i<res.ev.length){
   acc-=stepMs;const e=res.ev[i];i++;
   if(e){const tx=e.me?310:95;burst(tx,120,e.c?'#ffdd33':'#ffb03a',e.c?26:12);
    nums.push({x:tx+(Math.random()-.5)*30,y:78,l:1,txt:(e.c?'CRIT ':'')+fmt(e.v),crit:e.c});
    beep(e.c?520:230,.05,'square');if(e.c)shake()}
  }
  cur=res.ev[Math.min(Math.max(0,i-1),res.ev.length-1)]||{me:1,hp:1,fh:1,n:0};
  const foe=res.foes[cur.n]||{},kind=MON[(cur.n+(S.realm||0))%5],boss=!!foe.boss;
  const atkP=Math.max(0,1-acc/stepMs);
  // background
  const g=c.createLinearGradient(0,0,0,240);g.addColorStop(0,pal[0]);g.addColorStop(1,'#0d0f1a');
  c.fillStyle=g;c.fillRect(0,0,420,240);
  c.fillStyle='rgba(255,244,200,.9)';c.beginPath();c.arc(368,38,17,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.5)';for(let k=0;k<26;k++)c.fillRect((k*67)%420,(k*41)%90,2,2);
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.moveTo(0,168);c.lineTo(70,104);c.lineTo(150,168);c.lineTo(240,96);c.lineTo(330,168);c.lineTo(420,116);c.lineTo(420,240);c.lineTo(0,240);c.closePath();c.fill();
  c.fillStyle=pal[1];c.fillRect(0,186,420,54);
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(95,196,44,8,0,0,7);c.ellipse(310,196,54,9,0,0,7);c.fill();
  // ambient embers
  if(Math.random()<.3)parts.push({x:Math.random()*420,y:240,vx:(Math.random()-.5)*.6,vy:-.8-Math.random(),l:1,col:pal[2],r:1.6});
  knight(c,95,196,now,cur.me?atkP:0,!cur.me&&atkP>.55);
  monster(c,kind,310,196,boss?1.45:1.05,now,!cur.me?atkP:0,cur.me&&atkP>.55,boss);
  // hp bars with ghost
  [[28,cur.hp,'You'],[262,cur.fh,boss?'BOSS':kind]].forEach(([px,v,label])=>{
   c.fillStyle='rgba(0,0,0,.65)';c.fillRect(px-2,14,134,15);
   c.fillStyle='#7a2020';c.fillRect(px,16,130,11);
   c.fillStyle=v>.3?'#6fcf4a':'#e0483a';c.fillRect(px,16,130*Math.max(0,Math.min(1,v)),11);
   c.fillStyle='#fff';c.font='bold 11px Georgia';c.fillText(label,px+3,25);
  });
  const wv=foe.w;if(wv){c.fillStyle='#ffe9b0';c.font='bold 14px Georgia';c.textAlign='center';c.fillText('Wave '+wv+'/3',210,28);c.textAlign='left'}
  // particles + numbers
  for(let k=parts.length-1;k>=0;k--){const p=parts[k];p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.l-=.025;
   if(p.l<=0){parts.splice(k,1);continue}c.globalAlpha=Math.max(0,p.l);c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}
  c.globalAlpha=1;
  for(let k=nums.length-1;k>=0;k--){const n=nums[k];n.y-=1.1;n.l-=.02;
   if(n.l<=0){nums.splice(k,1);continue}c.globalAlpha=Math.max(0,n.l);
   c.font='bold '+(n.crit?27:19)+'px Georgia';c.strokeStyle='rgba(0,0,0,.8)';c.lineWidth=4;
   c.strokeText(n.txt,n.x-24,n.y);c.fillStyle=n.crit?'#ffdd33':'#fff';c.fillText(n.txt,n.x-24,n.y)}
  c.globalAlpha=1;
  if(i>=res.ev.length&&acc>stepMs){end();return}
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
};
})();
