'use strict';
/* Pass A: recipe book. New save fields: mats, unlocked, crafted. */
const TS=[3,8,16,30,60,120,220,350,500,650,800], TR=[0,0,1,1,2,2,3,4,5,6,7];
const NOUN={weapon:['Shiv','Cleaver','Glaive','Saber','Maul','Warblade','Reaver','Crownblade','Thronebrand','Dawnreaver','Firstblade'],armor:['Jerkin','Hauberk','Scalemail','Cuirass','Warplate','Bulwark','Aegis','Dreadplate','Throneplate','Dawnaegis','Firstplate'],ring:['Band','Loop','Signet','Seal','Coil','Halo','Eye','Oathring','Throneseal','Dawnhalo','Firstring'],necklace:['Cord','Charm','Torque','Pendant','Locket','Collar','Talisman','Heartstone','Throneheart','Dawnlocket','Firstheart'],belt:['Strap','Sash','Girdle','Cinch','Warbelt','Chain','Clasp','Dominion','Thronechain','Dawnclasp','Firstchain']};
const PRE=['Fen','Cinder','Glass','Hollow','Iron','Storm','Pale','Void','Throne','Crown','First'], TINT=['#b8a58a','#ff9a52','#8fe3ff','#a6d977','#9fb0c8','#8c9cff','#e8e1ff','#ff5f8f','#38bdf8','#7dd3fc','#e0f2fe'];
/* material: name, first stage, last stage, drop chance */
const MATS={fen:['Fen Iron',2,14,.4],wisp:['Wisp Essence',5,20,.3],shard:['Ember Shard',9,30,.35],amber:['Bog Amber',13,40,.25],splinter:['Glass Splinter',20,55,.3],pearl:['Drowned Pearl',26,70,.22],bark:['Hollow Bark',36,85,.3],seed:['Grave Seed',44,100,.2],ore:['Mere Steel',65,130,.28],tear:['Ironmere Tear',80,150,.18],spark:['Storm Spark',125,200,.25],fang:['Barrow Fang',145,240,.15],bone:['Saint Bone',210,320,.22],ash:['Pale Ash',255,380,.12],voids:['Void Glass',340,470,.18],crown:['Crown Cinder',385,540,.1],
embercore:['Ember Core',430,600,.16],kingsash:['Kings Ash',500,680,.1],starfall:['Starfall Shard',590,780,.14],dawnshard:['Dawn Shard',680,860,.09],crownheart:['Crown Heart',780,930,.12],firstflame:['First Flame',850,950,.07],
weapon:['Ash Hilt',1,950,.18],armor:['Moss Hide',1,950,.18],ring:['Cinder Bead',1,950,.18],necklace:['Reed Cord',1,950,.18],belt:['Toad Leather',1,950,.18]};
const PAIR=[['fen','wisp'],['shard','amber'],['splinter','pearl'],['bark','seed'],['ore','tear'],['spark','fang'],['bone','ash'],['voids','crown'],['embercore','kingsash'],['starfall','dawnshard'],['crownheart','firstflame']];
const RECIPES=SLOTS.flatMap(s=>TS.map((st,t)=>({id:s+t,s,t,r:TR[t],name:PRE[t]+' '+NOUN[s][t],st,
 need:[[s,4+t*3],[PAIR[t][0],5+t*2],[PAIR[t][1],3+t*2],...(t>=4?[[PAIR[t-1][0],6]]:[])]})));
const stageName=l=>{const[r,n]=realmOfGlobal(l);return REALMS[r]+' '+l};
const whereAt=m=>stageName(MATS[m][1])+' to '+stageName(MATS[m][2]);
function book(){S.mats=S.mats||{};S.unlocked=S.unlocked||{};S.crafted=S.crafted||{}}
const isOpen=r=>{if(S.unlocked[r.id])return true;const[rm,n]=realmOfGlobal(r.st);return S.done[0][rm]>=n};
const unlockCost=r=>400*(r.t+1)**2, fee=r=>100*(r.t+1)**2, price=(m,t)=>SLOTS.includes(m)?40:60*(t+1)**2;
const missing=r=>r.need.reduce((a,[m,n])=>a+Math.max(0,n-(S.mats[m]||0))*price(m,r.t),0);
function range(r){const st=STAT[r.s],base={atk:8,hp:60,def:3,crit:4,spd:4}[st],flat=['atk','hp','def'].includes(st),m=base*(flat?scale(r.st):1+r.st/100)*CONFIG.rarityMult[r.r];return[m*.85,m*1.15]}
const icon=r=>window.ncGear?ncGear(r.s,r.t,72):`<svg viewBox="0 0 34 34" style="color:${TINT[r.t]}"><path d="${ICON[r.s]}"/>${r.t>2?'<path d="M29 24l3 4-3 4-3-4z" fill="currentColor"/>':''}${r.t>5?'<path d="M5 2l3 4-3 4-3-4z" fill="currentColor"/>':''}</svg>`;
let slotTab='weapon',pending=null;
const oldForge=V.forge;
V.forge=function(){book();if(sub!=='craft')return oldForge();
 const tabs=['craft','upgrade','summon','rune','grind','synthesis'].map(x=>btn('sub:'+x,x[0].toUpperCase()+x.slice(1),true,x===sub?'go':'')).join('');
 return card('Recipe book',`<div class="row">${tabs}</div><hr><div class="row">${SLOTS.map(s=>btn('slot:'+s,art(ICON[s])+'<br><small>'+s+'</small>',true,s===slotTab?'go':'')).join('')}</div><p>Completion ${Object.keys(S.crafted).length}/${RECIPES.length}</p><div class="grid">`+RECIPES.filter(r=>r.s===slotTab).map(r=>`<button class="item r${r.r}" style="--c:${COL[r.r]}" data-a="rec:${r.id}">${icon(r)}<br>${r.name}<br><b>${STAT[r.s].toUpperCase()} ${fmt((range(r)[0]+range(r)[1])/2)}</b><br>${isOpen(r)?(missing(r)?'Needs materials':'Ready'):'Locked: Stage '+r.st}</button>`).join('')+'</div>')};
const find=id=>RECIPES.find(r=>r.id===id);
function confirmBox(title,body,label,fn,ok=true){pending=fn;modal(`<h3>${title}</h3>${body}<p>${btn('ok',label,ok,'go')} ${btn('cancel','Cancel')}</p>`)}
A.slot=s=>slotTab=s;
A.cancel=()=>{pending=null;A.close()};
A.ok=()=>{const f=pending;pending=null;A.close();if(f)f()};
A.rec=id=>{const r=find(id);if(!r)return;const [lo,hi]=range(r),open=isOpen(r),cost=missing(r);
 const list=r.need.map(([m,n])=>`<p><b>${MATS[m][0]}</b> ${S.mats[m]||0}/${n}<br><small>${whereAt(m)}, ${Math.round(MATS[m][3]*100)}% per win${(S.mats[m]||0)<n?'. Buy: '+price(m,r.t)+' embers each':''}</small></p>`).join('');
 const body=`${icon(r)} ${RAR[r.r]}<p>${STAT[r.s].toUpperCase()} ${fmt(lo)} to ${fmt(hi)}<br><small>Sub-stat: hp, atk, def, spd or crit (20% each), +${(r.r+1)*2} to ${(r.r+1)*5}%. Second sub-stat 15%. All options jackpot 1%: top roll and both sub-stats at maximum.</small></p>`;
 if(!open)return confirmBox(r.name,body+`<p>Clear ${stageName(r.st)} to unlock, or unlock now.</p>`+list,'Unlock: '+unlockCost(r)+' embers',()=>{if(S.ember>=unlockCost(r)){S.ember-=unlockCost(r);S.unlocked[r.id]=1;A.rec(id)}},S.ember>=unlockCost(r));
 confirmBox(r.name,body+list,(cost?'Craft, buying missing: '+fmt(cost)+' embers + ':'Craft: ')+fmt(fee(r))+' gold',()=>forge(r),S.gold>=fee(r)&&S.ember>=cost)};
function forge(r){const cost=missing(r);if(!isOpen(r)||S.gold<fee(r)||S.ember<cost)return;S.gold-=fee(r);S.ember-=cost;
 for(const[m,n]of r.need)S.mats[m]=Math.max(0,(S.mats[m]||0)-n);
 const [lo,hi]=range(r),jack=Math.random()<.01,keys=['hp','atk','def','spd','crit'],roll2=()=>jack?(r.r+1)*5:(r.r+1)*2+R((r.r+1)*3+1);
 const i={id:S.nid++,s:r.s,r:r.r,plus:0,name:r.name,v:jack?hi:lo+Math.random()*(hi-lo),sub:keys[R(5)],sv:roll2()};
 if(jack||Math.random()<.15){i.sub2=keys[R(5)];i.sv2=roll2()}
 const cur=S.inv.find(x=>x.id===S.eq[r.s]);S.inv.push(i);S.crafted[r.id]=1;bump('craft');beep(660,.3);if(jack)shake();
 modal(`<h3>${jack?'Jackpot! All options':'Forged'}</h3><div class="grid"><div>New${itemBox(i)}</div><div>Equipped${cur?itemBox(cur):'<p>Nothing</p>'}</div></div><p>${btn('wear:'+i.id,'Equip',true,'go')} ${btn('close','Keep in bag')}</p>`)}
A.wear=id=>{A.equip(id);A.close()};
delete A.craft;
/* confirm every other spend */
const raw={};for(const k of['summon','up','pet','syn','grind','grindall','boss','duel'])raw[k]=A[k];
raw.grindall=()=>S.inv.filter(i=>i.r<2&&S.eq[i.s]!==i.id).forEach(i=>raw.grind(i.id));
const TEXT={summon:()=>['Summon','Spend '+CONFIG.summonCost+' embers on one random pull.'],
 up:x=>{const i=S.inv.find(i=>i.id===+x);return['Upgrade to +'+(i.plus+1),`${CONFIG.upgradeRate[i.plus]}% success. Costs ${fmt(upCost(i))} gold, spent even on failure.`]},
 pet:n=>['Level up '+PETS[n][0],'Costs '+fmt(S.pets[n]*200)+' gold.'],syn:x=>['Synthesize','Consumes three unequipped items of this rarity and '+fmt(CONFIG.synGold[+x])+' gold. Ready after '+durS(CONFIG.synTime[+x])+'.'],
 grind:()=>['Grind item','The item is destroyed for ore.'],grindall:()=>['Grind all','Destroys all unequipped Common and Fine gear.'],
 boss:()=>['Attack world boss','Uses one of your daily attacks.'],duel:()=>['Arena challenge','Uses one of your daily challenges.']};
for(const k in raw)A[k]=x=>{const[t,b]=TEXT[k](x);confirmBox(t,`<p>${b}</p>`,'Confirm',()=>raw[k](x))};
/* material drops from world stages */
let fighting=null;
const dropsAt=l=>Object.keys(MATS).filter(m=>l>=MATS[m][1]&&l<=MATS[m][2]);
const oldStage=A.stage,oldFight=A.fight,oldShow=show;
A.stage=x=>{oldStage(x);const l=stageL(S.realm,+x,0),c=document.querySelector('#modal>div');if(c)c.insertAdjacentHTML('beforeend','<p><small>Drops: '+(dropsAt(l).map(m=>MATS[m][0]+' '+Math.round(MATS[m][3]*100)+'%').join(', ')||'no materials')+'</small></p>')};
A.fight=x=>{fighting={l:stageL(S.realm,+x,0),n:S.hard?2:1};oldFight(x);fighting=null};
show=function(res,msg){if(fighting&&res.win){book();for(const m of dropsAt(fighting.l))if(Math.random()<MATS[m][3]){const n=(1+R(2))*fighting.n;S.mats[m]=(S.mats[m]||0)+n;msg+=`. ${MATS[m][0]} x${n}`}}oldShow(res,msg)};
const uiHome=V.home;V.home=function(){book();const h=uiHome(),ready=RECIPES.some(r=>isOpen(r)&&!missing(r));return h.replace(/class="spot [^"]*" data-a="win:forge"/,`class="spot ${ready?'dot':''}" data-a="win:forge"`)};
render();
