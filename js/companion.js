'use strict';
/* Companions: tiny hooded copies of the hero. Summon + merge 3 for
   Companion Crystals + ore. Crystals drop from world victories while
   a companion is equipped. Buff = main stat %, counts toward CP. */
(function(){
const CRAR=['Common','Fine','Rare','Epic','Legendary','Mythic','Mastercraft'];
const CCOL=['#9aa3b2','#5ac46a','#4a9fe0','#b455e8','#f0a83a','#ff5a3a','#ffd94a'];
/* name, main stat, cloak color, trait */
const SPECIES=[
 ['Ember Fox','atk','#e2571e','ears'],['Frost Owl','def','#4a8cff','wings'],
 ['Gale Sprite','spd','#5ee0d0','wings'],['Moss Turtle','hp','#6fcf4a','leaf'],
 ['Stone Golem','def','#8a94a6','horns'],['Void Imp','crit','#8d55c9','horns'],
 ['Sun Moth','crit','#ffd23f','wings'],['Tide Serpent','hp','#2b8fd6','fins'],
 ['Thorn Cat','atk','#3f9e2c','ears'],['Moon Bat','spd','#7a6ad0','ears'],
 ['Ash Hound','atk','#c0392b','ears'],['Crystal Deer','hp','#aee6ff','horns'],
 ['Storm Hawk','spd','#f0a83a','wings'],['Bone Raven','crit','#e8e4d8','wings'],
 ['Bubble Frog','hp','#7ae0c8','halo'],['Magma Crab','def','#ff6a4a','horns'],
 ['Star Bunny','spd','#ffb7d9','ears'],['Shadow Wolf','crit','#3a3a5a','ears'],
 ['Golden Beetle','def','#d9a94e','crown'],['Leaf Dragon','atk','#4aa86a','leaf'],
 ['Frost Wolf','atk','#bfe8ff','ears'],['Ember Sprite','crit','#ff9a52','halo'],
 ['Ancient Oak','hp','#7a5a2e','leaf'],['Crown Wisp','crit','#ffe94a','crown']];
const ensureComp=()=>{S.comps=S.comps||[];S.compEq=S.compEq||null;S.cid=S.cid||1;
 S.cpity=S.cpity||0;if(S.ccrys==null)S.ccrys=30}; /* starter crystals: first summons */
ensureComp();window.COMP=SPECIES;
const compBuff=k=>[8,16,28,45,70,105,150][k.r]; /* heavy: +8% .. +150% */
const compName=k=>SPECIES[k.sp][0];
function compArt(k,size){const[, ,col,trait]=SPECIES[k.sp];size=size||44;
 const acc=trait==='ears'?`<path d="M13 12 L10 2 L19 8 M37 12 L40 2 L31 8" fill="${col}"/>`
  :trait==='horns'?`<path d="M14 12 Q8 4 12 0 Q17 5 18 11 M36 12 Q42 4 38 0 Q33 5 32 11" fill="#e8e1cf"/>`
  :trait==='wings'?`<path d="M12 24 Q2 18 4 8 Q12 12 15 20 M38 24 Q48 18 46 8 Q38 12 35 20" fill="${col}" opacity=".75"/>`
  :trait==='halo'?`<ellipse cx="25" cy="4" rx="9" ry="3" fill="none" stroke="#ffe94a" stroke-width="2.4"/>`
  :trait==='leaf'?`<path d="M25 10 Q28 0 38 0 Q37 10 28 12Z" fill="#6fcf4a"/>`
  :trait==='crown'?`<path d="M16 10 L19 2 L25 8 L31 2 L34 10Z" fill="#ffd94a"/>`
  :`<path d="M12 22 Q4 26 8 34 Q14 30 15 25 M38 22 Q46 26 42 34 Q36 30 35 25" fill="${col}" opacity=".8"/>`;
 return `<svg viewBox="0 0 50 50" width="${size}" height="${size}">${acc}
  <path d="M25 8 Q38 16 40 34 Q41 44 44 47 Q25 42 6 47 Q9 44 10 34 Q12 16 25 8Z" fill="${col}"/>
  <ellipse cx="25" cy="24" rx="8" ry="10" fill="#07040a"/>
  <circle cx="28" cy="23" r="1.7" fill="#ffe9b0"/>
  <path d="M12 44 Q25 39 38 44" stroke="#f0b94a" stroke-width="2" fill="none"/></svg>`}
const extraBeforeComp=extra;
extra=function(pct){extraBeforeComp(pct);ensureComp();
 const k=S.comps.find(x=>x.id===S.compEq);
 if(k)pct[SPECIES[k.sp][1]]+=compBuff(k)};
window.equippedCompanion=()=>{ensureComp();
 const k=S.comps.find(x=>x.id===S.compEq);
 return k?{name:compName(k),color:SPECIES[k.sp][2],r:k.r}:null};
/* crystals from world victories with a companion equipped */
const rewardBeforeComp=reward;
reward=function(r,n,h){const first=!won(r,n,h);const o=rewardBeforeComp(r,n,h);ensureComp();
 if(first&&S.compEq&&S.comps.some(k=>k.id===S.compEq)){
  const c=(1+Math.floor(r/2)+(n%10===0?2:0))*(h?2:1);
  S.ccrys+=c;o.extra.push('Companion Crystal x'+c)}
 return o};
const SUMMON={crys:10,ore:500};
const mergeCost=r=>({crys:5*Math.pow(3,r),ore:500*Math.pow(3,r)});
function rollComp(){ensureComp();S.cpity++;
 let r;const roll100=Math.random()*100;
 r=S.cpity>=30?3:roll100<.5?6:roll100<2?5:roll100<6?4:roll100<16?3:roll100<40?2:roll100<70?1:0;
 if(r>=3)S.cpity=0;
 const k={id:S.cid++,sp:R(SPECIES.length),r};S.comps.push(k);return k}
A.compsummon=()=>{ensureComp();
 if(S.ccrys<SUMMON.crys||S.ore<SUMMON.ore)return toast('Need '+SUMMON.crys+' crystals + '+SUMMON.ore+' ore');
 S.ccrys-=SUMMON.crys;S.ore-=SUMMON.ore;const k=rollComp();beep(880,.35);
 if(k.r>=4)shake();
 modal(`<h3 style="color:${CCOL[k.r]}">${CRAR[k.r]}</h3><div style="text-align:center">${compArt(k,110)}
  <h3>${compName(k)}</h3><p>+${compBuff(k)}% ${SPECIES[k.sp][1].toUpperCase()}</p></div>
  <p>${btn('compwear:'+k.id,'Equip',true,'go')} ${btn('close','Keep')}</p>`);
 save();render()};
A.compwear=id=>{ensureComp();const k=S.comps.find(x=>x.id===+id);if(!k)return;
 if(S.compEq===k.id){A.close();toast(compName(k)+' already equipped');render();return}
 const before=statSnap();S.compEq=k.id;A.close();save();render();
 showStatChange(before,CRAR[k.r]+' '+compName(k)+' equipped',
  `+${compBuff(k)}% ${SPECIES[k.sp][1].toUpperCase()}`)};

/* tap a companion: details + comparison vs equipped, equip from here */
A.compview=id=>{ensureComp();const k=S.comps.find(x=>x.id===+id);if(!k)return;
 const eq=S.comps.find(x=>x.id===S.compEq);
 const copies=S.comps.filter(x=>x.sp===k.sp&&x.r===k.r).length;
 const isEq=eq&&eq.sp===k.sp&&eq.r===k.r;
 const before=statSnap();
 const keep=S.compEq;S.compEq=k.id;const after=statSnap();S.compEq=keep;
 const dcp=Math.round(after.cp-before.cp);
 const rows=['hp','atk','def','spd','crit'].map(st=>{
  const d=after[st]-before[st];if(Math.abs(d)<.5)return '';
  const f=v=>st==='crit'?v.toFixed(1)+'%':fmt(v);
  return `<p style="margin:2px 0">${st.toUpperCase()} ${f(before[st])} → <b style="color:${d>0?'#5ee06a':'#ff8a8a'}">${f(after[st])} (${d>0?'+':''}${st==='crit'?d.toFixed(1)+'%':fmt(d)})</b></p>`}).join('');
 modal(`<div style="text-align:center">${compArt(k,110)}
  <h3 style="color:${CCOL[k.r]}">${CRAR[k.r]} ${compName(k)}</h3>
  <p><b>+${compBuff(k)}% ${SPECIES[k.sp][1].toUpperCase()}</b> · owned x${copies}</p></div>
  <p>Equipped: ${eq?`<b style="color:${CCOL[eq.r]}">${CRAR[eq.r]} ${compName(eq)}</b> (+${compBuff(eq)}% ${SPECIES[eq.sp][1].toUpperCase()})`:'none'}</p>
  ${isEq?'<p>This companion is equipped.</p>':`<p>CP ${fmt(before.cp)} → <b style="color:${dcp>=0?'#5ee06a':'#ff8a8a'}">${fmt(after.cp)} (${dcp>=0?'+':''}${dcp})</b></p>${rows}`}
  <p>${isEq?btn('close','Close',true,'go'):btn('compwear:'+k.id,'Equip',true,'go')+' '+btn('close','Close')}</p>`)};
const compGroups=()=>{ensureComp();const g={};
 for(const k of S.comps){const key=k.sp+':'+k.r;(g[key]=g[key]||[]).push(k)}
 return Object.values(g).sort((a,b)=>b[0].r-a[0].r||a[0].sp-b[0].sp)};
const uneqComp=(sp,r)=>S.comps.filter(k=>k.sp===sp&&k.r===r&&k.id!==S.compEq).length;
function doCompMerge(sp,r){ensureComp();
 if(r>=CRAR.length-1||uneqComp(sp,r)<3)return null;
 const c=mergeCost(r);if(S.ccrys<c.crys||S.ore<c.ore)return null;
 let left=3;
 S.comps=S.comps.filter(k=>{if(left>0&&k.sp===sp&&k.r===r&&k.id!==S.compEq){left--;return false}return true});
 S.ccrys-=c.crys;S.ore-=c.ore;
 const k={id:S.cid++,sp,r:r+1};S.comps.push(k);return k}
A.compmerge=x=>{ensureComp();const[sp,r]=x.split('.').map(Number),c=mergeCost(r);
 if(r>=CRAR.length-1)return toast(CRAR[r]+' is the max rarity');
 if(uneqComp(sp,r)<3)return toast('Need 3 unequipped '+CRAR[r]+' '+SPECIES[sp][0]);
 confirmBox('Merge '+SPECIES[sp][0],
  `<p>3 ${CRAR[r]} → 1 ${CRAR[r+1]} (+${(r+2)*3}% ${SPECIES[sp][1].toUpperCase()})</p>
   <p>Cost: <b>${fmt(c.crys)} crystals + ${fmt(c.ore)} ore</b></p>`,
  'Merge',()=>{const k=doCompMerge(sp,r);
   if(k){beep(1046,.3);shake();toast('Merged into '+CRAR[k.r]+' '+compName(k))}
   save();render()},S.ccrys>=c.crys&&S.ore>=c.ore)};
A.compauto=()=>{ensureComp();
 const counts={};for(const k of S.comps)if(k.id!==S.compEq)counts[k.sp+':'+k.r]=(counts[k.sp+':'+k.r]||0)+1;
 let crys=S.ccrys,ore=S.ore;const plan=[];
 for(;;){let best=null;
  for(const key in counts){const[sp,r]=key.split(':').map(Number);
   if(r>=CRAR.length-1||counts[key]<3)continue;
   const c=mergeCost(r);if(crys<c.crys||ore<c.ore)continue;
   if(!best||r>best.r||(r===best.r&&counts[key]>counts[best.sp+':'+best.r]))best={sp,r}}
  if(!best)break;
  const c=mergeCost(best.r);crys-=c.crys;ore-=c.ore;
  counts[best.sp+':'+best.r]-=3;
  counts[best.sp+':'+(best.r+1)]=(counts[best.sp+':'+(best.r+1)]||0)+1;
  plan.push(best)}
 if(!plan.length)return toast('No merge possible yet');
 const lines={};for(const m of plan){const t=CRAR[m.r]+' '+SPECIES[m.sp][0]+' -> '+CRAR[m.r+1];lines[t]=(lines[t]||0)+1}
 confirmBox('Auto Merge',
  `<p><b>${plan.length} merge${plan.length>1?'s':''}</b>, highest rarity first:</p>
   ${Object.keys(lines).map(t=>`<p>${lines[t]}x ${t}</p>`).join('')}
   <p>Total: <b>${fmt(S.ccrys-crys)} crystals + ${fmt(S.ore-ore)} ore</b></p>`,
  'Auto Merge',()=>{let done=0;for(const m of plan)if(doCompMerge(m.sp,m.r))done++;
   beep(1046,.35);shake();toast(done+' merge'+(done>1?'s':'')+' done');save();render()})};
window.companionListHTML=function(){ensureComp();
 const stacks=compGroups().flatMap(group=>{
  const chunks=[];for(let n=0;n<group.length;n+=9)chunks.push(group.slice(n,n+9));
  return chunks.map((chunk,ci)=>{const k=chunk[0],hasEq=chunk.some(x=>x.id===S.compEq);
   const c=mergeCost(k.r),canMerge=ci===0&&k.r<CRAR.length-1&&uneqComp(k.sp,k.r)>=3;
   return `<div class="item kai-stack" style="--c:${CCOL[k.r]};border-color:${CCOL[k.r]}">
    <button class="kai-main" data-a="compview:${k.id}">${compArt(k,44)}<br>${compName(k)}<br><small style="color:${CCOL[k.r]}">${CRAR[k.r]}</small><br><b>+${compBuff(k)}% ${SPECIES[k.sp][1].toUpperCase()}</b>${hasEq?'<br>EQUIPPED':''}</button>
    <b class="kai-count">${chunk.length}/9</b>
    ${k.r>=CRAR.length-1?'<small class="kai-max">MAX RARITY</small>':canMerge?`<button class="kai-merge" data-a="compmerge:${k.sp}.${k.r}" ${S.ccrys>=c.crys&&S.ore>=c.ore?'':'disabled'}>MERGE 3 -&gt; ${CRAR[k.r+1]}<br><small>${fmt(c.crys)} crystals + ${fmt(c.ore)} ore</small></button>`:''}
   </div>`})}).join('');
 return `<div style="grid-column:1/-1;color:#f4e8cc">
  <p style="margin:2px 0"><b>◆ ${fmt(S.ccrys)} Companion Crystals</b> · ${fmt(S.ore)} ore</p>
  <p style="margin:4px 0"><button class="go" style="width:100%" data-a="compsummon" ${S.ccrys>=SUMMON.crys&&S.ore>=SUMMON.ore?'':'disabled'}>SUMMON COMPANION · ${SUMMON.crys} crystals + ${SUMMON.ore} ore</button></p>
  ${S.comps.length?`<p style="margin:4px 0"><button style="width:100%" data-a="compauto">AUTO MERGE (highest rarity first)</button></p>
  <div class="grid kai-grid">${stacks}</div>`
  :'<p>Win world battles with a companion equipped to earn crystals.</p>'}
 </div>`};
window.companionSlotHTML=function(){ensureComp();
 const k=S.comps.find(x=>x.id===S.compEq);
 return k?`${compArt(k,34)}<small>${compName(k)}<br>${CRAR[k.r]}</small>`
  :'<small>companion<br>tap to summon</small>'};
render();
})();
