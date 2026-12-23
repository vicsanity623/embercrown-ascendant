'use strict';
/* Pass D: hero screen. No new save fields. */
const ELEM=[['Fire','#e2571e'],['Water','#2b8fd6'],['Wind','#2e9e5b'],['Earth','#a9772f'],['Shadow','#8d55c9']];
let bag='weapon',grindMode=false,picked=new Set(),banner=null;
const itemName=i=>i.name||NAMES[i.s];
/* CP an item adds: power with it worn minus power with the slot empty */
function cpWith(slot,id){const old=S.eq[slot];if(id)S.eq[slot]=id;else delete S.eq[slot];const p=power();if(old)S.eq[slot]=old;else delete S.eq[slot];return p}
const itemCP=i=>cpWith(i.s,i.id)-cpWith(i.s,0);
function statsWith(slot,id){const old=S.eq[slot];S.eq[slot]=id;const s=stats();if(old)S.eq[slot]=old;else delete S.eq[slot];return s}
const grindValue=i=>({ore:(i.r+1)*4+i.plus*2,ember:i.r>1?i.r*5:0});
const tile=(i,cls='')=>`<button class="item tile r${i.r} ${cls}" style="--c:${COL[i.r]}" data-a="item:${i.id}" aria-label="${itemName(i)}">${svg(i.s)}${i.plus?`<b class="plus">+${i.plus}</b>`:''}${S.eq[i.s]===i.id?'<b class="eq">E</b>':''}</button>`;
function knight(){const w=S.inv.find(i=>i.id===S.eq.weapon),c=w?COL[w.r]:'#cfd8ea',aura=['#8aa0ff','#6fe08a','#5ee0ff','#d08bff','#ffc94a'][Math.min(4,Math.floor(S.lv/100))];
 return `<svg class="knight" viewBox="0 0 120 150" role="img" aria-label="Your knight"><ellipse cx="60" cy="80" rx="55" ry="68" fill="${aura}" opacity=".22"/><ellipse cx="60" cy="140" rx="40" ry="8" fill="${aura}" opacity=".6"/><g class="bob"><path fill="#a8323a" d="M38 55Q18 100 25 132q18-10 35-6t35 6q7-32-13-77z"/><path fill="#39406e" d="M44 105h13v32H42zm19 0h13l2 32H63z"/><path fill="#aeb9d6" d="M38 58h44l-7 50H45z"/><path fill="#e9b949" d="M45 92h30v7H45zM57 60h6v30h-6z"/><path fill="#cfd8ea" d="M40 44q0-28 20-28t20 28v14l-10 7H50l-10-7z"/><path fill="#161c36" d="M46 40h28v6H64v14h-8V46H46z"/><path fill="#c0392b" d="M57 18q24-20 34 4-18-8-31 2z"/><path fill="${c}" d="M94 20l7 12v60H89V32z"/><path fill="#e9b949" d="M82 90h26v7H82zm10 7h6v14h-6z"/><path fill="#2f5f9a" stroke="#e9b949" stroke-width="3" d="M14 68h34v26q-4 18-17 24-13-6-17-24z"/></g></svg>`}
function slotBox(sl){const i=S.inv.find(x=>x.id===S.eq[sl]);return i?tile(i):`<button class="item tile empty" data-a="bag:${sl}" aria-label="Empty ${sl} slot">${svg(sl)}<small>${sl}</small></button>`}
const oldHero=V.hero;
V.hero=function(){const s=stats(),old=oldHero().split('<div class="card">');
 const tabs=[...SLOTS,'rune'].map(k=>`<button data-a="bag:${k}" class="${bag===k?'go':''}" aria-label="${k}">${k==='rune'?gem('crit'):svg(k)}</button>`).join('');
 let list;
 if(bag==='rune')list=S.runes.map(r=>`<button class="item tile" data-a="runes">${gem(r.st)}<small>${ROM[r.t-1]}</small></button>`).join('');
 else list=S.inv.filter(i=>i.s===bag).map(i=>[i,itemCP(i)]).sort((a,b)=>b[1]-a[1]).map(([i])=>tile(i,picked.has(i.id)?'pick':'')).join('');
 const bagCard=card('Bag, sorted by power',`<div class="tabs">${tabs}</div><div class="bag">${list||'<p>Nothing here yet.</p>'}</div>`+(bag==='rune'?'':`<p>${btn('gmode',grindMode?'Stop grinding':'Grind mode',true,grindMode?'go':'')} ${grindMode?btn('bgrind','Grind '+picked.size+' selected',picked.size>0):''}</p>`));
 const best=PETS.map((p,n)=>n).filter(n=>S.pets[n]).sort((a,b)=>S.pets[b]-S.pets[a])[0];
 const sockets=SLOTS.map(sl=>{const i=S.inv.find(x=>x.id===S.eq[sl]),r=i&&runeOf(i);return `<button class="item tile sock" data-a="runes" aria-label="${sl} rune">${r?gem(r.st):`<small>${i?'empty':'needs '+sl}</small>`}</button>`}).join('');
 const hero=`<div class="stage" id="stage"><div class="col">${['weapon','armor','belt'].map(slotBox).join('')}</div>${knight()}<div class="col">${['ring','necklace'].map(slotBox).join('')}<button class="item tile" data-a="pets" aria-label="Companion">${best===undefined?'<small>no pet</small>':`<small>${PETS[best][0]}<br>Lv${S.pets[best]}</small>`}</button></div><div class="socks">${sockets}</div></div>`;
 const rows=[['HP',fmt(s.hp)],['ATK',fmt(s.atk)],['DEF',fmt(s.def)],['CRI',s.crit.toFixed(0)+'%'],['HIT','100%'],['SPD',fmt(s.spd)]];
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
A.explain=()=>modal('<h3>Stat effects</h3><p>HP: damage you can take.</p><p>ATK: damage per hit.</p><p>DEF: reduces damage taken.</p><p>CRI: chance to deal double damage.</p><p>HIT: your attacks never miss.</p><p>SPD: how often you act.</p>'+closeBtn);
A.runes=()=>{tab='forge';sub='rune'};
A.pets=()=>setTimeout(()=>{const e=$('pets');if(e)e.scrollIntoView()},0);
A.tab=(f=>x=>{if(x!=='hero'){grindMode=false;picked.clear()}f(x)})(A.tab);
const heroRender=render;
render=function(){heroRender();const h=$('stage');if(!banner||!h)return;const{a,b}=banner;banner=null;const d=b-a,el=document.createElement('div');el.className='cpban';h.append(el);h.scrollIntoView({block:'center'});const t0=performance.now();
 const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/700));el.innerHTML=`CP ${Math.floor(a+d*k).toLocaleString('en-US')} <b class="${d<0?'down':'up'}">${d<0?'down':'up'} ${Math.floor(Math.abs(d)).toLocaleString('en-US')}</b>`;if(k<1)requestAnimationFrame(step)};step(t0);beep(d<0?200:880,.2);setTimeout(()=>el.remove(),2500)};
render();
