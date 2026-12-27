/* Pass H: scarce embers, summon = runes + Kai only, shop milestones. */
(function(){
const KRAR=['Common','Fine','Rare','Epic','Legendary','Mythic','Mastercraft'];
const KCOL=['#9aa3b2','#5ac46a','#4a9fe0','#b455e8','#f0a83a','#ff5a3a','#ffd94a'];
const KSETS=[
 {n:'Cinder Kai',st:'atk',ab:'Ember Surge: attacks ignite, burning for bonus damage'},
 {n:'Frost Kai',st:'def',ab:'Ice Shield: chance on attack to raise DEF, slows attackers'},
 {n:'Gale Kai',st:'spd',ab:'Tailwind: strikes echo for a second hit'},
 {n:'Beast Kai',st:'hp',ab:'Feral Heart: heal a little on every kill'},
 {n:'Aegis Kai',st:'def',ab:'Bulwark: first hit each wave is absorbed'},
 {n:'Void Kai',st:'crit',ab:'Rift Touch: crits tear reality for bonus crit damage'}];
const ensureKai=()=>{S.kais=S.kais||[];S.kaiEq=S.kaiEq||null;S.kid=S.kid||1};
function kaiArt(k,size){const c=KCOL[k.r];size=size||54;
 return `<svg viewBox="0 0 34 34" width="${size}" height="${size}"><defs><radialGradient id="kg${k.id}"><stop stop-color="#fff"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="#1a1030"/></radialGradient></defs><circle cx="17" cy="17" r="13" fill="url(#kg${k.id})" opacity=".35"/><path d="M17 3 L21 13 L31 17 L21 21 L17 31 L13 21 L3 17 L13 13 Z" fill="${c}" stroke="#fff" stroke-width="1"/><circle cx="17" cy="17" r="4" fill="#fff"/></svg>`}
const kaiBuff=k=>[10,20,35,55,85,125,180][k.r]; /* heavy: +10% .. +180% */
const oldExtra=extra;
extra=function(pct){oldExtra(pct);ensureKai();
 const k=S.kais.find(x=>x.id===S.kaiEq);if(k)pct[KSETS[k.set].st]+=kaiBuff(k);
 if(S.absorb)for(const st in S.absorb)pct[st]+=S.absorb[st]};
/* summon: runes and Kai only, no gear, no pets */
const COST=150;
function rollKai(){ensureKai();S.pity++;
 let r;const roll100=Math.random()*100;
 r=S.pity>=30?3:roll100<.5?6:roll100<2?5:roll100<6?4:roll100<16?3:roll100<40?2:roll100<70?1:0;
 if(r>=3)S.pity=0;
 const k={id:S.kid++,set:R(KSETS.length),r};S.kais.push(k);return k}
A.summon=t=>{ensureKai();if(S.ember<COST)return;S.ember-=COST;beep(880,.35);
 if(t==='kai'){const k=rollKai();if(k.r>=4)shake();
  modal(`<h3 style="color:${KCOL[k.r]}">${KRAR[k.r]}</h3><div style="text-align:center">${kaiArt(k,110)}
  <h3>${KSETS[k.set].n}</h3><p>+${kaiBuff(k)}% ${KSETS[k.set].st.toUpperCase()}</p>
  <p><small>${KSETS[k.set].ab}</small></p></div>
  <p>${btn('kaiwear:'+k.id,'Equip Kai',true,'go')} ${btn('close','Keep')}</p>`);save();render();return}
 /* rune summon */
 S.pity++;const tier=S.pity>=30?4:Math.min(5,1+(Math.random()<.3?1:0)+(Math.random()<.12?1:0)+(Math.random()<.04?1:0));
 if(tier>=4)S.pity=0;
 const frags=tier*25;S.frag=(S.frag||0)+frags;
 modal(`<h3>Rune Fragments</h3><p style="font-size:20px">+${frags} Rune Fragments</p>
 <p><small>Upgrade your runes in Workshop - Rune.</small></p>${closeBtn}`);save();render()};
A.kaiwear=id=>{ensureKai();const k=S.kais.find(x=>x.id===+id);if(!k)return;
 if(S.kaiEq===k.id){A.close();toast(KSETS[k.set].n+' already equipped');render();return}
 const before=statSnap();S.kaiEq=k.id;A.close();save();render();
 showStatChange(before,KRAR[k.r]+' '+KSETS[k.set].n+' equipped',
  `+${kaiBuff(k)}% ${KSETS[k.set].st.toUpperCase()}`)};


/* tap a Kai: details + comparison vs equipped, equip from here */
A.kaiview=id=>{ensureKai();const k=S.kais.find(x=>x.id===+id);if(!k)return;
 const eq=S.kais.find(x=>x.id===S.kaiEq);
 const copies=S.kais.filter(x=>x.set===k.set&&x.r===k.r).length;
 const isEq=eq&&eq.set===k.set&&eq.r===k.r;
 const before=statSnap();
 const keep=S.kaiEq;S.kaiEq=k.id;const after=statSnap();S.kaiEq=keep;
 const dcp=Math.round(after.cp-before.cp);
 const rows=['hp','atk','def','spd','crit'].map(st=>{
  const d=after[st]-before[st];if(Math.abs(d)<.5)return '';
  const f=v=>st==='crit'?v.toFixed(1)+'%':fmt(v);
  return `<p style="margin:2px 0">${st.toUpperCase()} ${f(before[st])} → <b style="color:${d>0?'#5ee06a':'#ff8a8a'}">${f(after[st])} (${d>0?'+':''}${st==='crit'?d.toFixed(1)+'%':fmt(d)})</b></p>`}).join('');
 modal(`<div style="text-align:center">${kaiArt(k,110)}
  <h3 style="color:${KCOL[k.r]}">${KRAR[k.r]} ${KSETS[k.set].n}</h3>
  <p><b>+${kaiBuff(k)}% ${KSETS[k.set].st.toUpperCase()}</b> · owned x${copies}</p>
  <p><small>${KSETS[k.set].ab}</small></p></div>
  <p>Equipped: ${eq?`<b style="color:${KCOL[eq.r]}">${KRAR[eq.r]} ${KSETS[eq.set].n}</b> (+${kaiBuff(eq)}% ${KSETS[eq.set].st.toUpperCase()})`:'none'}</p>
  ${isEq?'<p>This Kai is equipped.</p>':`<p>CP ${fmt(before.cp)} → <b style="color:${dcp>=0?'#5ee06a':'#ff8a8a'}">${fmt(after.cp)} (${dcp>=0?'+':''}${dcp})</b></p>${rows}`}
  ${isEq?'':'<p><small>Absorb: +'+fmt(absorbOre(k.r))+' ore · +'+fmt(absorbGold(k.r))+' gold · +'+(kaiBuff(k)/10)+'% '+KSETS[k.set].st.toUpperCase()+' forever</small></p>'}
  <p>${isEq?btn('close','Close',true,'go'):btn('kaiwear:'+k.id,'Equip',true,'go')+' '+btn('kaiabsorb:'+k.id,'Absorb',true)+' '+btn('close','Close',true)}</p>`)};
/* gacha merge: 3 identical Kai (same set + rarity) -> 1 of the next
   rarity. Common merge 1K ore + 200 gold; ore x3 and gold x4 per
   rarity step. The equipped Kai is never consumed. */
const mergeCost=r=>({ore:1000*Math.pow(3,r),gold:200*Math.pow(4,r)});
const kaiGroups=()=>{ensureKai();const g={};
 for(const k of S.kais){const key=k.set+':'+k.r;(g[key]=g[key]||[]).push(k)}
 return Object.values(g).sort((a,b)=>b[0].r-a[0].r||a[0].set-b[0].set)};
const uneqCount=(set,r)=>S.kais.filter(k=>k.set===set&&k.r===r&&k.id!==S.kaiEq).length;
function doMerge(set,r){ensureKai();
 if(r>=KRAR.length-1||uneqCount(set,r)<3)return null;
 const c=mergeCost(r);if(S.ore<c.ore||S.gold<c.gold)return null;
 let left=3;
 S.kais=S.kais.filter(k=>{if(left>0&&k.set===set&&k.r===r&&k.id!==S.kaiEq){left--;return false}return true});
 S.ore-=c.ore;S.gold-=c.gold;
 const k={id:S.kid++,set,r:r+1};S.kais.push(k);return k}
A.kaimerge=x=>{ensureKai();const[set,r]=x.split('.').map(Number),c=mergeCost(r);
 if(r>=KRAR.length-1)return toast(KRAR[r]+' is the max rarity');
 if(uneqCount(set,r)<3)return toast('Need 3 unequipped '+KRAR[r]+' '+KSETS[set].n);
 confirmBox('Merge '+KSETS[set].n,
  `<p>Merge <b>3 ${KRAR[r]} ${KSETS[set].n}</b> into <b>1 ${KRAR[r+1]} ${KSETS[set].n}</b> (+${(r+2)*4}% ${KSETS[set].st.toUpperCase()}).</p>
   <p>Cost: <b>${fmt(c.ore)} ore + ${fmt(c.gold)} gold</b><br>
   <small>You have ${fmt(S.ore)} ore and ${fmt(S.gold)} gold. Your equipped Kai is never consumed.</small></p>`,
  'Merge',()=>{const k=doMerge(set,r);
   if(k){beep(1046,.3);shake();toast('Merged into '+KRAR[k.r]+' '+KSETS[k.set].n)}
   save();render()},S.ore>=c.ore&&S.gold>=c.gold)};
A.kaiauto=()=>{ensureKai();
 /* plan first on counts, highest rarity first, chaining results,
    only merges the ore/gold can cover */
 const counts={};for(const k of S.kais)if(k.id!==S.kaiEq)counts[k.set+':'+k.r]=(counts[k.set+':'+k.r]||0)+1;
 let ore=S.ore,gold=S.gold;const plan=[];
 for(;;){let best=null;
  for(const key in counts){const[set,r]=key.split(':').map(Number);
   if(r>=KRAR.length-1||counts[key]<3)continue;
   const c=mergeCost(r);if(ore<c.ore||gold<c.gold)continue;
   if(!best||r>best.r||(r===best.r&&counts[key]>counts[best.set+':'+best.r]))best={set,r}}
  if(!best)break;
  const c=mergeCost(best.r);ore-=c.ore;gold-=c.gold;
  counts[best.set+':'+best.r]-=3;
  counts[best.set+':'+(best.r+1)]=(counts[best.set+':'+(best.r+1)]||0)+1;
  plan.push(best)}
 if(!plan.length)return toast('No merge possible: need 3 identical unequipped Kai and the ore/gold to cover it');
 const oreCost=S.ore-ore,goldCost=S.gold-gold;
 const lines={};for(const m of plan){const t=KRAR[m.r]+' '+KSETS[m.set].n+' -> '+KRAR[m.r+1];lines[t]=(lines[t]||0)+1}
 confirmBox('Auto Merge',
  `<p><b>${plan.length} merge${plan.length>1?'s':''}</b>, highest rarity first:</p>
   ${Object.keys(lines).map(t=>`<p>${lines[t]}x ${t}</p>`).join('')}
   <p>Total cost: <b>${fmt(oreCost)} ore + ${fmt(goldCost)} gold</b><br>
   <small>Leaves ${fmt(ore)} ore and ${fmt(gold)} gold. Your equipped Kai is never consumed.</small></p>`,
  'Auto Merge',()=>{let done=0;for(const m of plan)if(doMerge(m.set,m.r))done++;
   beep(1046,.35);shake();toast(done+' merge'+(done>1?'s':'')+' done');save();render()})};
/* replace summon tab content */
const oldForge=V.forge;
V.forge=function(){let h=oldForge();if(sub!=='summon')return h;ensureKai();
 const card=`<div class="card"><h3>Summon</h3>
 <p>Equipment is crafted, never summoned. Embers summon only <b>Runes</b> and <b>Kai</b> - spirits that grant special abilities and power buffs. Rarity: Common to Mastercraft. Epic or better guaranteed within 30 (${S.pity}/30).</p>
 <p>${btn('summon:kai','Summon Kai ('+COST+' embers)',S.ember>=COST,'go')}
 ${btn('summon:rune','Summon Rune Fragments ('+COST+' embers)',S.ember>=COST,'go')}</p>
 <p><small>Rates: Mastercraft 0.5% · Mythic 1.5% · Legendary 4% · Epic 10% · Rare 24% · Fine 30% · Common 30%</small></p></div>`;
 return h.replace(/<p>Embers buy pulls[\s\S]*?(?=<\/div>|$)/,card)};
/* Kai slot + collection on Hero screen */
const oldHero=V.hero;
V.hero=function(){ensureKai();let h=oldHero();
 const eq=S.kais.find(k=>k.id===S.kaiEq);
 /* identical Kai stack into one tile, up to 9/9 per stack */
 const list=kaiGroups().flatMap(group=>{
  const chunks=[];for(let n=0;n<group.length;n+=9)chunks.push(group.slice(n,n+9));
  return chunks.map((chunk,ci)=>{const k=chunk[0],hasEq=chunk.some(x=>x.id===S.kaiEq);
   const tapId=hasEq?S.kaiEq:k.id,c=mergeCost(k.r);
   const canMerge=ci===0&&k.r<KRAR.length-1&&uneqCount(k.set,k.r)>=3;
   return `<div class="item kai-stack" style="--c:${KCOL[k.r]};border-color:${KCOL[k.r]}">
    <button class="kai-main" data-a="kaiview:${k.id}">${kaiArt(k,44)}<br>${KSETS[k.set].n}<br><small style="color:${KCOL[k.r]}">${KRAR[k.r]}</small><br><b>+${kaiBuff(k)}% ${KSETS[k.set].st.toUpperCase()}</b>${hasEq?'<br>EQUIPPED':''}</button>
    <b class="kai-count">${chunk.length}/9</b>
    ${k.r>=KRAR.length-1?'<small class="kai-max">MAX RARITY</small>':canMerge?`<button class="kai-merge" data-a="kaimerge:${k.set}.${k.r}" ${S.ore>=c.ore&&S.gold>=c.gold?'':'disabled'}>MERGE 3 -&gt; ${KRAR[k.r+1]}<br><small>${fmt(c.ore)} ore + ${fmt(c.gold)} gold</small></button>`:''}
   </div>`})}).join('');
 const kaiCard=`<div class="card kai-card"><h3>Kai ${eq?'- '+KSETS[eq.set].n+' ('+KRAR[eq.r]+')':'- none equipped'}</h3>
 ${eq?`<p style="margin:2px 0 6px"><small>${KSETS[eq.set].ab}</small></p>`:''}
 ${S.kais.length?`<p style="margin:4px 0"><button class="go" style="width:100%" data-a="kaiauto">AUTO MERGE (highest rarity first)</button></p>
 <p style="margin:2px 0 6px"><small>Merge 3 identical Kai into the next rarity. Common merge: 1K ore + 200 gold (ore x3, gold x4 per rarity). Equipped Kai is never consumed. You have ${fmt(S.ore)} ore, ${fmt(S.gold)} gold.</small></p>
 <div class="grid kai-grid">${list}</div>`:'<p>No Kai yet. Summon one in Workshop - Summon.</p>'}</div>`;
 /* Kai swaps sit right under the hero stage, not buried below
    stats, companions and save */
 const marker='<div class="card"><h3>Stats</h3>';
 return h.includes(marker)?h.replace(marker,kaiCard+marker):h+kaiCard};
/* shop: 3 milestone daily packages only */
const MILES=[{lv:100,ember:50,gold:5000},{lv:250,ember:120,gold:25000},{lv:400,ember:300,gold:100000}];
A.win=(function(old){return k=>{if(k!=='shop')return old(k);
 const rows=MILES.map((m,i)=>{const open=S.lv>=m.lv,got=S['shopDay'+i]===today();
  return `<p><b>Milestone ${i+1} - Level ${m.lv}</b><br>${open?m.ember+' embers, '+fmt(m.gold)+' gold daily':'Locked - reach level '+m.lv+' (you are '+S.lv+')'}<br>
  ${btn('shopclaim:'+i,got?'Claimed today':'CLAIM',open&&!got,'go')}</p>`}).join('');
 modal(`<h3>Shop - Milestone Packages</h3><p>Nothing here until level 100. Three daily packages, earned by level.</p>${rows}${btn('close','Close')}`)}})(A.win);
A.shopclaim=i=>{const m=MILES[+i];if(!m||S.lv<m.lv||S['shopDay'+i]===today())return;
 S['shopDay'+i]=today();gain({ember:m.ember,gold:m.gold});fly();beep(1046,.25);save();A.win('shop');render()};
A.daily=()=>{toast('Daily packages moved to Shop milestones (Lv 100 / 250 / 400)')};
/* share what code outside this box needs: quests2 milestones and A.kaigrind */
window.KRAR=KRAR;window.KSETS=KSETS;window.ensureKai=ensureKai;
render();
})();

/* grind Kai for embers, rarity-scaled */
const kaiEmbers=k=>Math.round([3,8,20,50,120,280,650][k.r]);
A.kaigrind=id=>{ensureKai();const k=S.kais.find(x=>x.id===+id);
 if(!k||S.kaiEq===k.id)return toast('Unequip that Kai first');
 confirmBox('Grind '+KSETS[k.set].n+' Kai','<p>'+KRAR[k.r]+' Kai destroyed for <b>'+kaiEmbers(k)+' embers</b>.</p>','Grind',
 ()=>{S.kais=S.kais.filter(x=>x.id!==k.id);S.ember+=kaiEmbers(k);
  toast('+'+kaiEmbers(k)+' embers');save();render()})};

/* Absorb: consume an unequipped Kai for ore+gold (funds merges) and a
   permanent +10% of its boost. Diminishing: absorb total per stat caps
   at +100%, gains halve past +50% — a week-scale grind, not a shortcut. */
const absorbOre=r=>[200,600,1800,5400,16200,48600,145800][r];
const absorbGold=r=>[1000,4000,16000,64000,256000,1024000,4096000][r];
A.kaiabsorb=id=>{ensureKai();const k=S.kais.find(x=>x.id===+id);
 if(!k||k.id===S.kaiEq)return;
 const st=KSETS[k.set].st;
 confirmBox('Absorb '+KRAR[k.r]+' '+KSETS[k.set].n+'?',
  'Consumes this Kai forever. Gain +'+fmt(absorbOre(k.r))+' ore, +'+fmt(absorbGold(k.r))+' gold, and permanent +'+(kaiBuff(k)/10)+'% '+st.toUpperCase()+' (absorb total caps at +100% per stat, gains halve past +50%).',
  'Absorb',()=>{
   const before=statSnap();
   S.kais=S.kais.filter(x=>x.id!==k.id);
   S.ore=(S.ore||0)+absorbOre(k.r);S.gold+=absorbGold(k.r);
   S.absorb=S.absorb||{};const cur=S.absorb[st]||0;
   let gain=kaiBuff(k)/10;if(cur>=50)gain/=2;
   S.absorb[st]=Math.min(100,cur+gain);
   save();render();showStatChange(before,'Absorbed','+'+fmt(absorbOre(k.r))+' ore · +'+fmt(absorbGold(k.r))+' gold');
  })};
