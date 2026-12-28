'use strict';
/* BALANCE: tune everything here */
const CONFIG={
 maxLevel:999, growth:1.012,           // power curve per level (big numbers)
 expBase:50, expStep:25,               // EXP to next level = base + lv*step
 levelRefill:false, stamina:120, staminaRegenSec:180, stageCost:5,
 patrolHours:12, patrolGoldPerHour:200, patrolExpPerHour:50,
 hardPower:1.7, hardReward:2,
 craftGold:150, craftOre:5, summonCost:100, pity:30,
 synGold:[20000,200000,1000000,20000000], synTime:[30,60,120,1200], // synthesis: gold and seconds by input rarity
 upgradeRate:[100,95,90,80,70,60,50,42,35,28,22,17,13,10,8],
 randomGear:.55, ease:.8, easeStep:.025, bossMult:1.18, wallMult:1.85,
 rarityOdds:[60,27,9,3,1], rarityMult:[1,1.5,2.3,3.5,5.5,8.5,13,20],
 arenaTries:5
};
const KEY='embercrown.v1';
const REALMS=['Cinderfen','Glasswood','Saltspire','Hollow Orchard','Ironmere','Stormbarrow','Pale Reliquary','Voidshore','The Ember Throne','Crownfall'],ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const SLOTS=['weapon','armor','ring','necklace','belt'],STAT={weapon:'atk',armor:'hp',ring:'crit',necklace:'spd',belt:'def'};
const RAR=['Common','Fine','Rare','Mythic','Sovereign','Azure','Celestine','Crownlight'],COL=['#999','#4a8cff','#e0a72e','#b455e8','#ff4438','#38bdf8','#7dd3fc','#e0f2fe'];
const NAMES={weapon:'Brand',armor:'Carapace',ring:'Loop',necklace:'Torque',belt:'Girdle'};
const PETS=[['Sootling','atk'],['Mossback','hp'],['Glimmoth','crit'],['Pebblet','def'],['Zephling','spd'],['Coalhound','atk'],['Tidewyrm','hp'],['Sunstag','atk']];
const ICON={weapon:'M6 28L24 4l6-1-1 6L11 31M5 22l10 10',armor:'M8 6l9 4 9-4 4 9-5 3v13H9V18l-5-3z',ring:'M17 12a10 10 0 1 0 .1 0M13 8l4-5 4 5-4 4z',necklace:'M5 4q2 20 12 20T29 4M17 24l-4 4 4 5 4-5z',belt:'M2 12h30v10H2zM12 9h10v16H12z'};
const $=id=>document.getElementById(id),R=n=>Math.floor(Math.random()*n),today=()=>new Date().toDateString();
const fmt=n=>{n=Math.floor(n);const u=['','K','M','B','T','Q'];let i=0;while(n>=1000&&i<5){n/=1000;i++}return i?n.toFixed(2)+u[i]:''+n};
const durS=s=>s<60?s+'s':s<3600?(s/60)+'m':(s/3600)+'h';
const mmss=s=>s<3600?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
let svg=s=>`<svg viewBox="0 0 34 34" aria-hidden="true"><path d="${ICON[s]}"/></svg>`;
const fresh=()=>({lv:1,xp:0,gold:1000,ore:40,ember:150,stam:CONFIG.stamina,stamT:Date.now(),patrolT:Date.now()-72e5,daily:'',pts:0,al:{hp:0,atk:0,def:0,spd:0,crit:0},inv:[],eq:{},pets:{},nid:1,pity:0,done:[Array(10).fill(0),Array(10).fill(0)],realmUnlocked:[true],realm:0,hard:0,tower:0,rank:0,main:0,q:{day:'',n:{},got:{},arena:0},mute:false});
let S=fresh(),tab='home',sub='craft',anim=0;
function valid(o){return o&&typeof o.lv==='number'&&Array.isArray(o.inv)&&o.al&&o.q&&Array.isArray(o.done)}
try{const o=JSON.parse(localStorage.getItem(KEY));if(valid(o))S={...fresh(),...o}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
/* sound */
let ac;function beep(f,d=.08,type='triangle'){if(S.mute)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.07,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function toast(t){const e=$('toast');if(!e)return;e.textContent=t;clearTimeout(toast.t);toast.t=setTimeout(()=>e.textContent='',1800)}
function shake(){const b=$('view');if(!b)return;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}
function fly(){if(!document.body.animate)return;for(let i=0;i<8;i++){const p=document.createElement('div');p.className='fly';document.body.append(p);p.style.left='50%';p.style.top='60%';p.animate([{transform:`translate(${R(120)-60}px,${R(80)-40}px)`},{transform:`translate(${-innerWidth/4}px,${-innerHeight*.55}px)`}],{duration:500+i*60,easing:'ease-in'}).onfinish=()=>p.remove()}}
/* rules */
const need=()=>Math.floor(CONFIG.expBase+Math.min(S.lv,10)*CONFIG.expStep+35*Math.pow(Math.max(0,S.lv-10),1.6)), scale=l=>(1+l*.1)*Math.pow(CONFIG.growth,l);
function gain(r){if(r.gold)S.gold+=r.gold;if(r.ore)S.ore+=r.ore;if(r.ember)S.ember+=r.ember;if(r.xp){S.xp+=r.xp;let up=0;while(S.lv<CONFIG.maxLevel&&S.xp>=need()){S.xp-=need();S.lv++;S.pts+=3;up++}if(S.lv>=CONFIG.maxLevel)S.xp=0;if(up){if(CONFIG.levelRefill)S.stam=Math.max(S.stam,CONFIG.stamina);toast('Level '+S.lv+'!');[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.2),i*90))}}}
const desc=r=>Object.entries(r).map(([k,v])=>fmt(v)+' '+({xp:'EXP',ember:'embers'}[k]||k)).join(', ');
function claim(r){gain(r);beep(880,.15);toast('Claimed '+desc(r));fly()}
const val=i=>i.v*(1+i.plus*.12);
function stats(){ensure();const k=scale(S.lv),s={hp:200*k,atk:22*k,def:6*k,spd:100,crit:5},pct={hp:0,atk:0,def:0,spd:0,crit:0};
 for(const sl of SLOTS){const i=S.inv.find(x=>x.id===S.eq[sl]);if(!i)continue;const st=STAT[sl];if(st==='crit'||st==='spd')pct[st]+=val(i);else s[st]+=val(i);pct[i.sub]+=i.sv;if(i.sub2)pct[i.sub2]+=i.sv2}
 extra(pct);
 PETS.forEach((p,n)=>{if(S.pets[n])pct[p[1]]+=3+S.pets[n]});
 for(const a in S.al)pct[a]+=S.al[a];
 for(const a of['hp','atk','def','spd'])s[a]*=1+pct[a]/100;
 const rawCrit=s.crit+pct.crit*.5;s.crit=Math.min(80,rawCrit);
 /* crit over the 80% cap is never wasted: overflow converts to ATK */
 s.hit=90+Math.min(25,s.spd/40);s.evade=Math.min(35,s.spd/12);
 s.critOver=Math.max(0,rawCrit-80);if(s.critOver>0)s.atk*=1+Math.min(50,30*Math.log10(1+s.critOver/10))/100; /* diminishing, capped */
 return s}
const power=(s=stats())=>s.hp/8+s.atk*2+s.def*2+s.spd+s.crit*5;
const statSnap=()=>{const s=stats();return{...s,cp:power(s)}};
/* level-up style before -> after banner; note shows only when the
   player's own stats did not move (unequipped gear/rune, capped stat) */
function showStatChange(before,title,note){const after=statSnap(),changed=['hp','atk','def','spd','crit'].some(k=>Math.abs(after[k]-before[k])>=.5);if(window.cpBanner)cpBanner(before,after,title,changed?'':(note||''));else toast(title)}
function makeItem(slot,r){const st=STAT[slot],base={atk:8,hp:60,def:3,crit:4,spd:4}[st],flat=st==='atk'||st==='hp'||st==='def';
 const i={id:S.nid++,s:slot,r,plus:0,v:CONFIG.randomGear*base*(flat?scale(S.lv):1+S.lv/100)*CONFIG.rarityMult[r]*(.85+Math.random()*.3),sub:['hp','atk','def','spd','crit'][R(5)],sv:(r+1)*(2+R(4))};S.inv.push(i);
 const cur=S.inv.find(x=>x.id===S.eq[slot]);if(!cur||val(i)>val(cur))S.eq[slot]=i.id;return i}
function roll(min=0){const o=CONFIG.rarityOdds;let x=Math.random()*100,r=0;while(r<4&&x>=o[r]){x-=o[r];r++}return Math.max(min,r)}
function foe(l,m=1,boss){const k=scale(l)*m*(boss?2:1);return{hp:70*k,atk:13*k,def:2.6*k,spd:90+Math.min(60,l/6),crit:5+Math.min(25,l/20),hit:88+Math.min(14,l/30),evade:Math.min(30,4+l/22),boss}}
function fight(foes){const h=stats();let hp=h.hp,n=0,t=0;const ev=[];const hit=(a,d)=>{const miss=Math.max(3,Math.min(45,(d.evade||0)-((a.hit||90)-90)));if(Math.random()*100<miss)return{c:false,miss:true,v:0};const c=Math.random()*100<a.crit;return{c,v:Math.max(1,a.atk*a.atk/(a.atk+d.def)*(.9+Math.random()*.2)*(c?2:1))}};
 for(const f of foes){let fh=f.hp,a=0,b=0;while(fh>0&&hp>0&&t++<150){a+=h.spd;b+=f.spd;while(a>=100&&fh>0){a-=100;const d=hit(h,f);fh-=d.v;ev.push({n,me:1,...d,hp:hp/h.hp,fh:fh/f.hp})}while(b>=100&&fh>0&&hp>0){b-=100;const d=hit(f,h);hp-=d.v;ev.push({n,me:0,...d,hp:hp/h.hp,fh:fh/f.hp})}}if(fh>0||hp<=0)return{win:false,ev,foes};n++}return{win:true,ev,foes}}
function modal(h){const m=$('modal');if(!m)return;m.innerHTML=`<div class="card">${h}</div>`;m.hidden=false}
const closeBtn='<p><button class="go" data-a="close">Continue</button></p>';
function show(res,msg){anim++;const id=anim;modal('<canvas id="cv" width="420" height="220"></canvas><div id="end"><button data-a="skip">Skip</button></div>');const cv=$('cv'),c=cv&&cv.getContext('2d');let i=0;
 const end=()=>{const e=$('end');if(e)e.innerHTML=`<h3>${res.win?'Victory':'Defeated'}</h3><p>${res.win?msg:'Upgrade gear, craft, spend stat points or level your pets, then retry.'}</p>`+closeBtn;if(res.win&&res.foes.some(f=>f.boss))shake();beep(res.win?900:150,.3)};
 show.skip=()=>{i=res.ev.length};
 const step=()=>{if(id!==anim)return;const e=res.ev[Math.min(i,res.ev.length-1)];if(c&&e){c.fillStyle='#31233a';c.fillRect(0,0,420,220);c.fillStyle='#3f5a35';c.fillRect(0,165,420,55);
  const bx=e.me?20:0;c.fillStyle='#f0b94a';c.fillRect(70+bx,110,34,55);c.beginPath();c.arc(87+bx,96,18,0,7);c.fill();c.fillStyle='#dfe8ff';c.fillRect(105+bx,75,7,70);
  const big=res.foes[e.n]&&res.foes[e.n].boss?1.5:1,x=310-(e.me?0:20);c.fillStyle=['#8fbf5a','#c0567a','#5a9fc0'][e.n%3];c.beginPath();c.arc(x,135,32*big,0,7);c.fill();c.fillStyle='#111';c.fillRect(x-16,125,8,8);c.fillRect(x+6,125,8,8);
  [[40,e.hp],[270,e.fh]].forEach(([px,v])=>{c.fillStyle='#000';c.fillRect(px,20,110,10);c.fillStyle='#6fcf4a';c.fillRect(px,20,110*Math.max(0,v),10)});
  const wv=res.foes[e.n]&&res.foes[e.n].w;if(wv){c.fillStyle='#fff';c.font='14px Georgia';c.fillText('Wave '+wv+'/3',182,28)}c.fillStyle=e.c?'#ffdd33':'#fff';c.font=`bold ${e.c?30:20}px Georgia`;c.fillText((e.c?'CRIT ':'')+fmt(e.v),e.me?260:60,65)}
  if(i++<res.ev.length){beep(e&&e.c?330:200,.04,'square');setTimeout(step,Math.max(40,Math.min(220,4000/res.ev.length)))}else end()};step()}
const stagesIn=r=>r===0?50:100,globalStage=(r,n)=>r===0?n:50+(r-1)*100+n,realmRange=r=>r===0?'1–50':(51+(r-1)*100)+'–'+(50+r*100);
const stageL=(r,n,h)=>globalStage(r,n)+(h?20:0);
const realmOfGlobal=g=>g<=50?[0,g]:[1+Math.floor((g-51)/100),(g-51)%100+1];
function bump(k){S.q.n[k]=(S.q.n[k]||0)+1}
const DAILYQ=[['win','Win 5 battles',5],['craft','Craft 1 item',1],['up','Try 1 upgrade',1],['patrol','Claim patrol',1]];
function quests(){const cleared=S.done.flat().reduce((a,b)=>a+b,0),g=(S.main+1)*3;return[{id:'main',t:`Clear ${g} stages (${Math.min(cleared,g)}/${g})`,ok:cleared>=g,r:{ember:20,gold:500*(S.main+1),ore:15}},...DAILYQ.filter(q=>!S.q.got[q[0]]).map(([id,t,n])=>({id,t:`${t} (${Math.min(S.q.n[id]||0,n)}/${n})`,ok:(S.q.n[id]||0)>=n,r:{ember:5,xp:need()>>3,ore:5}}))].sort((a,b)=>b.ok-a.ok).slice(0,3)}
const hours=()=>Math.min(CONFIG.patrolHours,(Date.now()-S.patrolT)/36e5);
const patrolR=()=>{const h=hours(),k=scale(S.lv);return{gold:h*CONFIG.patrolGoldPerHour*k,xp:Math.floor(h*CONFIG.patrolExpPerHour*(1+S.lv*.15)),ore:Math.floor(h*4),ember:Math.floor(h*1)}};
const tier=()=>S.lv>=400?400:S.lv>=300?300:S.lv>=100?100:1;
const dailyR=()=>{const m={1:1,100:3,300:7,400:10}[tier()];return{gold:600*scale(S.lv),ember:100*m,ore:15*m,xp:Math.floor(need()*.4)}};
function tick(){const now=Date.now(),step=CONFIG.staminaRegenSec*1e3,n=Math.floor((now-S.stamT)/step);if(n>0){if(S.stam<CONFIG.stamina)S.stam=Math.min(CONFIG.stamina,S.stam+n);S.stamT+=n*step}if(S.q.day!==today())S.q={day:today(),n:{},got:{},arena:0}}
/* views */
const btn=(a,t,on=true,cls='')=>`<button data-a="${a}" class="${cls}" ${on?'':'disabled'}>${t}</button>`;
function header(){const e=$('top');if(!e)return;const mid=new Date();mid.setHours(24,0,0,0);e.innerHTML=`<div class="row"><b>Lv ${S.lv}</b><span>Power ${fmt(power())}</span>${btn('mute',S.mute?'Sound off':'Sound on')}</div><div class="bar"><i style="width:${S.xp/need()*100}%"></i></div><div class="row"><span>Stamina ${S.stam}/${CONFIG.stamina}</span><span>Gold ${fmt(S.gold)}</span><span>Ore ${fmt(S.ore)}</span><span>Embers ${fmt(S.ember)}</span></div>`}
const card=(t,b)=>`<div class="card"><h3>${t}</h3>${b}</div>`;
/* Workshop tabs: one row always (inline, so a stale cached stylesheet
   cannot wrap Synthesis onto a second row) */
const wsTabs=()=>'<div class="row ws-tabs" style="flex-wrap:nowrap">'+['craft','upgrade','summon','rune','grind','synthesis'].map(x=>`<button data-a="sub:${x}" class="${x===sub?'go':''}" style="flex:1;min-width:0;padding:7px 1px;min-height:36px;font-size:12px;white-space:nowrap">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')+'</div>';
const itemBox=(i,extra='')=>`<div class="item r${i.r}" style="--c:${COL[i.r]}">${svg(i.s)}<br>${RAR[i.r]} ${i.name||NAMES[i.s]} +${i.plus}<br><b>${SETS[setOf(i)].n} set</b><br>${STAT[i.s]} ${fmt(val(i))}<br>${i.sub} +${i.sv}%${i.sub2?", "+i.sub2+" +"+i.sv2+"%":""}<br>${extra}</div>`;
const V={
 home(){const ms=new Date().setHours(24,0,0,0)-Date.now(),d=S.daily!==today(),h=hours();
  return card('Quests',quests().map(q=>`<div class="row"><span>${q.t}</span>${btn('quest:'+q.id,'Claim',q.ok,q.ok?'go dot':'')}</div>`).join(''))
  +card('Daily package, tier LV'+tier(),`<p>${desc(dailyR())}</p>`+(d?btn('daily','CLAIM FREE',true,'go dot'):`Next in ${Math.floor(ms/36e5)}h ${Math.floor(ms/6e4)%60}m`))
  +card('Patrol rewards',`<p>The higher your level, the higher your rewards.</p><div class="bar"><i style="width:${h/CONFIG.patrolHours*100}%"></i></div><p>${h.toFixed(2)} of ${CONFIG.patrolHours}h: ${desc(patrolR())}, ${Math.min(36,Math.floor(h*3))} AP Potions</p>`+btn('patrol','CLAIM',h>=CONFIG.patrolHours,'go')+(h<CONFIG.patrolHours?`<p><small>Patrol must fill completely (${CONFIG.patrolHours}h) before claiming.</small></p>`:''))},
 map(){const r=S.realm,h=S.hard,done=S.done[h][r];let b='';for(let n=1;n<=50;n++)b+=btn('stage:'+n,n+(n%2?'':' Boss'),n<=done+1,n===done+1?'go':'');
  return `<div class="row">${REALMS.map((x,i)=>btn('realm:'+i,ROMAN[i],i===0||S.done[0][i-1]>=20,i===r?'go':'')).join('')}</div>`+card(REALMS[r],btn('hard',h?'Hard':'Normal')+` Cleared ${done}/50. Clear 20 to open the next realm.<div class="grid">${b}</div>`)},
 forge(){let b='';
  const list=[...S.inv].sort((a,c)=>c.r-a.r||val(c)-val(a));
  if(sub==='craft')b=`<p>Cost: ${CONFIG.craftOre} ore and ${fmt(craftCost())} gold. Random rarity and sub-stat; better gear equips itself.</p><div class="grid">`+SLOTS.map(s=>btn('craft:'+s,svg(s)+'<br>'+s,S.ore>=CONFIG.craftOre&&S.gold>=craftCost())).join('')+`</div><p>Collection ${new Set(S.inv.map(i=>i.s+i.r)).size}/25 kinds held</p>`;
  if(sub==='summon')b=`<p>Embers buy pulls. Rare or better guaranteed within ${CONFIG.pity} (${S.pity}/${CONFIG.pity}).</p>`+btn('summon:gear','Summon gear ('+CONFIG.summonCost+')',S.ember>=CONFIG.summonCost,'go')+btn('summon:pet','Summon pet ('+CONFIG.summonCost+')',S.ember>=CONFIG.summonCost,'go');
  if(sub==='upgrade')b='<div class="grid ws-grid">'+list.map(i=>itemBox(i,i.plus<15?btn('up:'+i.id,CONFIG.upgradeRate[i.plus]+'% '+fmt(upCost(i)),S.gold>=upCost(i)):'Max')).join('')+'</div>';
  if(sub==='grind')b='<p>Dismantle unequipped gear into ore.</p>'+btn('grindall','Grind all unequipped Common and Fine')+'<div class="grid ws-grid">'+list.filter(i=>S.eq[i.s]!==i.id).map(i=>itemBox(i,btn('grind:'+i.id,'Grind'))).join('')+'</div>';
  if(sub==='synthesis'){const q=S.synq||[];b='<p>Three unequipped items of one rarity become one of the next. Gold is spent now; the result finishes on its timer.</p><div class="row">'+[0,1,2,3].map(r=>{const n=spare(r).length,g=CONFIG.synGold[r];
   return btn('syn:'+r,`${RAR[r]} ${n}/3<br><small>${fmt(g)} gold · ${durS(CONFIG.synTime[r])}</small>`,n>=3&&S.gold>=g)}).join('')+'</div>'
   +(q.length?'<p><b>Waiting</b></p>'+q.map((e,i)=>{const left=e.end-Date.now();
    return `<div class="row line"><span>${RAR[e.r]} to ${RAR[e.r+1]} · ${NAMES[e.s]}</span><button class="synclaim" data-a="synclaim:${i}" data-end="${e.end}" ${left>0?'disabled':''}>${left>0?mmss(Math.ceil(left/1000)):'CLAIM'}</button></div>`}).join(''):'')}
  if(sub==='rune')b=runeView();
  return card('Workshop',wsTabs()+b)},
 arena(){const left=CONFIG.arenaTries-S.q.arena;return bossView()+card('Arena, rank '+Math.max(1,500-S.rank),`<p>${left} challenges left today. Wins climb the ladder.</p>`+['Squire Brann','Huntress Ilse','Warden Oke'].map((n,i)=>btn('duel:'+i,n+' ('+fmt(power()*[.8,.95,1.1][i])+')',left>0)).join(''))+card('Endless tower',`<p>Floor ${S.tower+1}. Rewards grow each floor. ${S.towerRuns>0?S.towerRuns+' run(s) left on your pass.':'100K gold buys a 3-run pass.'}</p>`+btn('tower',S.towerRuns>0?'Climb':'Buy 3 runs (100K gold)',true,'go'))},
 hero(){const s=stats();return card('Stats',Object.entries(s).map(([k,v])=>`${k.toUpperCase()} ${fmt(v)}`).join(', ')+`<p>${S.pts} points (each +1%)</p>`+Object.keys(S.al).map(k=>btn('al:'+k,k+' '+S.al[k],S.pts>0)).join('')+btn('respec','Free respec'))
  +card('Gear (tap to equip)','<div class="grid">'+[...S.inv].sort((a,b)=>b.r-a.r).map(i=>itemBox(i,btn('equip:'+i.id,S.eq[i.s]===i.id?'Worn':'Equip',S.eq[i.s]!==i.id))).join('')+'</div>')
  +card('Companions',(S.comps&&S.comps.length)?S.comps.map(c=>{const sp=(window.COMP&&COMP[c.sp])||['Companion'];return `<div class="row"><span>${sp[0]} · ${(window.KRAR||[])[c.r]||''} · ${sp[1]||''} +${[8,16,28,45,70,105,150][c.r]}%${S.compEq===c.id?' · EQUIPPED':''}</span></div>`}).join(''):'<p>Summon companions in the paw tab above.</p>')
  +card('Save',btn('export','Export')+btn('import','Import')+btn('reset','Reset'))}
};
const craftCost=()=>Math.floor(CONFIG.craftGold*scale(S.lv)), upCost=i=>Math.floor(60*(i.plus+1)*scale(S.lv)), spare=r=>S.inv.filter(i=>i.r===r&&S.eq[i.s]!==i.id);
const remove=ids=>S.inv=S.inv.filter(i=>!ids.includes(i.id));
function render(){ensure();tick();header();const v=$('view');if(v)v.innerHTML=V[tab]();const n=$('nav');if(n)n.innerHTML=[['home','Village'],['map','World'],['forge','Workshop'],['arena','Arena'],['hero','Hero']].map(([k,t])=>btn('tab:'+k,t,true,(k===tab?'go':'')+((k==='home'&&(S.daily!==today()||hours()>=1||quests().some(q=>q.ok)))||(k==='hero'&&S.pts)?' dot':''))).join('');save()}
function reveal(i){modal(`<h3>New gear</h3>${itemBox(i)}${closeBtn}`);if(i.r>2)shake()}
const A={
 tab:x=>tab=x,sub:x=>sub=x,realm:x=>S.realm=+x,hard:()=>S.hard^=1,
 mute:()=>S.mute=!S.mute,close:()=>{anim++;const m=$('modal');if(m)m.hidden=true;const f=$('fsbattle');if(f)f.remove()},skip:()=>show.skip&&show.skip(),
 daily:()=>{if(S.daily===today())return;S.daily=today();claim(dailyR())},
 patrol:()=>{const r=patrolR();S.patrolT=Date.now();bump('patrol');claim(r)},
 quest:id=>{const q=quests().find(q=>q.id===id);if(!q||!q.ok)return;if(id==='main')S.main++;else S.q.got[id]=1;claim(q.r)},
 stage:x=>{const n=+x,l=stageL(S.realm,n,S.hard);modal(`<h3>${REALMS[S.realm]} ${n}</h3><p>${n%2?'3 wild wisps':'2 wisps and a guardian'}, level ${l}. Power about ${fmt(power(foe(l,S.hard?CONFIG.hardPower:1)))}.</p><p>Rewards: gold, ore, EXP ${fmt((40+l*14)*(S.hard?CONFIG.hardReward:1))}, chance of gear. Costs ${CONFIG.stageCost} stamina.</p>${btn('fight:'+n,'Fight',S.stam>=CONFIG.stageCost,'go')} ${btn('close','Back')}`)},
 fight:x=>{if(S.stam<CONFIG.stageCost)return;const n=+x,h=S.hard,r=S.realm,l=stageL(r,n,h),m=h?CONFIG.hardPower:1,k=h?CONFIG.hardReward:1;S.stam-=CONFIG.stageCost;const res=fight([foe(l,m),foe(l,m),foe(l,m,n%2===0)]);let msg='';
  if(res.win){const w={gold:(60+l*4)*scale(l)*k,xp:(40+l*14)*k,ore:(3+R(4))*k};if(n%2===0)w.ember=30*k;gain(w);bump('win');S.done[h][r]=Math.max(S.done[h][r],n);msg=desc(w);if(n%2===0&&Math.random()<.5)msg+='. '+dropRune(l);if(Math.random()<.25){const i=makeItem(SLOTS[R(5)],roll());msg+='. Loot: '+RAR[i.r]+' '+NAMES[i.s]}}show(res,msg)},
 duel:x=>{if(S.q.arena>=CONFIG.arenaTries)return;S.q.arena++;window.__stageLabel='Arena Duel';const s=stats(),m=[.8,.95,1.1][+x]||1,f={hp:s.hp*m,atk:s.atk*m*.8,def:s.def*m,spd:s.spd*m,crit:s.crit},res=fight([f]);const w={ember:8+4*+x,gold:500*scale(S.lv)};if(res.win){gain(w);bump('win');S.rank=Math.min(499,S.rank+5+5*+x)}show(res,desc(w))},
 tower:()=>{if(!(S.towerRuns>0)){if(S.gold<100000){toast('Endless Tower: 100K gold buys 3 runs');return}S.gold-=100000;S.towerRuns=3;toast('Tower pass: 3 runs')}S.towerRuns--;const n=S.tower+1;window.__towerFloor=n;window.__stageLabel='Endless Tower · Floor '+n;window.__autoNext=S.towerRuns>0?()=>A.tower():null;
  const res=fight([foe(n*3,1.1,n%5===0)]),w={gold:200*n*scale(n),ore:5+n,ember:3,xp:60*n};let extraMsg='';
  if(res.win){S.tower=n;gain(w);bump('win');save();if(n%2===0)extraMsg='. '+dropRune(n*3)}show(res,desc(w)+extraMsg)},
 craft:s=>{const c=craftCost();if(S.ore<CONFIG.craftOre||S.gold<c)return;S.ore-=CONFIG.craftOre;S.gold-=c;bump('craft');beep(440,.2);reveal(makeItem(s,roll()))},
 summon:t=>{if(S.ember<CONFIG.summonCost)return;S.ember-=CONFIG.summonCost;S.pity++;beep(660,.3);const r=roll(S.pity>=CONFIG.pity?2:0);if(r>=2)S.pity=0;if(t==='gear')return reveal(makeItem(SLOTS[R(5)],r));const n=R(PETS.length);S.pets[n]=(S.pets[n]||0)+1+r;modal(`<h3>${PETS[n][0]}</h3><p>Now level ${S.pets[n]}.</p>${closeBtn}`)},
 up:id=>{const i=S.inv.find(i=>i.id===+id);if(!i||i.plus>=15||S.gold<upCost(i))return;const before=statSnap(),itemBefore=val(i);S.gold-=upCost(i);bump('up');if(Math.random()*100<CONFIG.upgradeRate[i.plus]){i.plus++;showStatChange(before,'Success +'+i.plus,`Item ${STAT[i.s].toUpperCase()} ${fmt(itemBefore)} → ${fmt(val(i))} (+${fmt(val(i)-itemBefore)})`);beep(990,.2)}else{toast('Failed, level kept');beep(160,.2)}},
 grind:id=>{const i=S.inv.find(i=>i.id===+id);if(!i||S.eq[i.s]===i.id)return;S.ore+=(i.r+1)*4+i.plus*2;S.ember+=i.r>1?i.r*5:0;remove([i.id]);beep(250)},
 grindall:()=>S.inv.filter(i=>i.r<2&&S.eq[i.s]!==i.id).forEach(i=>A.grind(i.id)),
 syn:x=>{const r=+x,p=spare(r).slice(0,3),g=CONFIG.synGold[r];if(p.length<3||S.gold<g)return;
  S.gold-=g;remove(p.map(i=>i.id));S.synq=S.synq||[];
  S.synq.push({s:p[0].s,r,end:Date.now()+CONFIG.synTime[r]*1000});
  beep(660,.3);toast('Synthesis started: '+RAR[r]+' to '+RAR[r+1])},
 synclaim:i=>{const q=S.synq||[],e=q[+i];if(!e||Date.now()<e.end)return;
  q.splice(+i,1);const it=makeItem(e.s,e.r+1);beep(880,.2);reveal(it)},
 equip:id=>{const i=S.inv.find(i=>i.id===+id);if(i)S.eq[i.s]=i.id},
 al:k=>{if(S.pts>0&&k in S.al){S.pts--;S.al[k]++}},respec:()=>{for(const k in S.al){S.pts+=S.al[k];S.al[k]=0}},
 pet:n=>{const l=S.pets[n],c=l*200;if(l&&S.gold>=c){S.gold-=c;S.pets[n]++}},
 export:()=>{modal(`<h3>Copy your save</h3><textarea id="sv"></textarea>${closeBtn}`);const t=$('sv');if(t){t.value=JSON.stringify(S);t.select()}},
 import:()=>modal(`<h3>Paste a save</h3><textarea id="sv"></textarea>${btn('load','Load',true,'go')} ${btn('close','Back')}`),
 load:()=>{try{const t=$('sv'),o=JSON.parse(t?t.value:'');if(!valid(o))throw 0;S={...fresh(),...o};A.close();toast('Save loaded')}catch(e){toast('That save text is not valid')}},
 reset:()=>modal(`<h3>Delete all progress?</h3>${btn('wipe','Delete')} ${btn('close','Keep my hero',true,'go')}`),
 wipe:()=>{S=fresh();A.close()}
};
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a]');if(!b||b.disabled)return;const[k,x]=b.dataset.a.split(':');if(A[k]){beep(500,.04);A[k](x);render()}});
setInterval(()=>{tick();header()},1000);
setInterval(()=>{const m=$('modal');if(tab==='home'&&(!m||m.hidden))render()},30000);
setInterval(()=>{for(const b of document.querySelectorAll('.synclaim')){const left=+b.dataset.end-Date.now();
 if(left>0)b.textContent=mmss(Math.ceil(left/1000));else if(b.disabled){b.disabled=false;b.textContent='CLAIM'}}},500);
/* runes, sets, world boss (new save fields only, all defaulted) */
function ensure(){S.runes=S.runes||[];S.sock=S.sock||{};S.rid=S.rid||1;S.wb=S.wb||{week:0,base:0,total:0,day:'',tries:0};S.synq=S.synq||[];rollWeek()}
const SETS=[{n:'Cinder',two:['atk',15],four:['atk',30]},{n:'Bulwark',two:['hp',15],four:['def',30]},{n:'Tempest',two:['spd',10],four:['crit',20]}];
const setOf=i=>i.id%3, ROM=['I','II','III','IV','V'];
const worn=()=>SLOTS.map(sl=>S.inv.find(i=>i.id===S.eq[sl])).filter(Boolean);
const runeOf=i=>(S.runes||[]).find(r=>r.id===(S.sock||{})[i.id]);
function extra(pct){const n=[0,0,0];for(const i of worn()){n[setOf(i)]++;const r=runeOf(i);if(r)pct[r.st]+=r.t*4}
 SETS.forEach((x,k)=>{if(n[k]>=2)pct[x.two[0]]+=x.two[1];if(n[k]>=4)pct[x.four[0]]+=x.four[1]})}
function dropRune(l){const r={id:S.rid++,st:['hp','atk','def','spd','crit'][R(5)],t:Math.min(5,1+Math.floor(l/100)+(Math.random()<.2?1:0))};S.runes.push(r);return 'Rune: '+r.st+' '+ROM[r.t-1]}
const gem=st=>`<svg viewBox="0 0 34 34" style="color:${{hp:'#6fcf4a',atk:'#ff6a4a',def:'#4a8cff',spd:'#5ee0d0',crit:'#ffd23f'}[st]}"><path d="M17 3l11 9-11 19L6 12zM6 12h22M17 3l-5 9 5 19 5-19z"/></svg>`;
function runeView(){const used=new Set(worn().concat(S.inv).map(i=>S.sock[i.id]).filter(Boolean));
 const free=S.runes.filter(r=>!used.has(r.id)).sort((a,b)=>b.t-a.t),kinds=[...new Map(free.map(r=>[r.st+r.t,r])).values()];
 const sets=SETS.map((x,k)=>`<div>${x.n} (${worn().filter(i=>setOf(i)===k).length} worn): 2pc ${x.two[0]} +${x.two[1]}%, 4pc ${x.four[0]} +${x.four[1]}%</div>`).join('');
 return `<p>Runes drop from boss stages, every third tower floor and the world boss. You hold ${free.length} unused.</p>`+worn().map(i=>{const r=runeOf(i);return `<div class="card">${NAMES[i.s]} (${SETS[setOf(i)].n}) ${r?gem(r.st)+r.st+' '+ROM[r.t-1]+' +'+r.t*4+'% '+btn('unsock:'+i.id,'Remove'):kinds.map(k=>btn('sock:'+i.id+'.'+k.id,gem(k.st)+k.st+' '+ROM[k.t-1])).join('')||'Empty socket'}</div>`}).join('')+'<h3>Set bonuses</h3>'+sets}
const BOSS=['Vhorruk the Ashmaw','The Drowned Regent','Old Gravelcrown','Ysra, Frost Wyrm'],RIVALS=[['Dame Corva',14],['Tobin Reed',11],['Mad Pell',8],['Sister Anwe',6],['Grit',4],['Young Ferro',2]];
const week=()=>Math.floor((Date.now()/864e5+3)/7);
function board(){const frac=Math.min(1,((Date.now()/864e5+3)%7+1)/7),b=S.wb.base||1;return RIVALS.map(([n,k],j)=>[n,b*k*(.8+((S.wb.week*7+j*13)%9)/20)*frac]).concat([['You',S.wb.total]]).sort((a,c)=>c[1]-a[1])}
function rollWeek(){const w=week();if(S.wb.week===w)return;if(S.wb.week&&S.wb.total){const place=RIVALS.filter(([n,k],j)=>(S.wb.base||1)*k*(.8+((S.wb.week*7+j*13)%9)/20)>S.wb.total).length+1;const prize=(8-place)*100;S.ember+=prize;setTimeout(()=>toast('World boss rank '+place+': +'+prize+' embers'),300)}
 S.wb={week:w,base:0,total:0,day:'',tries:0}}
const triesLeft=()=>3-(S.wb.day===today()?S.wb.tries:0);
function bossView(){if(!S.wb.base)S.wb.base=stats().atk*10;return card('World boss: '+BOSS[S.wb.week%4],`<p>${triesLeft()} attacks left today. Rank pays embers when the week ends.</p>`+btn('boss','Attack',triesLeft()>0,'go')+'<ol>'+board().map(([n,d])=>`<li>${n==='You'?'<b>You</b>':n}: ${fmt(d)}</li>`).join('')+'</ol>')}
A.boss=()=>{if(triesLeft()<=0)return;if(S.wb.day!==today()){S.wb.day=today();S.wb.tries=0}S.wb.tries++;const h=stats();
 const res=fight([{hp:1e300,atk:0,def:2*scale(S.lv),spd:90,crit:0,boss:true}]);const dmg=res.ev.reduce((a,e)=>a+(e.me?e.v:0),0);res.win=true;
 if(!S.wb.base)S.wb.base=h.atk*40;S.wb.total+=dmg;const w={gold:800*scale(S.lv),ember:15};gain(w);bump('win');show(res,'You dealt '+fmt(dmg)+' damage. '+desc(w)+'. '+dropRune(S.lv))};
A.sock=x=>{const[i,r]=x.split('.').map(Number);S.sock[i]=r};A.unsock=id=>delete S.sock[id];
render();
