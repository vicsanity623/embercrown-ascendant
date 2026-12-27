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
const kaiBuff=k=>(k.r+1)*4; /* +4% .. +28% to its stat */
const oldExtra=extra;
extra=function(pct){oldExtra(pct);ensureKai();
 const k=S.kais.find(x=>x.id===S.kaiEq);if(k)pct[KSETS[k.set].st]+=kaiBuff(k)};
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
 const list=S.kais.slice().sort((a,b)=>b.r-a.r).map(k=>
  `<button class="item" style="--c:${KCOL[k.r]};border-color:${KCOL[k.r]}" data-a="kaiwear:${k.id}">${kaiArt(k,44)}<br>${KSETS[k.set].n}<br><small style="color:${KCOL[k.r]}">${KRAR[k.r]}</small><br><b>+${kaiBuff(k)}% ${KSETS[k.set].st.toUpperCase()}</b>${S.kaiEq===k.id?'<br>EQUIPPED':''}</button>`).join('');
 const kaiCard=`<div class="card kai-card"><h3>Kai ${eq?'- '+KSETS[eq.set].n+' ('+KRAR[eq.r]+')':'- none equipped'}</h3>
 ${eq?`<p style="margin:2px 0 6px"><small>${KSETS[eq.set].ab}</small></p>`:''}
 ${S.kais.length?`<div class="grid kai-grid">${list}</div>`:'<p>No Kai yet. Summon one in Workshop - Summon.</p>'}</div>`;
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
