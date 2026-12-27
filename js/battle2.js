/* Pass J: fullscreen NC-style battle, wave transitions, right stage panel. */
(function(){
/* battle palette per realm: [sky mid, ground, sparkle]. Index = realm. */
const PAL=[['#0e2a2e','#1e5a5e','#6ae0d8'],['#12363e','#35777e','#a8f5e6'],['#1c2a3a','#33506b','#8fd0ff'],['#2a1e2e','#4a3566','#c9a8ff'],['#1a2433','#33506b','#8fd0ff'],['#26261a','#55552e','#ffe27a'],['#241a2e','#453257','#e8d8ff'],['#101820','#1f3a4a','#6ae0d8'],['#33120f','#5c2418','#ffb03a'],['#2a1e08','#5c4510','#ffd94d']];
/* per-realm scenery. Realms without an entry keep the classic ridge, ruins and grass. */
const SCENE_DEF={hill1:'rgba(20,60,64,.85)',hill2:'rgba(12,38,44,.9)',sil:'rgba(10,26,34,.9)',win:'rgba(255,200,110,.5)',facet:'rgba(150,240,235,.2)',mist:'rgba(190,225,235,.13)',haze:'rgba(190,230,235,.16)',fore:'rgba(6,18,14,.95)',trees:false,shards:false};
const SCENE=[null,{hill1:'rgba(24,80,84,.88)',hill2:'rgba(10,46,52,.93)',sil:'rgba(7,34,38,.92)',mist:'rgba(212,246,248,.14)',haze:'rgba(206,246,246,.18)',fore:'rgba(6,26,28,.96)',trees:true,shards:true}];
/* Endless Tower: its own violet-and-gold palette, stone pillars instead of realm scenery */
const TOWER_PAL=['#171129','#312445','#ffd94a'];
const TOWER_SCENE={hill1:'rgba(32,24,54,.92)',hill2:'rgba(18,13,34,.95)',sil:'rgba(11,8,22,.96)',win:'rgba(255,217,74,.55)',mist:'rgba(255,220,140,.10)',haze:'rgba(44,32,64,.20)',fore:'rgba(9,6,18,.97)',trees:false,shards:false,pillars:true};
const LINES=['I can do this!','Let\'s go!','I\'ll crush you!','Success!'];
const MLINES=['Ugh!','Groan..','Who\'s that?!','Do you think I\'ll defeat?!'];
function drawKnight(c,x,y,s,t,atk,hurt,opts){opts=opts||{};const cloak=opts.cloak||'#a02818';
 /* Journey-style cloaked being: red cloak, void hood, gold trim, scarf, stab thrust */
 c.save();c.translate(x,y+Math.sin(t/420)*2.5*s);c.scale(s,s);
 if(hurt)c.translate((Math.random()-.5)*5,0);
 const lean=atk>0?Math.sin(Math.min(1,atk*1.2)*Math.PI)*.32:Math.sin(t/900)*.03;
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,3,36,8,0,0,7);c.fill();
 /* scarf ribbon trailing left */
 c.strokeStyle=cloak;c.lineWidth=7;c.lineCap='round';
 c.beginPath();c.moveTo(-6,-78);
 for(let i=1;i<=5;i++)c.lineTo(-6-i*17,-78+Math.sin(t/300-i*1.1)*9-i*1.5);
 c.stroke();
 c.strokeStyle='#f0b94a';c.lineWidth=1.6;
 c.beginPath();c.moveTo(-6,-75);
 for(let i=1;i<=5;i++)c.lineTo(-6-i*17,-75+Math.sin(t/300-i*1.1)*9-i*1.5);
 c.stroke();
 c.rotate(lean*.6);
 /* thin legs */
 c.strokeStyle='#2a1410';c.lineWidth=5;
 const step=atk>0?10:Math.sin(t/420)*3;
 c.beginPath();c.moveTo(-7,-16);c.lineTo(-9+step*.4,0);c.moveTo(8,-16);c.lineTo(11-step*.4,0);c.stroke();
 /* cloak body: flowing cone with wavy hem */
 const sway=Math.sin(t/500)*4,flare=atk>0?8:0;
 const g=c.createLinearGradient(-30,-96,34,0);
 if(opts.cloak){g.addColorStop(0,cloak);g.addColorStop(.55,cloak);g.addColorStop(1,'#141020')}
 else{g.addColorStop(0,'#c0392b');g.addColorStop(.55,'#8a1f1a');g.addColorStop(1,'#5a120e')}
 c.fillStyle=g;c.beginPath();
 c.moveTo(0,-98);
 c.quadraticCurveTo(20,-84,26,-52);
 c.quadraticCurveTo(34+flare,-24,38+flare+sway,-2);
 for(let i=0;i<5;i++){const hx=38+flare+sway-i*17;
  c.quadraticCurveTo(hx-8,-10-Math.sin(t/340+i)*4,hx-17,-3)}
 c.quadraticCurveTo(-32,-26,-24,-56);
 c.quadraticCurveTo(-18,-86,0,-98);c.fill();
 /* cloak fold shading */
 c.strokeStyle='rgba(40,6,4,.5)';c.lineWidth=3;
 [-14,0,15].forEach((fx,i)=>{c.beginPath();c.moveTo(fx*.4,-80);
  c.quadraticCurveTo(fx,-44,fx*1.7+sway*.5,-6);c.stroke()});
 /* gold hem trim */
 c.strokeStyle='#f0b94a';c.lineWidth=3;
 c.beginPath();c.moveTo(-34,-9);c.quadraticCurveTo(0,-19,38+flare+sway,-9);c.stroke();
 /* hood + void face */
 c.fillStyle=cloak;c.beginPath();
 c.moveTo(-15,-72);c.quadraticCurveTo(-19,-104,2,-110);
 c.quadraticCurveTo(21,-104,17,-72);c.quadraticCurveTo(2,-64,-15,-72);c.fill();
 c.fillStyle='#07040a';c.beginPath();c.ellipse(3,-88,10.5,15,.12,0,7);c.fill();
 c.fillStyle='#ffe9b0';c.beginPath();c.arc(7,-90,1.9,0,7);c.fill();
 if(opts.noSword){c.restore();return}
 /* sword arm: horizontal stab thrust */
 const thrust=atk>0?Math.sin(Math.min(1,atk*1.25)*Math.PI):0;
 const hx=20+thrust*30,hy=-58-thrust*4;
 c.strokeStyle='#7a1a14';c.lineWidth=9;c.lineCap='round';
 c.beginPath();c.moveTo(12,-66);c.lineTo(hx,hy);c.stroke();
 c.save();c.translate(hx,hy);c.rotate(-.06-thrust*.05);
 {
  c.fillStyle='#eef3ff';c.beginPath();
  c.moveTo(4,-2.6);c.lineTo(46,-1);c.lineTo(56,0);c.lineTo(46,1.6);c.lineTo(4,2.6);c.closePath();c.fill();
  c.fillStyle='#f0b94a';c.fillRect(0,-6,4.5,12);
 }
 if(thrust>.55){c.strokeStyle='rgba(255,240,190,'+((thrust-.55)*1.6)+')';c.lineWidth=2.4;
  c.beginPath();c.moveTo(56,0);c.lineTo(78,0);c.stroke()}
 c.restore();
 if(hurt){c.fillStyle='rgba(255,70,50,.28)';c.beginPath();c.ellipse(0,-52,34,52,0,0,7);c.fill()}
 c.restore();
}
function drawMon(c,kind,x,y,s,t,atk,hurt,boss){
 c.save();c.translate(x,y+Math.sin(t/260+x)*3*s);c.scale(s,s);
 if(atk>0)c.translate(-Math.sin((1-atk)*Math.PI)*26,0);
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,2,38,9,0,0,7);c.fill();
 if(boss){c.strokeStyle='rgba(255,80,80,.55)';c.lineWidth=3;c.beginPath();c.arc(0,-38,52+Math.sin(t/200)*4,0,7);c.stroke();
  c.fillStyle='#f0b94a';c.beginPath();c.moveTo(-16,-92);c.lineTo(-8,-106);c.lineTo(0,-94);c.lineTo(8,-106);c.lineTo(16,-92);c.lineTo(16,-84);c.lineTo(-16,-84);c.closePath();c.fill()}
 const cols={wisp:['#5ac8e0','#0d2a3a'],slime:['#6ab84a','#1e3a12'],skeleton:['#e8e4d8','#14100c'],golem:['#7a828e','#ffb03a'],dragon:['#8a3a5a','#ffe27a']};
 const [body,eye]=cols[kind]||cols.wisp;
 if(kind==='wisp'||kind==='slime'){
  const g=c.createRadialGradient(0,-44,4,0,-38,38);g.addColorStop(0,'#ffffff');g.addColorStop(.45,body);g.addColorStop(1,'rgba(0,0,0,.25)');
  c.fillStyle=g;c.beginPath();c.moveTo(-34,0);c.quadraticCurveTo(-38,-58,0,-62);c.quadraticCurveTo(38,-58,34,0);c.closePath();c.fill();
 }else if(kind==='skeleton'){
  c.strokeStyle=body;c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(0,-58);c.lineTo(0,-24);c.moveTo(0,-50);c.lineTo(-26,-34);c.moveTo(0,-50);c.lineTo(26,-42);c.moveTo(0,-24);c.lineTo(-15,0);c.moveTo(0,-24);c.lineTo(15,0);c.stroke();
  c.fillStyle='#f2eee2';c.beginPath();c.arc(0,-74,16,0,7);c.fill();
 }else{
  c.fillStyle=body;c.beginPath();c.moveTo(-28,-68);c.lineTo(28,-68);c.lineTo(35,-22);c.lineTo(19,0);c.lineTo(-19,0);c.lineTo(-35,-22);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(-28,-68);c.lineTo(0,-68);c.lineTo(-6,-22);c.lineTo(-35,-22);c.closePath();c.fill();
  if(kind==='dragon'){c.fillStyle='#5a2438';c.beginPath();c.moveTo(-24,-62);c.quadraticCurveTo(-58,-92,-52,-52);c.quadraticCurveTo(-36,-66,-24,-48);c.closePath();c.fill();
   c.beginPath();c.moveTo(24,-62);c.quadraticCurveTo(58,-92,52,-52);c.quadraticCurveTo(36,-66,24,-48);c.closePath();c.fill()}
 }
 c.fillStyle=eye;c.beginPath();c.arc(-10,-46,4.5,0,7);c.arc(10,-46,4.5,0,7);c.fill();
 if(hurt){c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.arc(0,-38,42,0,7);c.fill()}
 c.restore();
}

const RIM=['#ff7a9a','#ffd94a','#7ae0c8','#8fe3ff','#c9a8ff'];
function shard(c,x,y,sz,rot,i){c.save();c.translate(x,y);c.rotate(rot);
 const cg=c.createLinearGradient(-sz,0,sz,0);cg.addColorStop(0,'#14142a');cg.addColorStop(.5,'#3a3a5e');cg.addColorStop(1,'#0c0c1c');
 c.fillStyle=cg;c.beginPath();c.moveTo(0,-sz*1.7);c.lineTo(sz*.6,0);c.lineTo(0,sz*1.7);c.lineTo(-sz*.6,0);c.closePath();c.fill();
 c.strokeStyle=RIM[i%5];c.lineWidth=1.7;c.stroke();c.restore()}
function core(c,x,y,r,t){const gr=c.createRadialGradient(x,y,2,x,y,r*3.4);
 gr.addColorStop(0,'#fff');gr.addColorStop(.35,'rgba(220,220,255,.8)');gr.addColorStop(1,'rgba(120,120,255,0)');
 c.fillStyle=gr;c.beginPath();c.arc(x,y,r*3.4,0,7);c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(x,y,r+Math.sin(t/300)*1.4,0,7);c.fill();
 c.fillStyle='#14142a';c.beginPath();c.arc(x,y,r*.45,0,7);c.fill()}
function drawPrism(c,kind,x,y,s,t,atk,hurt){
 c.save();c.translate(x+(atk>0?-Math.sin((1-atk)*Math.PI)*30:0),y);c.scale(s,s);
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,66,64,11,0,0,7);c.fill();
 const cy=-46;
 if(kind==='boss'){core(c,0,cy,16,t);
  for(let i=0;i<34;i++){const a=t/1400+i/34*6.28,r=88+Math.sin(t/600+i)*20;
   shard(c,Math.cos(a)*r,cy+Math.sin(a)*r*.8,12+((i*29)%18),a+t/900,i)}}
 else if(kind==='shardling'){const bob=Math.sin(t/500)*10;
  shard(c,0,cy+bob,28,Math.sin(t/700)*.3,2);core(c,0,cy+bob,8,t);
  for(let i=0;i<4;i++){const a=t/900+i/4*6.28;shard(c,Math.cos(a)*56,cy+bob+Math.sin(a)*44,8,a,i)}}
 else if(kind==='twin'){for(let q=0;q<2;q++){const a=t/1100+q*Math.PI;
   const px=Math.cos(a)*52,py=cy+Math.sin(a)*34;core(c,px,py,10,t);
   for(let i=0;i<10;i++){const b=t/1300+i/10*6.28,r=40+Math.sin(t/500+i)*8;
    shard(c,px+Math.cos(b)*r,py+Math.sin(b)*r*.8,8+((i*17)%9),b,i+q*3)}}}
 else if(kind==='ring'){core(c,0,cy-40,12,t);
  for(let i=0;i<18;i++){const a=t/700+i/18*6.28;shard(c,Math.cos(a)*92,cy+30+Math.sin(a)*26,12,a+1.57,i)}
  for(let i=0;i<9;i++){const a=-t/1000+i/9*6.28;shard(c,Math.cos(a)*56,cy-2+Math.sin(a)*17,8,a+1.57,i+2)}}
 else if(kind==='needle'){for(let i=0;i<36;i++){const p=i/36;
   shard(c,Math.sin(t/900+p*6.28)*104,cy+Math.sin(t/650+p*12.5)*64,6,Math.cos(t/900+p*6.28)*1.2,i)}}
 else if(kind==='monolith'){const bob=Math.sin(t/900)*6;
  shard(c,0,cy+bob,52,Math.sin(t/1200)*.12,1);
  c.strokeStyle='#8fe3ff';c.lineWidth=2;c.globalAlpha=.85;
  c.beginPath();c.moveTo(-7,cy-62+bob);c.lineTo(9,cy-18+bob);c.lineTo(-12,cy+26+bob);c.lineTo(5,cy+70+bob);c.stroke();
  c.globalAlpha=1;core(c,0,cy+bob,10,t);
  for(let i=0;i<8;i++){const a=t/1500+i/8*6.28;shard(c,Math.cos(a)*88,cy+bob+Math.sin(a)*68,9,a,i)}}
 else{const px=Math.sin(t/620)*60,py=cy+Math.sin(t/430)*34;
  for(let i=12;i>0;i--)shard(c,px-Math.cos(t/620)*i*12,py+Math.sin(t/430-i*.3)*i*3,12-i*.65,t/500+i,i);
  core(c,px,py,12,t)}
 if(hurt){c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3;c.beginPath();c.arc(0,cy,58,0,7);c.stroke()}
 c.restore();
}
const SPECIES=['shardling','twin','ring','needle','monolith','comet'];
const WNAME=['Shardling','Twin Prism','Ring Wraith','Needle Swarm','Monolith','Comet Prism'];
/* per-realm species weight [shardling,twin,ring,needle,monolith,comet]; realms without an entry keep the old rotation */
const WGT=[null,[3,1,1,2,2,1]];
function pickFoe(i,r,n){if(!WGT[r])return (i+r)%6;const w=WGT[r];
 let x=(i*7+(n||0)*13+(r+1)*3)%w.reduce((a,b)=>a+b,0);
 for(let k=0;k<6;k++){if(x<w[k])return k;x-=w[k]}return 0}
show=function(res,msg){
 anim++;const id=anim;
 const TW=window.__towerFloor||0;window.__towerFloor=0;
 const old=document.getElementById('fsbattle');if(old)old.remove();
 const wrap=document.createElement('div');wrap.id='fsbattle';
 wrap.style.cssText='position:fixed;inset:0;z-index:60;background:#000';
 wrap.innerHTML=`<canvas style="position:relative;z-index:1;width:100%;height:100%;display:block"></canvas>
 <div style="position:absolute;z-index:2;right:14px;bottom:18px;display:flex;gap:10px">
 <button id="fsSpeed" style="width:52px;height:52px;border-radius:50%;background:#2c2138;color:#ffe9b0;border:2px solid #c9a44a;font-size:17px">x1</button>
</div>
 <div id="end" style="position:absolute;z-index:2;left:0;right:0;bottom:84px;text-align:center;color:#ffe9b0"></div>`;
 document.body.append(wrap);
 /* Three.js fire: hellish stages (Hard / late realms) or ultra Kai aura */
 const kai=(S.kais||[]).find(k=>k.id===S.kaiEq);
 const KAI_PAL=[[0xff3d00,0xff9100,0xfff3b0],[0x1565c0,0x4fc3f7,0xe1f5fe],[0x2e7d32,0x9ccc65,0xf1f8e9],[0x6a1b9a,0xba68c8,0xf3e5f5],[0x37474f,0x90a4ae,0xffffff],[0x5e17eb,0xb45ae0,0xf3d9ff]];
 const isBoss=(res.foes||[]).some(f=>f.boss);
 const done=(S.done[S.hard][S.realm]||0);
 /* fire scaling: tower torches glow gold, boss stages light early, grows per realm + stages cleared */
 let fireI=0;
 if(TW)fireI=.55+Math.min(.6,TW*.01);
 else{
  if(isBoss)fireI=.78+S.realm*.09;
  if(S.realm>=5||S.hard)fireI=Math.max(fireI,.45+S.realm*.09+done*.012+(S.hard?.25:0));
  if(S.realm>=8)fireI=Math.max(fireI,.85+done*.02);
 }
 if(kai&&kai.r>=3)fireI=Math.max(fireI,.4+kai.r*.14);
 fireI=Math.min(1.9,fireI);
 window.__fireOn=fireI>0;
 if(window.__fireOn&&window.startFire){
  const pal=(kai&&kai.r>=3)?KAI_PAL[kai.set%6]:(TW?[0xffb03a,0xffd94a,0xfff3b0]:(S.realm>=7?[0x5e17eb,0xb45ae0,0xf3d9ff]:[0xff3d00,0xff9100,0xfff3b0]));
  window.__stopFire=startFire(wrap,pal,fireI);
  const fg=document.createElement('div');
  fg.style.cssText='position:absolute;left:0;right:0;bottom:-12%;height:46%;z-index:3;pointer-events:none;opacity:.9';
  wrap.appendChild(fg);
  const stopFg=startFire(fg,pal,fireI*.85);
  const prevStop=window.__stopFire;
  window.__stopFire=()=>{prevStop();stopFg();fg.remove()};
 }
 const cv=wrap.querySelector('canvas'),c=cv.getContext('2d');
 let speed=window.__speed||1,skipped=false;
 const spb=wrap.querySelector('#fsSpeed');spb.textContent='x'+speed;spb.onclick=e=>{speed=speed===1?2:1;window.__speed=speed;e.target.textContent='x'+speed};
 const ev=res.ev||[],foes=res.foes||[];
 const waves=[...new Set(foes.map(f=>f.w||1))].sort();
 /* timeline: intro banner, per wave: walk-in, events paced, banner */
 const steps=[];
 steps.push({type:'banner',text:(window.__stageLabel||'STAGE').toUpperCase(),dur:1100});
 let curWave=null;
 for(const e of ev){
  const w=foes[e.n]?foes[e.n].w||1:1;
  if(w!==curWave){curWave=w;if(waves.length>1)steps.push({type:'banner',text:'WAVE '+w+' / '+waves.length,dur:1300,wave:w})}
  steps.push({type:'ev',e,dur:620});
 }
 steps.push({type:'end',dur:900});
 let si=0,stepStart=performance.now(),combo=0,lastHeroAtk=-9;
 const parts=[],nums=[];let bubble=null,bubbleT=0;
 const heroMax=stats().hp;
 function foeHpAt(idx,upto){let f=1;for(let i=0;i<=upto&&i<ev.length;i++)if(ev[i].n===idx)f=ev[i].fh;return f}
 function heroHpAt(upto){let f=1;for(let i=0;i<=upto&&i<ev.length;i++)f=ev[i].hp;return f}
 function evIndexAt(stepIdx){let n=-1;for(let i=0;i<=stepIdx;i++)if(steps[i].type==='ev')n++;return n}
 function frame(now){
  if(id!==anim){wrap.remove();return}
  const W=cv.width=wrap.clientWidth*devicePixelRatio,H=cv.height=wrap.clientHeight*devicePixelRatio;
  c.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  const w=wrap.clientWidth,h=wrap.clientHeight;
  let step=steps[si];if(!step)step=steps[steps.length-1];
  let p=(now-stepStart)/(step.dur/speed);
  if(skipped)p=99;
  while(p>=1&&si<steps.length-1){si++;stepStart=now;step=steps[si];p=0;
   if(step.type==='ev'){const e=step.e;
    if(e.me){combo++;lastHeroAtk=now;if(combo%4===0){bubble=LINES[R(LINES.length)];bubbleT=now}}
    else if(Math.random()<.3){bubble=MLINES[R(MLINES.length)];bubbleT=now}
    const tx=e.me?w*.72:w*.26,ty=h*.58;
    nums.push({x:tx+(Math.random()-.5)*40,y:ty-120,text:(e.c?'CRITICAL!! ':'')+fmt(e.v),crit:e.c,t:now});
    for(let i=0;i<Math.round((e.c?40:22)*(0.7+Math.min(1,Math.log10(1+(typeof power==='function'?power():215))/5)));i++)parts.push({x:tx,y:ty-60,vx:(Math.random()-.5)*7,vy:-Math.random()*6,g:.25,life:1,col:e.c?'#ffd94a':'#ffb03a'});
    beep(e.c?1200:700,.08);
   }
   if(step.type==='end'){finish()}
  }
  if(step.type==='end'&&p>=1)finish();
  const ei=evIndexAt(si);
  const curW=step.wave||(ei>=0&&foes[ev[ei].n]?foes[ev[ei].n].w||1:1);
  const pal=TW?TOWER_PAL:(PAL[S.realm]||PAL[0]);
  const sc=TW?Object.assign({},SCENE_DEF,TOWER_SCENE):Object.assign({},SCENE_DEF,SCENE[S.realm]||{});
  const g=c.createLinearGradient(0,0,0,h);if(window.__fireOn){g.addColorStop(0,'rgba(8,4,10,.55)');g.addColorStop(.55,'rgba(20,6,8,.22)');g.addColorStop(1,'rgba(30,8,4,.08)')}else{g.addColorStop(0,'#08141a');g.addColorStop(.55,pal[0]);g.addColorStop(1,pal[1])}
  c.fillStyle=g;c.fillRect(0,0,w,h);
  /* jagged crystal mountains */
  for(let layer=0;layer<2;layer++){c.fillStyle=layer?sc.hill1:sc.hill2;
   c.beginPath();c.moveTo(0,h*.72);
   for(let x=0;x<=w;x+=w/9){const peak=h*(.28+((x*7+layer*131)%40)/130);c.lineTo(x+w/18,peak);c.lineTo(x+w/9,h*.72)}
   c.lineTo(w,h);c.lineTo(0,h);c.fill()}
  c.fillStyle=TW?'#ffcf4a':'#f4ead0';c.beginPath();c.arc(w*.82,h*.13,TW?22:26,0,7);c.fill();
  c.fillStyle=TW?'rgba(255,207,74,.20)':'rgba(244,234,208,.18)';c.beginPath();c.arc(w*.82,h*.13,44,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<70;i++){c.globalAlpha=.25+((i*37)%60)/90;c.fillRect((i*131)%w,(i*83)%(h*.5),2,2)}c.globalAlpha=1;
  /* distant silhouettes: Glasswood grows faceted glass conifers, other realms keep ruins */
  const silh=[[.06,.34,.07],[.16,.46,.05],[.58,.4,.06],[.7,.3,.08],[.9,.44,.05]];
  if(sc.trees){c.fillStyle=sc.sil;
   silh.forEach(r=>{const x=w*r[0],bw=w*r[2],top=h*(.72-r[1]),base=h*.72;
    c.beginPath();c.moveTo(x+bw/2,top);c.lineTo(x+bw,base);c.lineTo(x,base);c.closePath();c.fill();
    c.fillStyle=sc.facet;c.beginPath();c.moveTo(x+bw/2,top);c.lineTo(x+bw/2,base);c.lineTo(x,base);c.closePath();c.fill();
    c.fillStyle=sc.sil;c.fillRect(x+bw*.38,base,bw*.24,h*.03)})}
  else if(sc.pillars){c.fillStyle=sc.sil;
   silh.forEach(r=>{const x=w*r[0],bw=w*r[2],top=h*(.72-r[1]*1.15),base=h*.72;
    c.fillRect(x,top,bw,base-top);
    c.fillRect(x-bw*.2,top,bw*1.4,h*.026);
    c.fillRect(x-bw*.16,base-h*.02,bw*1.32,h*.02);
    c.fillStyle=sc.win;c.fillRect(x+bw*.32,top+h*.07,Math.max(3,bw*.36),h*.045);
    c.fillStyle=sc.sil})}
  else{c.fillStyle=sc.sil;
   silh.forEach(r=>{
    c.fillRect(w*r[0],h*(.72-r[1]),w*r[2],h*r[1]);
    c.beginPath();c.moveTo(w*r[0],h*(.72-r[1]));c.lineTo(w*(r[0]+r[2]/2),h*(.66-r[1]));c.lineTo(w*(r[0]+r[2]),h*(.72-r[1]));c.fill();
    c.fillStyle=sc.win;c.fillRect(w*(r[0]+r[2]*.3),h*(.72-r[1]*.7),4,6);c.fillStyle=sc.sil})}
  /* mist bands */
  for(let i=0;i<3;i++){const mg=c.createLinearGradient(0,h*(.58+i*.07),0,h*(.66+i*.07));
   mg.addColorStop(0,'rgba(190,225,235,0)');mg.addColorStop(.5,sc.mist);mg.addColorStop(1,'rgba(190,225,235,0)');
   c.fillStyle=mg;c.fillRect(0,h*(.58+i*.07),w,h*.08)}
  c.fillStyle=sc.haze;c.fillRect(0,h*.72,w,h*.28);
  /* foreground: Glasswood shards of fallen glass, other realms grass */
  if(sc.shards){c.fillStyle=sc.fore;
   for(let i=0;i<34;i++){const gx=(i*83)%w,gh=12+((i*37)%30),gw=5+((i*13)%7);
    c.beginPath();c.moveTo(gx,h);c.lineTo(gx+gw/2,h-gh);c.lineTo(gx+gw,h);c.closePath();c.fill();
    c.strokeStyle='rgba(170,245,240,.3)';c.lineWidth=1;c.stroke()}}
  else{c.strokeStyle=sc.fore;c.lineWidth=3;
   for(let i=0;i<46;i++){const gx=(i*83)%w,gh=14+((i*37)%26);
    c.beginPath();c.moveTo(gx,h);c.quadraticCurveTo(gx+4,h-gh*.6,gx+((i%5)-2)*4,h-gh);c.stroke()}}
  c.strokeStyle='rgba(255,255,255,.10)';for(let i=0;i<6;i++){c.beginPath();c.moveTo(0,h*.76+i*h*.04);c.lineTo(w,h*.74+i*h*.045);c.stroke()}
  c.fillStyle=pal[2];for(let i=0;i<26;i++){const x=(i*97+now/40)%w,y=h*.15+(i*53)%(h*.5);c.globalAlpha=.35;c.fillRect(x,y,2,2)}
  c.globalAlpha=1;
  const ground=h*.74,heroX=w*.24;
  const walkP=step.type==='banner'&&(step.wave||waves.length===1)?Math.min(1,p):1;
  const heroAtk=step.type==='ev'&&step.e.me?p:0;
  const intensity=Math.min(1,Math.log10(1+(typeof power==='function'?power():215))/5);
  const dash=heroAtk>0?Math.sin(Math.min(1,heroAtk*1.15)*Math.PI)*w*(.22+intensity*.16):0;
  const heroHurt=step.type==='ev'&&!step.e.me&&p<.5;
  /* extravagant Kai aura */
  const _kai=(S.kais||[]).find(k=>k.id===S.kaiEq);
  if(_kai){const KC=['#ff7a2a','#4fc3f7','#9ccc65','#ba68c8','#b0bec5','#b45ae0'][_kai.set%6];
   const inten=.55+_kai.r*.22,ax=heroX+dash,ay=ground-84;
   c.save();c.globalCompositeOperation='lighter';
   for(let ring=0;ring<3;ring++){c.strokeStyle=KC;c.globalAlpha=.5-ring*.13;
    c.lineWidth=3-ring*.6;c.beginPath();
    c.ellipse(ax,ground-4,64*inten+ring*16+Math.sin(now/300+ring)*5,15*inten+ring*4,0,0,7);c.stroke()}
   for(let i=0;i<26;i++){const ph=(now/900+i/26)%1;
    const px=ax+Math.sin(i*2.4+now/500)*(34+ph*30)*inten;
    const py=ground-ph*190*inten;
    c.globalAlpha=(1-ph)*.85;c.fillStyle=KC;
    c.beginPath();c.arc(px,py,2.6-ph*1.4,0,7);c.fill()}
   const ag2=c.createRadialGradient(ax,ay,4,ax,ay,120*inten);
   ag2.addColorStop(0,KC+'55');ag2.addColorStop(1,'transparent');
   c.globalAlpha=.8;c.fillStyle=ag2;c.beginPath();c.arc(ax,ay,120*inten,0,7);c.fill();
   c.restore()}
  const heroScale=Math.min(1.75,w/260);
  drawKnight(c,heroX+dash,ground,heroScale,now,heroAtk,heroHurt);
  /* companion: tiny hooded copy trailing behind, no sword,
     particle-explosion attack every few seconds */
  const _comp=window.equippedCompanion?equippedCompanion():null;
  if(_comp){
   const compAtk=(now%2800)<420?Math.sin((now%2800)/420*Math.PI):0;
   drawKnight(c,heroX+dash*.55-66,ground,heroScale*.34,now+700,0,false,
    {cloak:_comp.color,noSword:true});
   if(step.type==='ev'&&now-(window.__compBurst||0)>2800){
    window.__compBurst=now;
    for(let i=0;i<36;i++)parts.push({x:w*.72,y:h*.58-60,
     vx:(Math.random()-.5)*9,vy:-Math.random()*7,g:.25,life:1,col:_comp.color});
    nums.push({x:w*.72,y:h*.58-150,text:'✦ '+_comp.name,crit:false,t:now});
    beep(1320,.12);
   }
  }
  /* hero HP */
  const hh=heroHpAt(ei);
  c.fillStyle='rgba(0,0,0,.55)';c.fillRect(heroX-70,ground-196,140,15);
  c.fillStyle='#5ac46a';c.fillRect(heroX-69,ground-195,138*Math.max(0,hh),13);
  c.fillStyle='#fff';c.font='bold 12px sans-serif';c.textAlign='center';
  c.fillText(fmt(Math.max(0,heroMax*hh))+' / '+fmt(heroMax),heroX,ground-184);
  c.fillStyle='#ffe9b0';c.font='bold 15px sans-serif';c.textAlign='left';
  c.fillText('Lv '+S.lv+'  Power '+fmt(power()),14,28);
  c.fillStyle='rgba(0,0,0,.55)';c.fillRect(14,36,170,10);
  c.fillStyle='#7ae08a';c.fillRect(15,37,168*Math.min(1,S.xp/need()),8);
  c.fillStyle='#dff5e2';c.font='bold 9px sans-serif';
  c.fillText('EXP '+fmt(S.xp)+' / '+fmt(need()),18,44);
  c.fillText((window.__stageLabel||'Stage')+(waves.length>1?' · Wave '+curW+'/'+waves.length:''),14,h-18);
  if(combo>1){c.fillStyle='#ff8a3a';c.font='italic bold 30px sans-serif';c.fillText(combo+' Combo !!!',16,h*.42)}
  /* monsters of current wave */
  const waveFoes=foes.map((f,i)=>({f,i})).filter(x=>(x.f.w||1)===curW);
  waveFoes.forEach((x,k)=>{
   const fh=foeHpAt(x.i,ei);if(fh<=0&&step.type!=='banner')return;
   const mx=Math.min(w-90,w*.72+(k-(waveFoes.length-1)/2)*86)+(1-walkP)*w*.3;
   const atk=step.type==='ev'&&!step.e.me&&step.e.n===x.i?p:0;
   const hurt=step.type==='ev'&&step.e.me&&step.e.n===x.i&&p<.5;
   drawPrism(c,x.f.boss?'boss':SPECIES[TW?((x.i+TW)%6):pickFoe(x.i,S.realm,window.__stageN||0)],mx,ground,(x.f.boss?1.5:1.25)*Math.min(1.2,w/340),now,atk,hurt);
   c.fillStyle='rgba(0,0,0,.55)';c.fillRect(mx-52,ground-196,104,13);
   c.fillStyle='#5ac46a';c.fillRect(mx-51,ground-195,102*Math.max(0,fh),11);
   c.fillStyle='#fff';c.font='bold 11px sans-serif';c.textAlign='center';
   c.fillText(fmt(Math.max(0,x.f.hp*fh))+' / '+fmt(x.f.hp),mx,ground-185);
  });
  /* particles + numbers */
  for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;q.life-=.03;
   if(q.life<=0){parts.splice(i,1);continue}c.globalAlpha=q.life;c.fillStyle=q.col;c.beginPath();c.arc(q.x,q.y,3.4,0,7);c.fill()}
  c.globalAlpha=1;
  for(let i=nums.length-1;i>=0;i--){const q=nums[i],age=(now-q.t)/950;
   if(age>1){nums.splice(i,1);continue}
   c.globalAlpha=1-age;c.font='italic bold '+(q.crit?34:25)+'px sans-serif';c.textAlign='center';
   c.lineWidth=5;c.strokeStyle='#3a1408';c.strokeText(q.text,q.x,q.y-age*56);
   c.fillStyle=q.crit?'#ffd94a':'#fff2d8';c.fillText(q.text,q.x,q.y-age*56)}
  c.globalAlpha=1;
  if(bubble&&now-bubbleT<1700){c.fillStyle='rgba(255,255,255,.92)';
   c.font='15px sans-serif';const bw=Math.min(w*.62,c.measureText(bubble).width+36);
   c.beginPath();c.roundRect(heroX+44,ground-268,bw,34,16);c.fill();
   c.fillStyle='#222';c.font='15px sans-serif';c.textAlign='center';c.fillText(bubble,heroX+44+bw/2,ground-246)}
  if(step.type==='banner'){
   c.fillStyle='rgba(0,0,0,'+(0.45*Math.sin(Math.min(1,p)*Math.PI))+')';c.fillRect(0,0,w,h);
   c.save();c.translate(w/2,h*.4);const sc=.8+Math.min(1,p*2)*.2;c.scale(sc,sc);
   c.textAlign='center';
   /* fit: shrink font until text fits screen, wrap to 2 lines if still long */
   let fs=30;c.font='bold '+fs+'px serif';
   while(fs>15&&c.measureText(step.text).width>w-56){fs-=1;c.font='bold '+fs+'px serif'}
   let lines=[step.text];
   if(c.measureText(step.text).width>w-56){
    const parts=step.text.split(' \u00b7 ');
    if(parts.length>1)lines=[parts.slice(0,-1).join(' \u00b7 '),parts[parts.length-1]];
    else{const words=step.text.split(' ');let a='',b='';
     for(const wd of words){if(c.measureText(a+' '+wd).width<=w-56||!a)a=(a?a+' ':'')+wd;else b=(b?b+' ':'')+wd}
     lines=b?[a,b]:[a]}
   }
   const tw=Math.max(...lines.map(t=>c.measureText(t).width));
   const bw2=Math.min(w-16,Math.max(260,tw+56)),bh=lines.length>1?86:60;
   c.fillStyle='#2c1a10';c.strokeStyle='#c9a44a';c.lineWidth=2;
   c.beginPath();c.roundRect(-bw2/2,-bh/2,bw2,bh,10);c.fill();c.stroke();
   c.fillStyle='#ffe9b0';
   lines.forEach((t,i)=>c.fillText(t,0,lines.length>1?(i?fs*.72:-fs*.28):11,Math.max(40,bw2-40)));
   c.restore();
  }
  if(!finished&&(si<steps.length-1||p<1))requestAnimationFrame(frame);
 }
 let finished=false;
 function parseLoot(m){const t={w:{},got:{},extra:[]};
  for(const part of String(m).split(', ')){const p=part.trim();if(!p)continue;
   let mm=p.match(/^([\d.]+[KMB]?) (gold|EXP|ore|embers?)$/i);
   if(mm){t.w[{gold:'gold',exp:'xp',ore:'ore',ember:'ember',embers:'ember'}[mm[2].toLowerCase()]]=mm[1];continue}
   mm=p.match(/^(.+) x(\d+)$/);
   if(mm){const key=Object.keys(MATS).find(k=>MATS[k][0]===mm[1]);if(key){t.got[key]=+mm[2];continue}}
   t.extra.push(p)}
  return t}
 function finish(){if(finished)return;finished=true;
  const e=wrap.querySelector('#end');if(!e)return;
  if(res.win){const stars=heroHpAt(ev.length-1)>.7?3:heroHpAt(ev.length-1)>.35?2:1;
   e.innerHTML=`<div style="position:relative;background:linear-gradient(180deg,rgba(38,26,54,.96),rgba(16,10,26,.96));border:2px solid #c9a44a;outline:1px solid rgba(255,233,176,.35);outline-offset:-7px;border-radius:18px;padding:22px 16px 16px;margin:0 22px;box-shadow:0 12px 40px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,233,176,.25)">
   <div style="position:absolute;top:-17px;left:50%;transform:translateX(-50%);background:linear-gradient(180deg,#3a2a18,#241708);border:2px solid #c9a44a;border-radius:999px;padding:5px 22px;font-family:serif;font-weight:bold;letter-spacing:1px;color:#ffe9b0;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.6)">${window.__stageLabel||'Stage'}</div>
   <div style="font-size:34px;color:#ffd94a">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
   <h3 style="margin:4px">${stars===3?'PERFECT':'Victory'}</h3>${window.lootGrid?lootGrid(parseLoot(msg)):'<p>'+msg+'</p>'}
   <div style="display:flex;gap:10px;justify-content:center">${btn('close','Main',true)}${window.__autoNext?btn('nextstage',TW?'Next Floor':'Next Stage',true,'go'):''}</div>${window.__autoNext?'<p id="autonext" style="color:#ffe9b0">Next '+(TW?'floor':'stage')+' in '+(TW?5:10)+'s - tap Main to stay</p>':''}</div>`;
   [523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.22),i*110));
  }else{window.__autoNext=null;
   e.innerHTML=`<div style="position:relative;background:linear-gradient(180deg,rgba(56,22,26,.96),rgba(26,10,14,.96));border:2px solid #b5443a;outline:1px solid rgba(255,190,170,.3);outline-offset:-7px;border-radius:18px;padding:22px 16px 16px;margin:0 22px;box-shadow:0 12px 40px rgba(0,0,0,.65)">
   <div style="position:absolute;top:-17px;left:50%;transform:translateX(-50%);background:linear-gradient(180deg,#3a2a18,#241708);border:2px solid #c9a44a;border-radius:999px;padding:5px 22px;font-family:serif;font-weight:bold;letter-spacing:1px;color:#ffe9b0;white-space:nowrap">${window.__stageLabel||'Stage'}</div>
   <h3 style="margin:4px">Defeated</h3><p>${TW?'The floor holds. Grow stronger, then climb again.':'Regroup and try again.'}</p>
   <div style="display:flex;gap:10px;justify-content:center">${btn('close','Main',true)}</div></div>`;
   return}
  const close=e.querySelector('[data-a="close"]');
  let autoT=null;
  if(close)close.onclick=()=>{if(autoT)clearInterval(autoT);window.__autoNext=null;wrap.remove();A.close()};
  const nb=e.querySelector('[data-a="nextstage"]');
  if(nb)nb.onclick=()=>{if(autoT)clearInterval(autoT);const cb=window.__autoNext;window.__autoNext=null;wrap.remove();if(cb)cb()};
  if(res.win&&window.__autoNext){let left=TW?5:10;const cb=window.__autoNext;
   autoT=setInterval(()=>{left--;const an=e.querySelector('#autonext');
    if(an)an.textContent='Next '+(TW?'floor':'stage')+' in '+left+'s - tap Main to stay';
    if(left<=0){clearInterval(autoT);window.__autoNext=null;wrap.remove();cb()}},1000)}
 }
 requestAnimationFrame(frame);
};
show.skip=null;
/* stage detail: right-side parchment panel like NC */
const SHAPES=['M17 3 L29 14 L24 30 L10 30 L5 14 Z','M17 3 Q30 14 26 26 Q17 33 8 26 Q4 14 17 3','M6 28 L14 6 L22 18 L28 8 L28 28 Z','M17 4 a13 13 0 1 0 .1 0 M17 11 a6 6 0 1 0 .1 0','M8 6 h18 v18 h-18 Z M13 11 h8 v8 h-8 Z','M17 3 L21 13 L32 14 L23 21 L26 32 L17 25 L8 32 L11 21 L2 14 L13 13 Z'];
const HUES=['#ff9a52','#8fe3ff','#a6d977','#e8c87a','#9fb0c8','#c9a8ff','#ff7a9a','#7ae0c8'];
function matIcon(m,size){let h=0;for(const ch of m)h=(h*31+ch.charCodeAt(0))>>>0;size=size||36;
 return `<svg viewBox="0 0 34 34" width="${size}" height="${size}"><path d="${SHAPES[h%6]}" fill="${HUES[h%8]}" stroke="#2a1f14" stroke-width="1.5"/></svg>`}
A.stage=x=>{const n=+x,r=S.realm,h=S.hard;if(!canFight(r,n,h))return;book();
 const foes=stageFoes(r,n,h),mine=power(),req=requiredCP(foes),p=Math.round(winRate(foes)*100),
 old=won(r,n,h),met=mine>=req,ok=S.stam>=CONFIG.stageCost;
 const mons=foes.map((f,i)=>`<div style="background:#241a30;border:2px solid ${f.boss?'#e0483a':'#55452c'};border-radius:8px;padding:5px;text-align:center;color:#ffe9b0"><small>${WNAME[pickFoe(i,r,n)]}${f.boss?' BOSS':''}</small><br><small>W${f.w}</small></div>`).join('');
 const drops=dropsAt(stageL(r,n,h)).map(m=>
  `<button data-a="acq:${m}" style="background:#3a2450;border:2px solid #7a4a9e;border-radius:8px;padding:6px;color:#ffe9b0">${matIcon(m)}<br><small style="font-size:10px;line-height:1.1;display:block">${MATS[m][0]}</small><small>${Math.round(MATS[m][3]*100)}%</small></button>`).join('');
 modal(`<div style="position:fixed;top:calc(148px + env(safe-area-inset-top));right:0;bottom:calc(104px + env(safe-area-inset-bottom));width:min(78vw,340px);border-radius:14px 0 0 14px;border:2px solid #c9a44a;border-right:none;background:linear-gradient(180deg,#f2e3c2,#e2cda0);color:#4a3418;padding:18px 14px;overflow:auto;box-shadow:-8px 0 30px rgba(0,0,0,.6)">
 <h3 style="text-align:center;letter-spacing:2px">STAGE ${globalStage(r,n)}${h?' HARD':''}</h3>
 <p style="text-align:center"><small>${REALMS[r]}</small></p>
 <p style="text-align:center">My CP <b style="color:${met?'#2a8a2a':'#c02a2a'}">${fmt(mine)}</b><br>Required CP <b>${fmt(req)}</b> · Win ${p}%</p>
 <h4 style="text-align:center">— Monsters —</h4>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${mons}</div>
 <h4 style="text-align:center">— Rewards —</h4>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${drops||'<p>No materials</p>'}</div>
 <p style="text-align:center">EXP +${fmt((30+stageL(r,n,h)*9)*(h?CONFIG.hardReward:1))} · AP ${CONFIG.stageCost}</p>
 <button data-a="fight:${n}" ${ok?'':'disabled'} style="width:100%;padding:15px;font-size:19px;font-weight:bold;letter-spacing:3px;background:linear-gradient(180deg,#ffe9a0,#f0b94a);border:none;border-radius:8px;color:#4a2c08">ENTER</button>
 <div style="display:flex;gap:8px;margin-top:8px">
 <button data-a="multi:${n}.r" ${ok&&old?'':'disabled'} style="flex:1;padding:12px;background:#2c2138;color:#ffe9b0;border:1px solid #6a5230;border-radius:8px">Repeat</button>
 <button data-a="multi:${n}.s" ${ok&&old&&met?'':'disabled'} style="flex:1;padding:12px;background:#2c2138;color:#ffe9b0;border:1px solid #6a5230;border-radius:8px">Sweep</button>
 <button data-a="close" style="flex:1;padding:12px;background:#2c2138;color:#ffe9b0;border:1px solid #6a5230;border-radius:8px">Close</button></div>
 <p><small>${!old?'Sweep, Repeat and Skip unlock after your first win.':!met?'Sweep needs the required CP.':'Sweep is available.'}</small></p></div>`)};
render();
})();
