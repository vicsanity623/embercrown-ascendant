/* Pass I: NC-style craft screen + acquisition popup. */
(function(){
const TCOL=['#8a8f9a','#4a9e5a','#3a7bd5','#7a3ad5','#b455e8','#e03a3a','#f0a83a','#ffe94a','#38bdf8','#7dd3fc','#e0f2fe'];
let sel=null;
/* one custom icon per material: unique shape + color, no two alike */
const MATART={
fen:['#7a8a99','M6 26 L12 10 L20 18 L26 8 L29 26 Z M10 26 h16'],          /* Fen Iron rock */
wisp:['#8fe3ff','M17 4 q9 9 9 16 a9 9 0 1 1 -18 0 q0-7 9-16 M13 20 a4 4 0 1 0 8 0'], /* essence orb */
shard:['#ff7a3a','M17 2 L24 16 L19 32 L13 20 L9 12 Z'],                  /* ember shard */
amber:['#e8a83a','M8 10 q9-7 18 0 q4 12-4 19 q-9 5-15-3 q-5-9 1-16 M14 14 q4-3 8 1'], /* amber blob */
splinter:['#bfe8ff','M17 2 L20 14 L30 8 L22 18 L28 30 L17 22 L8 31 L12 18 L4 10 L14 14 Z'], /* glass splinter */
pearl:['#f2e8ff','M17 8 a9 9 0 1 0 .1 0 M13 13 a4 4 0 1 0 .1 0 M6 26 q11 6 22 0'], /* pearl in shell */
bark:['#8a5a3a','M10 4 h14 v26 h-14 Z M14 8 v18 M20 8 v18 M17 12 v10'],  /* bark plank */
seed:['#a6d977','M17 30 q-10-4-8-16 q1-8 8-11 q7 3 8 11 q2 12-8 16 M17 30 V14 M17 18 q-6-1-8-6 M17 15 q6-1 8-6'], /* sprout seed */
ore:['#c8d4e8','M6 22 L12 12 h12 l5 10 l-5 6 H11 Z M12 12 l5 8 l7-8 M11 28 l6-8 l7 8'], /* steel ingot */
tear:['#5ab0ff','M17 3 q10 12 10 19 a10 10 0 1 1 -20 0 q0-7 10-19 M13 23 a4 5 0 0 0 4 4'], /* tear drop */
spark:['#ffe94a','M19 2 L8 19 h7 L13 32 L27 13 h-8 Z'],                  /* lightning */
fang:['#f5eedd','M10 4 q14 2 13 14 q-1 10-9 12 q3-12-4-26 M11 8 q8 2 8 10'], /* fang */
bone:['#e8e0cc','M10 8 a5 5 0 1 1 6-6 l8 8 a5 5 0 1 1 6 6 a5 5 0 1 1-6 6 l-8-8 a5 5 0 1 1-6-6 Z'], /* bone */
ash:['#9aa3b8','M8 26 q2-10 9-12 q-2-8 4-11 q1 7 6 10 q4 6 0 13 Z M12 26 h12'], /* ash pile */
voids:['#7c3aed','M17 3 L29 12 L24 30 H10 L5 12 Z M17 10 L23 15 L20 25 H14 L11 15 Z'], /* void glass */
crown:['#f0c94a','M5 26 L7 12 L14 19 L17 8 L20 19 L27 12 L29 26 Z M5 29 h24'], /* crown */
embercore:['#ff3d00','M17 5 a12 12 0 1 0 .1 0 M17 11 a6 6 0 1 0 .1 0 M17 15 a2.5 2.5 0 1 0 .1 0'], /* core rings */
kingsash:['#d8c8ff','M6 28 q3-12 11-14 q-1-9 5-12 q0 8 6 11 q3 7-1 15 Z M10 28 h14 M17 6 l2 5 h-4 Z'], /* royal ash */
starfall:['#8fe3ff','M17 3 L20 12 L30 12 L22 18 L25 28 L17 22 L9 28 L12 18 L4 12 L14 12 Z M24 4 l4-2 M27 9 l4-1'], /* falling star */
dawnshard:['#ffb03a','M17 30 L10 12 L17 4 L24 12 Z M4 26 a13 13 0 0 1 26 0 M17 30 V16'], /* dawn shard sun */
crownheart:['#ff5a7a','M17 29 q-13-8-13-17 a7 7 0 0 1 13-4 a7 7 0 0 1 13 4 q0 9-13 17 M9 8 l3-4 l4 3 l4-4 l4 4'], /* crowned heart */
firstflame:['#fff3b0','M17 2 q3 8-3 12 q-5 4-4 10 a7 8 0 0 0 14 0 q1-6-4-10 q1 5-3 6 q2-9 0-18'], /* first flame */
weapon:['#c98a5a','M8 26 L24 6 l4 4 L14 28 Z M6 22 l6 6 M20 10 l4 4'],   /* ash hilt */
armor:['#6a9e5a','M7 10 q10-6 20 0 q3 12-3 19 q-7 4-14 0 q-6-7-3-19 M12 14 q5 3 10 0 M12 21 q5 3 10 0'], /* moss hide */
ring:['#ff9a52','M17 14 a8 8 0 1 0 .1 0 M17 3 l5 6 h-10 Z'],             /* cinder bead ring */
necklace:['#7ae0c8','M7 6 q10 16 20 0 M17 19 l4 7 l-4 6 l-4-6 Z'],       /* reed cord pendant */
belt:['#a67a4a','M4 14 h26 v8 H4 Z M14 12 h7 v12 h-7 Z M17 16 v4'],      /* toad leather belt */
gold:['#f0c94a','M17 5 a12 12 0 1 0 .1 0 M17 10 a7 7 0 1 0 .1 0'],
xp:['#7ae08a','M17 3 L21 13 L31 14 L23 21 L26 31 L17 25 L8 31 L11 21 L3 14 L13 13 Z'],
ember:['#ff8a3a','M17 3 q4 9-2 13 q-6 4-5 9 a7 7 0 0 0 14 0 q0-8-7-22']};
function matIcon(m,size){size=size||40;
 const a=MATART[m];let h=0;for(const ch of String(m))h=(h*31+ch.charCodeAt(0))>>>0;
 const col=a?a[0]:`hsl(${h%360} 80% 68%)`;
 const d=a?a[1]:'M17 3 L29 14 L24 30 L10 30 L5 14 Z';
 return `<svg viewBox="0 0 34 34" width="${size}" height="${size}"><path d="${d}" fill="${col}" stroke="#14101f" stroke-width="1.4" stroke-linejoin="round"/></svg>`}
window.matIcon=matIcon;
const style=document.createElement('style');
style.textContent=`
.nc{background:linear-gradient(180deg,#141e33,#0d1526);border:1px solid #2a3a55;border-radius:16px;padding:8px;color:#eef2f8}
.nc-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-bottom:6px}
.nc-tabs button{background:#182238;border:1px solid #2a3a55;border-radius:10px;padding:4px 0;min-height:34px;color:#c7d2e4;position:relative}
.nc-tabs button.on{background:linear-gradient(180deg,#8a5a3a,#6a4028);color:#ffe9b0}
.nc-tabs svg{width:21px;height:21px;stroke:currentColor;fill:none;stroke-width:2}
.nc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.nc-tile{position:relative;min-height:62px;background:radial-gradient(circle at 50% 38%,#3a2c4a,#1c1428 75%);border:2px solid;border-radius:8px;color:#fff;padding:4px;overflow:visible}
.nc-tile svg{width:36px;height:36px;stroke-width:1.6}
.nc-tile .st{position:absolute;right:5px;bottom:4px;text-align:right;font-size:11px;line-height:1.1;text-shadow:0 1px 2px #000}
.nc-tile .st b{display:block;font-size:15px}
.nc-tile.locked{filter:grayscale(.7) brightness(.75)}
.nc-tile .lock{position:absolute;inset:auto 0 22% 0;font-size:12px;color:#e8dcc0;text-shadow:0 1px 3px #000}
.nc-tile.sel{box-shadow:0 0 0 2px #ffe94a,0 0 16px #ffe94a88}
.nc-detail{margin-top:7px;background:#1e1628;border:1px solid #6a5230;border-radius:10px;padding:8px 10px}
.nc-detail h3{text-align:center;margin:0 0 5px;font-size:17px;color:#ffe9b0}
.nc-row{background:#2c2138;border-radius:5px;padding:3px 9px;margin:3px 0;font-size:13px}
.nc-ings{display:flex;gap:6px;justify-content:center;margin:7px 0}
.nc-ing{background:#241a30;border:2px solid #55452c;border-radius:8px;padding:3px 6px;min-height:0;text-align:center;color:#e8dcc0;min-width:56px}
.nc-ing.short{border-color:#e0483a}.nc-ing b{display:block;font-size:13px}.nc-ing .have{color:#8fe08a}.nc-ing.short .have{color:#ff8a7a}
.nc-craft{width:100%;padding:9px;font-size:17px;font-weight:bold;background:linear-gradient(180deg,#ffe9a0,#f0b94a);border:none;border-radius:8px;color:#4a2c08}
.nc-craft:disabled{filter:grayscale(.8) brightness(.7)}
.acq-row{display:flex;justify-content:space-between;width:100%;padding:12px;margin:6px 0;background:#2c2138;color:#ffe9b0;border:1px solid #6a5230;border-radius:8px;font-size:16px}`;
document.head.append(style);
function detail(r){
 const [lo,hi]=range(r),open=isOpen(r),cost=missing(r),can=S.gold>=fee(r)&&S.ember>=cost;
 const ings=r.need.map(([m,n])=>{const have=S.mats[m]||0;
  return `<button class="nc-ing ${have<n?'short':''}" data-a="acq:${m}">${matIcon(m,30)}<small style="display:block;font-size:9px;line-height:1.05">${MATS[m][0]}</small><b><span class="have">${have}</span>/${n}</b></button>`}).join('');
 return `<div class="nc-detail"><h3>${r.name}</h3>
 <div class="nc-row">${STAT[r.s].toUpperCase()} ${fmt(lo)} - ${fmt(hi)}</div>
 <div class="nc-row">Sub-stat +${(r.r+1)*2} to ${(r.r+1)*5}% (20% each)</div>
 <div class="nc-row">Second sub-stat 15% · All options jackpot 1%</div>
 <div class="nc-ings">${ings}</div>
 ${open
  ?`<button class="nc-craft" data-a="docraft:${r.id}" ${can?'':'disabled'}>CRAFT<br><small>${cost?fmt(cost)+' embers + ':''}${fmt(fee(r))} gold</small></button>`
  :`<button class="nc-craft" data-a="unlock:${r.id}" ${S.ember>=unlockCost(r)?'':'disabled'}>LOCKED - Clear ${stageName(r.st)}<br><small>or unlock for ${fmt(unlockCost(r))} embers</small></button>`}
 </div>`;
}
const oldForge=V.forge;
V.forge=function(){if(sub!=='craft')return oldForge();book();
 const slotTabs=SLOTS.map(s=>`<button data-a="slot:${s}" class="${s===slotTab?'on':''}">${art(ICON[s])}</button>`).join('');
 const ORDER=[];for(let t=0;t<11;t++)for(const sl of SLOTS)ORDER.push(RECIPES.find(x=>x.s===sl&&x.t===t));
 const qTarget=ORDER[S.craftQuest||0];
 const tiles=RECIPES.filter(r=>r.s===slotTab).map(r=>{const open=isOpen(r),[lo,hi]=range(r);
  return `<button class="nc-tile ${open?'':'locked'} ${sel===r.id?'sel':''}" style="border-color:${TCOL[r.t]}" data-a="selrec:${r.id}">
  ${icon(r)}<span class="st">${STAT[r.s].toUpperCase()}<b>${fmt((lo+hi)/2)}</b></span>
  ${open?'':`<span class="lock">Stage ${r.st}</span>`}${qTarget&&qTarget.id===r.id?'<span class="qbubble"></span>':''}</button>`}).join('');
 const r=RECIPES.find(x=>x.id===sel&&x.s===slotTab)||RECIPES.find(x=>x.s===slotTab);
 return wsTabs()+`<div class="nc">
 <div class="nc-tabs">${slotTabs}</div>
 <div class="nc-grid">${tiles}</div>
 <p style="margin:5px 2px 0"><small>Completion ${Object.keys(S.crafted).length}/${RECIPES.length} · Order of unlocking</small></p>
 ${detail(r)}</div>`};
A.selrec=id=>{sel=id;render()};
A.docraft=id=>{const r=RECIPES.find(x=>x.id===id);if(r)forge(r)};
A.unlock=id=>{const r=RECIPES.find(x=>x.id===id);
 if(r&&S.ember>=unlockCost(r)){S.ember-=unlockCost(r);S.unlocked[r.id]=1;save();render()}};
/* acquisition popup: tap ingredient -> where it drops -> go to stage */
A.acq=m=>{const [name,from,to,chance]=MATS[m];
 const stages=[];for(let l=from;l<=Math.min(to,from+2);l++)stages.push(l);
 if(to>from+2)stages.push(to);
 const rows=stages.map(l=>{const[realm,n]=realmOfGlobal(l),reached=canFight(realm,n,0);
  return `<button class="acq-row" data-a="gostage:${realm}.${n}" ${reached?'':'disabled'}><span>${REALMS[realm]} ${l}</span><span>${reached?'›':'Locked'}</span></button>`}).join('');
 modal(`<div style="text-align:center">${matIcon(m,84)}<h3>${name}</h3>
 <p>Material · ${Math.round(chance*100)}% per win · You have ${S.mats[m]||0}</p></div>
 <p><b>Acquisition Place</b></p>${rows}
 <p><small>Drops ${stageName(from)} to ${stageName(to)}.</small></p>${closeBtn}`)};
A.gostage=x=>{const [realm,n]=x.split('.').map(Number);
 if(!canFight(realm,n,0)){toast('Stage not reached yet');return}
 S.realm=realm;S.hard=0;tab='map';A.close();render();A.stage(n)};
render();
})();
