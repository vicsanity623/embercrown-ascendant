/* Pass I: NC-style craft screen + acquisition popup. */
(function(){
const TCOL=['#8a8f9a','#4a9e5a','#3a7bd5','#7a3ad5','#b455e8','#e03a3a','#f0a83a','#ffe94a','#38bdf8','#7dd3fc','#e0f2fe'];
let sel=null;
const SHAPES=['M17 3 L29 14 L24 30 L10 30 L5 14 Z','M17 3 Q30 14 26 26 Q17 33 8 26 Q4 14 17 3','M6 28 L14 6 L22 18 L28 8 L28 28 Z','M17 4 a13 13 0 1 0 .1 0 M17 11 a6 6 0 1 0 .1 0','M8 6 h18 v18 h-18 Z M13 11 h8 v8 h-8 Z','M17 3 L21 13 L32 14 L23 21 L26 32 L17 25 L8 32 L11 21 L2 14 L13 13 Z'];
const HUES=['#ff9a52','#8fe3ff','#a6d977','#e8c87a','#9fb0c8','#c9a8ff','#ff7a9a','#7ae0c8'];
function matIcon(m,size){if(window.ncMat&&ncMat(m,size||40))return ncMat(m,size||40);let h=0;for(const ch of m)h=(h*31+ch.charCodeAt(0))>>>0;size=size||40;
 return `<svg viewBox="0 0 34 34" width="${size}" height="${size}"><path d="${SHAPES[h%6]}" fill="${HUES[h%8]}" stroke="#2a1f14" stroke-width="1.5"/><path d="M11 10 l5-4" stroke="rgba(255,255,255,.7)" stroke-width="2.5" stroke-linecap="round"/></svg>`}
const style=document.createElement('style');
style.textContent=`
.nc{background:linear-gradient(180deg,#241a2e,#171020);border:2px solid #6a5230;border-radius:12px;padding:8px;color:#e8dcc0}
.nc-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-bottom:6px}
.nc-tabs button{background:#2e2438;border:1px solid #55452c;border-radius:6px;padding:4px 0;min-height:34px;color:#cbb98a;position:relative}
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
  return `<button class="nc-ing ${have<n?'short':''}" data-a="acq:${m}">${matIcon(m,30)}<b><span class="have">${have}</span>/${n}</b></button>`}).join('');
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
 const tabs=['craft','upgrade','summon','rune','grind','synthesis'].map(x=>btn('sub:'+x,x[0].toUpperCase()+x.slice(1),true,x===sub?'go':'')).join('');
 const slotTabs=SLOTS.map(s=>`<button data-a="slot:${s}" class="${s===slotTab?'on':''}">${art(ICON[s])}</button>`).join('');
 const ORDER=[];for(let t=0;t<11;t++)for(const sl of SLOTS)ORDER.push(RECIPES.find(x=>x.s===sl&&x.t===t));
 const qTarget=ORDER[S.craftQuest||0];
 const tiles=RECIPES.filter(r=>r.s===slotTab).map(r=>{const open=isOpen(r),[lo,hi]=range(r);
  return `<button class="nc-tile ${open?'':'locked'} ${sel===r.id?'sel':''}" style="border-color:${TCOL[r.t]}" data-a="selrec:${r.id}">
  ${icon(r)}<span class="st">${STAT[r.s].toUpperCase()}<b>${fmt((lo+hi)/2)}</b></span>
  ${open?'':`<span class="lock">Stage ${r.st}</span>`}${qTarget&&qTarget.id===r.id?'<span class="qbubble"></span>':''}</button>`}).join('');
 const r=RECIPES.find(x=>x.id===sel&&x.s===slotTab)||RECIPES.find(x=>x.s===slotTab);
 return `<div class="row ws-tabs">${tabs}</div><div class="nc">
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
