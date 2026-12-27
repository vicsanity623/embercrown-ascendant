'use strict';
/* NC-style runes: 12 named stones, +levels, fragments, equip 5, Level Bonus reward.
   Old socket runes convert to fragments once. */
const RUNES=[
 ['Adventurer','hp','atk','#9aa3ad'],['Ember','atk','crit','#ff6a4a'],['Bulwark','def','hp','#4a8cff'],
 ['Gale','spd','crit','#5ee0d0'],['Vitality','hp','def','#6fcf4a'],['Assassin','crit','atk','#ffd23f'],
 ['Tempest','spd','atk','#8c9cff'],['Guardian','def','spd','#7dd3fc'],['Blood','hp','crit','#e03a5a'],
 ['Void','crit','spd','#b455e8'],['Throne','atk','def','#f0a83a'],['Crown','hp','atk','#e0f2fe']];
let selRune=0;
function runeInit(){
 S.frag=S.frag||0;S.advShard=S.advShard||0;S.runeLv=S.runeLv||{};S.runeEq=S.runeEq||[0,1,2,3,4];
 if(S.runes&&S.runes.length&&!S.runesConverted){
  S.frag+=S.runes.reduce((a,r)=>a+(r.t||1)*10,0);
  S.runesConverted=true;S.runes=[];S.sock={};
 }
}
runeInit();
const runeLevel=i=>S.runeLv[i]||0;
const levelBonus=()=>S.runeEq.reduce((a,i)=>a+runeLevel(i),0);
const runeReward=()=>30+levelBonus()*.045; /* % multiplier bonus, NC-style */
function runePct(i,lv){
 const r=RUNES[i],mult=1+runeReward()/100;
 const grow=Math.pow(1.03,lv); /* each upgrade worth more than the last */
 return [[r[1],(2+lv*1.2)*grow*mult],[r[2],(1+lv*.7)*grow*mult]];
}
/* chain onto the previous extra() (sets + Kai buff) instead of
   replacing it, or the equipped Kai's stat buff silently drops out */
const extraBeforeRunes=extra;
extra=function(pct){
 extraBeforeRunes(pct);
 for(const i of S.runeEq)for(const[st,v]of runePct(i,runeLevel(i)))pct[st]+=v;
};
dropRune=function(l){
 runeInit();
 const n=3+Math.floor(l/25)+R(4);S.frag+=n;
 return 'Rune Fragments x'+n;
};
const fragCost=lv=>5+lv*3;
function runeStone(i,size){
 const c=RUNES[i][3];
 return `<svg viewBox="0 0 60 60" width="${size||54}" height="${size||54}">
  <path d="M14 8h32l8 14-10 30H16L6 22z" fill="#2c2438" stroke="${c}" stroke-width="3"/>
  <path d="M22 18h16M30 18v24M22 30h16" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="30" cy="30" r="17" fill="${c}" opacity=".16"/></svg>`;
}
runeView=function(){
 runeInit();
 const i=selRune,lv=runeLevel(i),eq=S.runeEq.includes(i);
 const before=power();
 S.runeLv[i]=lv+1;const after=power();S.runeLv[i]=lv;
 const stB=stats();S.runeLv[i]=lv+1;const stA=stats();S.runeLv[i]=lv;
 const cost=fragCost(lv),adv=i===0,can=adv?S.advShard>=1:S.frag>=cost&&S.ember>=1;
 const statRows=runePct(i,lv).map(([st])=>
  `<div class="rn-row"><span>◆ ${st.toUpperCase()}</span><b>${fmt(stB[st])} <span class="rn-up">› ${fmt(stA[st])}</span></b></div>`).join('');
 const grid=RUNES.map((r,k)=>`<button class="rn-tile ${k===i?'sel':''} ${S.runeEq.includes(k)?'eq':''}"
   style="border-color:${r[3]}" data-a="selrune:${k}">${runeStone(k,34)}
   <small>${r[0]}</small>${runeLevel(k)?`<b class="rn-plus">+${runeLevel(k)}</b>`:''}
   ${S.runeEq.includes(k)?'<b class="rn-eq">E</b>':''}</button>`).join('');
 return `<div class="rn">
  <div class="rn-head"><span>Level Bonus <b>${levelBonus()}</b></span>
   <span>Rune Stat Reward <b class="rn-up">+${runeReward().toFixed(1)}%</b></span>
   <span>Fragments <b>${fmt(S.frag)}</b></span>
   <span>Shards <b>${fmt(S.advShard)}</b></span></div>
  <div class="rn-grid">${grid}</div>
  <div class="rn-detail">
   <div class="rn-left"><div class="rn-big">${runeStone(i,62)}</div>
   <h3>${RUNES[i][0]}'s Rune</h3>
   <p class="rn-sub">${eq?'Equipped':'Not equipped'}<br>Level Bonus ${lv}</p></div>
   <div class="rn-right">
   <div class="rn-cp"><b>+${lv} <span class="rn-up">› +${lv+1}</span></b>
    <span>CP ${fmt(before)} <span class="rn-up">› ${fmt(after)}</span></span></div>
   ${statRows}
   <p class="rn-cost">${adv?`Cost: 1 Adventurer's Shard (you have ${S.advShard})<br><small>Free 8h refill grants +1 shard. Fragments cannot upgrade this rune.</small>`:`Cost: ${cost} Fragments + 1 ember`}</p>
   <button class="rn-upgrade" data-a="uprune:${i}" ${can?'':'disabled'}>UPGRADE</button>
   <p class="rn-eqbtn">${eq?btn('uneqrune:'+i,'Unequip'):btn('eqrune:'+i,'Equip ('+S.runeEq.length+'/5)',S.runeEq.length<5,'go')}</p>
   </div>
  </div></div>
 <style>
 .rn{background:linear-gradient(180deg,#241a2e,#171020);border:2px solid #6a5230;border-radius:12px;padding:8px;color:#e8dcc0}
 .rn-head{display:flex;justify-content:space-between;gap:6px;font-size:12px;margin-bottom:6px;flex-wrap:wrap}
 .rn-up{color:#5ee08a}
 .rn-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
 .rn-tile{position:relative;background:radial-gradient(circle at 50% 38%,#3a2c4a,#1c1428 75%);
  border:2px solid;border-radius:8px;color:#e8dcc0;padding:3px 2px;min-height:0}
 .rn-tile small{display:block;font-size:10px;line-height:1.1}
 .rn-tile.sel{box-shadow:0 0 0 2px #ffe94a,0 0 14px #ffe94a77}
 .rn-plus{position:absolute;right:5px;bottom:4px;color:#fff;text-shadow:0 1px 3px #000}
 .rn-eq{position:absolute;left:5px;top:4px;background:#2e7d32;color:#fff;border-radius:50%;
  width:18px;height:18px;font-size:11px;line-height:18px}
 .rn-detail{margin-top:8px;display:grid;grid-template-columns:104px 1fr;gap:8px;align-items:center;background:radial-gradient(circle at 50% 0,#5a4028,#1e1628 65%);
  border:1px solid #6a5230;border-radius:12px;padding:9px}
 .rn-left{text-align:center}.rn-right{min-width:0}.rn-eqbtn{margin:6px 0 0}.rn-eqbtn button{width:100%;min-height:34px;padding:5px}
 .rn-detail h3{margin:2px 0 0;font-size:16px;color:#ffe9b0}
 .rn-sub{margin:2px 0 0;color:#cbb98a;font-size:11px;line-height:1.3}
 .rn-cp{background:#2c2138;border-radius:8px;padding:6px 8px;margin:0 0 5px;text-align:center}
 .rn-cp b{font-size:20px;display:block;line-height:1.15}
 .rn-row{display:flex;justify-content:space-between;background:#2c2138;border-radius:5px;
  padding:4px 9px;margin:3px 0;font-size:14px}
 .rn-cost{color:#cbb98a;font-size:12px;margin:5px 0;text-align:center}
 .rn-upgrade{width:100%;padding:10px;font-size:17px;font-weight:bold;letter-spacing:2px;
  background:linear-gradient(180deg,#ffe9a0,#f0b94a);border:none;border-radius:8px;color:#4a2c08}
 .rn-upgrade:disabled{filter:grayscale(.8) brightness(.7)}
 </style>`;
};
A.selrune=x=>{selRune=+x;render()};
A.uprune=x=>{
 runeInit();const i=+x,lv=runeLevel(i),cost=fragCost(lv);
 /* Adventurer's Rune: 1 Adventurer's Shard forever, never fragments */
 if(i===0){if(S.advShard<1)return}else if(S.frag<cost||S.ember<1)return;
 const before=statSnap(),pctBefore=runePct(i,lv);
 if(i===0)S.advShard-=1;else{S.frag-=cost;S.ember-=1}
 S.runeLv[i]=lv+1;
 const pctAfter=runePct(i,lv+1);
 const note=pctBefore.map(([st,v],n)=>`${st.toUpperCase()} +${v.toFixed(1)}% → +${pctAfter[n][1].toFixed(1)}%`).join('<br>');
 beep(880,.2);save();render();
 showStatChange(before,RUNES[i][0]+"'s Rune +"+(lv+1),note);
};
A.eqrune=x=>{runeInit();const i=+x;
 if(S.runeEq.length>=5||S.runeEq.includes(i))return;
 const before=statSnap();S.runeEq.push(i);save();render();
 showStatChange(before,RUNES[i][0]+"'s Rune equipped")};
A.uneqrune=x=>{runeInit();const i=+x;
 if(!S.runeEq.includes(i))return;
 const before=statSnap();S.runeEq=S.runeEq.filter(k=>k!==i);save();render();
 showStatChange(before,RUNES[i][0]+"'s Rune unequipped")};
