'use strict';
/* Pass D: hero screen. No new save fields. */
const ELEM=[['Fire','#e2571e'],['Water','#2b8fd6'],['Wind','#2e9e5b'],['Earth','#a9772f'],['Shadow','#8d55c9']];
let bag='weapon',grindMode=false,picked=new Set(),banner=null;
const itemName=i=>i.name||NAMES[i.s];
/* CP an item adds: power with it worn minus power with the slot empty */
function cpWith(slot,id){const old=S.eq[slot];if(id)S.eq[slot]=id;else delete S.eq[slot];const p=power();if(old)S.eq[slot]=old;else delete S.eq[slot];return p}
const itemCP=i=>cpWith(i.s,i.id)-cpWith(i.s,0);
function statsWith(slot,id){const old=S.eq[slot];S.eq[slot]=id;const s=stats();if(old)S.eq[slot]=old;else delete S.eq[slot];return s}
const grindValue=i=>({ore:(i.r+1)*4+i.plus*2,ember:Math.round([2,5,12,28,60,130,300,700,1500,3200,7000][i.r]*(1+i.plus*.15))});
const tile=(i,cls='')=>`<button class="item tile r${i.r} ${cls}" style="--c:${COL[i.r]}" data-a="item:${i.id}" aria-label="${itemName(i)}">${svg(i.s)}${i.plus?`<b class="plus">+${i.plus}</b>`:''}${S.eq[i.s]===i.id?'<b class="eq">E</b>':''}</button>`;
function knight(){
 const eq=slot=>S.inv.find(i=>i.id===S.eq[slot]);
 const w=eq('weapon'),ar=eq('armor'),rg=eq('ring'),nk=eq('necklace'),bt=eq('belt');
 const tier=i=>i?Math.min(7,i.r||0):-1;
 const TRIM=['#8a8a8a','#7ac74f','#4aa8e0','#b45ae0','#e05a8a','#e03a3a','#ff8a3a','#ffd94a'];
 const trim=TRIM[Math.max(0,tier(ar))],swordC=w?TRIM[tier(w)]:'#cfd8ea';
 const layers=Math.max(1,tier(ar)+1);
 const aura=['#8aa0ff','#6fe08a','#5ee0ff','#d08bff','#ffc94a'][Math.min(4,Math.floor(S.lv/100))];
 let cloak='';
 for(let i=layers-1;i>=0;i--){
  const ex=i*4,shade=['#8a1f1a','#a02818','#b8352a','#c0392b','#d64541','#e05a4a','#f06a55','#ff7a60'][i]||'#8a1f1a';
  cloak+=`<path fill="${shade}" d="M60 ${26-i*2} Q${34-ex} 40 ${30-ex} 84 Q${26-ex} 116 ${22-ex} 138 Q40 130 60 134 Q80 130 ${98+ex} 138 Q${94+ex} 116 ${90+ex} 84 Q${86+ex} 40 60 ${26-i*2}Z"/>`;
  cloak+=`<path fill="none" stroke="${i===0?trim:'#f0b94a'}" stroke-width="2.4" d="M${26-ex} 132 Q60 122 ${94+ex} 132"/>`;
 }
 return `<svg class="knight" viewBox="0 0 120 150" role="img" aria-label="Your cloaked hero">
 <ellipse cx="60" cy="80" rx="55" ry="68" fill="${aura}" opacity=".2"/>
 <ellipse cx="60" cy="142" rx="40" ry="7" fill="${aura}" opacity=".55"/>
 <g class="bob">
 <path fill="none" stroke="#a02818" stroke-width="6" stroke-linecap="round" d="M48 44 Q26 40 10 48 Q-2 54 4 62"/>
 <path fill="none" stroke="#f0b94a" stroke-width="1.6" d="M48 47 Q26 43 10 51"/>
 ${cloak}
 <path fill="rgba(40,6,4,.45)" d="M48 60 Q44 100 40 130 L48 132 Q50 96 52 62Z M72 60 Q76 100 80 130 L72 132 Q70 96 68 62Z"/>
 ${ar?`<path fill="${trim}" opacity=".9" d="M34 52 Q46 42 60 44 Q74 42 86 52 L82 62 Q60 54 38 62Z"/><circle cx="36" cy="54" r="7" fill="${trim}"/><circle cx="84" cy="54" r="7" fill="${trim}"/>`:''}
 ${bt?`<path fill="${TRIM[tier(bt)]}" d="M36 96 Q60 104 84 96 L84 104 Q60 112 36 104Z"/><rect x="55" y="98" width="10" height="9" fill="#ffd94a"/>`:''}
 <path fill="#a02818" d="M44 52 Q40 20 60 16 Q80 20 76 52 Q60 60 44 52Z"/>
 <ellipse cx="61" cy="38" rx="11" ry="15" fill="#07040a"/>
 <circle cx="65" cy="36" r="2" fill="#ffe9b0"/>
 ${nk?`<path fill="none" stroke="#ffd94a" stroke-width="2" d="M50 56 Q60 68 70 56"/><circle cx="60" cy="66" r="4" fill="${TRIM[tier(nk)]}"/>`:''}
 <path fill="none" stroke="#7a1a14" stroke-width="8" stroke-linecap="round" d="M74 72 L90 84"/>
 ${rg?`<circle cx="90" cy="84" r="5" fill="none" stroke="${TRIM[tier(rg)]}" stroke-width="3"/>`:''}
 <path fill="${swordC}" d="M90 82 L114 76 L118 80 L94 88Z"/>
 <rect x="86" y="78" width="5" height="12" fill="#f0b94a" transform="rotate(18 88 84)"/>
 </g></svg>`}
function slotBox(sl){const i=S.inv.find(x=>x.id===S.eq[sl]);return i?tile(i):`<button class="item tile empty" data-a="bag:${sl}" aria-label="Empty ${sl} slot">${svg(sl)}<small>${sl}</small></button>`}
const oldHero=V.hero;
V.hero=function(){const s=stats(),old=oldHero().split('<div class="card">');
 const paw='<svg viewBox="0 0 34 34"><circle cx="10" cy="11" r="4" fill="currentColor"/><circle cx="24" cy="11" r="4" fill="currentColor"/><circle cx="5" cy="19" r="3.4" fill="currentColor"/><circle cx="29" cy="19" r="3.4" fill="currentColor"/><ellipse cx="17" cy="24" rx="8" ry="6.5" fill="currentColor"/></svg>';
 const tabs=[...SLOTS,'rune','companion'].map(k=>`<button data-a="bag:${k}" class="${bag===k?'go':''}" aria-label="${k}">${k==='rune'?gem('crit'):k==='companion'?paw:svg(k)}</button>`).join('');
 let list;
 if(bag==='companion')list=window.companionListHTML?companionListHTML():'';
 else if(bag==='rune')list=RUNES.map((r,k)=>`<button class="item tile" data-a="runes" style="--c:${r[3]}">${runeStone(k,40)}<small>${r[0]}${runeLevel(k)?' +'+runeLevel(k):''}</small></button>`).join('')+`<p>Rune Fragments: ${fmt(S.frag||0)}</p>`;
 else list=S.inv.filter(i=>i.s===bag).map(i=>[i,itemCP(i)]).sort((a,b)=>b[1]-a[1]).map(([i])=>tile(i,picked.has(i.id)?'pick':'')).join('');
 const bagCard=card(bag==='companion'?'Companions':'Bag, sorted by power',`<div class="tabs">${tabs}</div><div class="bag">${list||'<p>Nothing here yet.</p>'}</div>`+(bag==='rune'||bag==='companion'?'':`<p>${btn('gmode',grindMode?'Stop grinding':'Grind mode',true,grindMode?'go':'')} ${grindMode?btn('bgrind','Grind '+picked.size+' selected',picked.size>0):''}</p>`));
 const best=PETS.map((p,n)=>n).filter(n=>S.pets[n]).sort((a,b)=>S.pets[b]-S.pets[a])[0];
 const sockets=(S.runeEq||[]).map(k=>`<button class="item tile sock" data-a="runes" aria-label="${RUNES[k][0]} rune">${runeStone(k,40)}<small>+${runeLevel(k)}</small></button>`).join('');
 const hero=`<div class="stage" id="stage"><div class="col">${['weapon','armor','belt'].map(slotBox).join('')}</div>${knight()}<div class="col">${['ring','necklace'].map(slotBox).join('')}<button class="item tile" data-a="bag:companion" aria-label="Companion">${window.companionSlotHTML?companionSlotHTML():'<small>companion</small>'}</button></div><div class="socks">${sockets}</div></div>`;
 const rows=[['HP',fmt(s.hp)],['ATK',fmt(s.atk)],['DEF',fmt(s.def)],['CRI',s.crit.toFixed(0)+'%'],['HIT',(s.hit||100).toFixed(0)+'%'],['EVA',(s.evade||0).toFixed(0)+'%'],['SPD',fmt(s.spd)]];
 const statCard=card('Stats',`<p class="cp">CP ${Math.floor(power()).toLocaleString('en-US')}</p>`+rows.map(([k,v])=>`<div class="row line"><span>${k}</span><b>${v}</b></div>`).join('')+`<p>${btn('explain','What do these do?')}</p><p>${S.pts} stat points (each +1%)</p>`+Object.keys(S.al).map(k=>btn('al:'+k,k+' '+S.al[k],S.pts>0)).join(' ')+' '+btn('respec','Free respec'));
 return bagCard+hero+statCard+'<div class="card" id="pets">'+old[3]+'<div class="card">'+old[4]};
function detail(i){const worn=S.inv.find(x=>x.id===S.eq[i.s]),on=worn&&worn.id===i.id,el=ELEM[i.id%5],set=SETS[setOf(i)],g=grindValue(i);
 const star=v=>'<span class="stars">'+[1,2,3].map(n=>`<i class="${v/((i.r+1)*5)>(n-1)/3?'on':''}"></i>`).join('')+'</span>';
 let cmp='';if(!on){const a=worn?statsWith(i.s,worn.id):statsWith(i.s,0),b=statsWith(i.s,i.id);cmp=`<h3>Against ${worn?itemName(worn)+' +'+worn.plus:'empty slot'}</h3>`+['hp','atk','def','spd','crit'].map(k=>[k,b[k]-a[k]]).filter(x=>Math.abs(x[1])>=.5).map(([k,d])=>`<div class="row"><span>${k.toUpperCase()}</span><b class="${d>0?'up':'down'}">${d>0?'+':'-'}${fmt(Math.abs(d))}</b></div>`).join('')}
 modal(`<div class="dhead" style="border-color:${COL[i.r]}">${svg(i.s)}<div><b style="color:${COL[i.r]}">${itemName(i)} +${i.plus}</b><br>${RAR[i.r]} ${i.s}<br><span class="cp">CP ${fmt(itemCP(i))}</span></div></div><p><b style="color:${el[1]}">${el[0]}</b> element (looks only)</p><p><b>${STAT[i.s].toUpperCase()} ${fmt(val(i))}${['crit','spd'].includes(STAT[i.s])?'%':''}</b></p><div class="row"><span>${i.sub.toUpperCase()} +${i.sv}%</span>${star(i.sv)}</div>${i.sub2?`<div class="row"><span>${i.sub2.toUpperCase()} +${i.sv2}%</span>${star(i.sv2)}</div>`:''}<p>${set.n} set: 2 pieces ${set.two[0]} +${set.two[1]}%, 4 pieces ${set.four[0]} +${set.four[1]}%</p><p><small>Required level: none. Grind value: ${g.ore} ore, ${g.ember} embers.</small></p>${cmp}<p>${btn((on?'unequip:':'equip:')+i.id,on?'Unequip':'Equip',true,'go')} ${btn('close','Close')}</p>`)}
function change(i,fn){const a=power();fn();const b=power();A.close();if(tab==='hero')banner={a,b};else toast('CP '+fmt(b))}
A.equip=id=>{const i=S.inv.find(x=>x.id===+id);if(i)change(i,()=>S.eq[i.s]=i.id)};
A.unequip=id=>{const i=S.inv.find(x=>x.id===+id);if(i)change(i,()=>delete S.eq[i.s])};
A.item=id=>{const i=S.inv.find(x=>x.id===+id);if(!i)return;if(!grindMode)return detail(i);if(S.eq[i.s]===i.id)return toast('Unequip it first');picked.has(i.id)?picked.delete(i.id):picked.add(i.id)};
A.bag=k=>{bag=k};A.gmode=()=>{grindMode=!grindMode;picked.clear()};
A.bgrind=()=>{const l=S.inv.filter(i=>picked.has(i.id)&&S.eq[i.s]!==i.id);if(!l.length)return;const g=l.reduce((a,i)=>({ore:a.ore+grindValue(i).ore,ember:a.ember+grindValue(i).ember}),{ore:0,ember:0});
 confirmBox('Grind '+l.length+' items',`<p>They are destroyed for ${g.ore} ore and ${g.ember} embers.</p>`,'Grind',()=>{remove(l.map(i=>i.id));S.ore+=g.ore;S.ember+=g.ember;picked.clear();toast('+'+g.ore+' ore, +'+g.ember+' embers')})};
A.explain=()=>modal('<h3>Stat effects</h3><p>HP: damage you can take.</p><p>ATK: damage per hit.</p><p>DEF: reduces damage taken.</p><p>CRI: chance to deal double damage.</p><p>HIT: accuracy vs enemy evasion. EVA: chance enemy attacks miss you. Both grow with SPD.</p><p>SPD: how often you act.</p>'+closeBtn);
A.runes=()=>{tab='forge';sub='rune'};
A.pets=()=>setTimeout(()=>{const e=$('pets');if(e)e.scrollIntoView()},0);
A.tab=(f=>x=>{if(x!=='hero'){grindMode=false;picked.clear()}f(x)})(A.tab);
const heroRender=render;
render=function(){heroRender();const h=$('stage');if(!banner||!h)return;const{a,b}=banner;banner=null;const d=b-a,el=document.createElement('div');el.className='cpban';h.append(el);h.scrollIntoView({block:'center'});const t0=performance.now();
 const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/700));el.innerHTML=`CP ${Math.floor(a+d*k).toLocaleString('en-US')} <b class="${d<0?'down':'up'}">${d<0?'down':'up'} ${Math.floor(Math.abs(d)).toLocaleString('en-US')}</b>`;if(k<1)requestAnimationFrame(step)};step(t0);beep(d<0?200:880,.2);setTimeout(()=>el.remove(),2500)};
render();
