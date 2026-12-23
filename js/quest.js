/* Pass G: guided craft quest chain, ingredient art, grind tuning. */
(function(){
const ORDER=[];for(let t=0;t<8;t++)for(const s of SLOTS)ORDER.push(RECIPES.find(r=>r.s===s&&r.t===t));
const SHAPES=['M17 3 L29 14 L24 30 L10 30 L5 14 Z','M17 3 Q30 14 26 26 Q17 33 8 26 Q4 14 17 3','M6 28 L14 6 L22 18 L28 8 L28 28 Z','M17 4 a13 13 0 1 0 .1 0 M17 11 a6 6 0 1 0 .1 0','M8 6 h18 v18 h-18 Z M13 11 h8 v8 h-8 Z','M17 3 L21 13 L32 14 L23 21 L26 32 L17 25 L8 32 L11 21 L2 14 L13 13 Z'];
const HUES=['#ff9a52','#8fe3ff','#a6d977','#e8c87a','#9fb0c8','#c9a8ff','#ff7a9a','#7ae0c8'];
function matIcon(m,size){let h=0;for(const ch of m)h=(h*31+ch.charCodeAt(0))>>>0;size=size||40;
 return `<svg viewBox="0 0 34 34" width="${size}" height="${size}"><path d="${SHAPES[h%6]}" fill="${HUES[h%8]}" stroke="#2a1f14" stroke-width="1.5"/><path d="M11 10 l5-4" stroke="rgba(255,255,255,.7)" stroke-width="2.5" stroke-linecap="round"/></svg>`}
const style=document.createElement('style');
style.textContent='.inggrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px;margin:10px 0}.ingcell{background:linear-gradient(180deg,#2b3350,#1a2038);border:2px solid #c9a44a;border-radius:10px;padding:8px 4px;text-align:center;color:#ffe9b0;position:relative}.ingcell b{display:block;font-size:16px}.ingcell small{color:#cfd6ee;font-size:11px;display:block;line-height:1.2}.ingcell.short{border-color:#e0483a}.ingcell .have{color:#8fe08a}.ingcell.short .have{color:#ff8a7a}.qbubble{position:absolute;top:-7px;right:-7px;width:20px;height:20px;border-radius:50%;background:#e02a2a;border:2px solid #fff;box-shadow:0 0 10px #e02a2a;animation:qpulse 1s infinite alternate;z-index:3}@keyframes qpulse{from{transform:scale(1)}to{transform:scale(1.25)}}.qwrap{position:relative}.questchain{border:2px solid #e02a2a!important}';
document.head.append(style);
function target(){book();if(S.craftQuest==null)S.craftQuest=0;
 while(S.craftQuest<ORDER.length&&S.crafted[ORDER[S.craftQuest].id]&&S.craftClaimed===S.craftQuest)S.craftQuest++;
 return ORDER[S.craftQuest]||null}
function claimable(){const r=target();return r&&S.crafted[r.id]}
/* quest row on Village, above daily quests */
const oldHome=V.home;
V.home=function(){const r=target();let h=oldHome();if(!r)return h;
 const done=claimable();
 const row=`<button data-a="craftquest" class="${done?'ok':''} questchain"><span>Craft ${r.name}${done?' - done!':' ('+r.s+')'}</span><b>${done?'Claim':'Go'}</b></button>`;
 return h.replace('<div class="quests">','<div class="quests">'+row)};
A.craftquest=()=>{const r=target();if(!r)return;
 if(claimable()){S.craftClaimed=S.craftQuest;S.craftQuest++;
  const reward={ember:25+r.t*25,gold:200*(r.t+1)};gain(reward);
  toast('Quest complete: +'+reward.ember+' embers');fly();beep(1046,.25);save();render();return}
 tab='forge';sub='craft';slotTab=r.s;render()};
/* red bubble on target recipe + its slot tab */
const oldForge=V.forge;
V.forge=function(){let h=oldForge();const r=target();if(!r||sub!=='craft')return h;
 h=h.replace(`data-a="slot:${r.s}"`,`data-a="slot:${r.s}" style="position:relative"`);
 h=h.replace(new RegExp(`(<button class="item[^"]*"[^>]*data-a="rec:${r.id}">)`),
  `<span class="qwrap">$1<span class="qbubble"></span>`);
 return h};
/* craft preview with ingredient art */
A.rec=id=>{const r=RECIPES.find(x=>x.id===id);if(!r)return;
 const [lo,hi]=range(r),open=isOpen(r),cost=missing(r);
 const cells=r.need.map(([m,n])=>{const have=S.mats[m]||0;
  return `<div class="ingcell ${have<n?'short':''}">${matIcon(m)}<b><span class="have">${have}</span>/${n}</b><small>${MATS[m][0]}</small><small>${whereAt(m)}</small><small>${Math.round(MATS[m][3]*100)}% per win${have<n?' · buy '+price(m,r.t)+' emb':''}</small></div>`}).join('');
 const body=`<div style="text-align:center">${icon(r)}<div>${RAR[r.r]} · ${STAT[r.s].toUpperCase()} ${fmt(lo)} to ${fmt(hi)}</div>
 <small>Sub-stat +${(r.r+1)*2} to ${(r.r+1)*5}% · second 15% · all-options jackpot 1%</small></div><div class="inggrid">${cells}</div>`;
 if(!open)return confirmBox(r.name,body+`<p>Clear ${stageName(r.st)} to unlock, or unlock now.</p>`,'Unlock: '+unlockCost(r)+' embers',
  ()=>{if(S.ember>=unlockCost(r)){S.ember-=unlockCost(r);S.unlocked[r.id]=1;A.rec(id)}},S.ember>=unlockCost(r));
 confirmBox(r.name,body,(cost?'Craft, buying missing: '+fmt(cost)+' embers + ':'Craft: ')+fmt(fee(r))+' gold',
  ()=>forge(r),S.gold>=fee(r)&&S.ember>=cost)};
/* stage preview with drop art */
const oldStage=A.stage;
A.stage=x=>{const n=+x,r=S.realm,h=S.hard;if(!canFight(r,n,h))return;book();
 const foes=stageFoes(r,n,h),mine=power(),req=requiredCP(foes),p=Math.round(winRate(foes)*100),
 old=won(r,n,h),met=mine>=req,ok=S.stam>=CONFIG.stageCost;
 const drops=dropsAt(stageL(r,n,h)).map(m=>
  `<div class="ingcell">${matIcon(m)}<b>${Math.round(MATS[m][3]*100)}%</b><small>${MATS[m][0]}</small></div>`).join('');
 modal(`<h3>${REALMS[r]} ${n}${h?' Hard':''}</h3>
 <div class="cpbox"><span>My CP</span><b class="${met?'up':'down'}">${fmt(mine)}</b>
 <span>Required CP, about</span><b class="${met?'up':'down'}">${fmt(req)}</b>
 <span>Win chance now</span><b>${p}%</b></div>
 <p>3 waves${n%3===0?', boss in wave 3':''}. HP carries over, no healing.</p>
 <div class="inggrid">${drops||'<p>No materials</p>'}</div>
 <p>${btn('fight:'+n,'Start ('+CONFIG.stageCost+' AP)',ok,'go')} ${btn('multi:'+n+'.r','Repeat',ok&&old)} ${btn('multi:'+n+'.s','Sweep',ok&&old&&met)} ${btn('close','Cancel')}</p>
 <p><small>${!old?'Sweep, Repeat and Skip unlock after your first win.':!met?'Sweep needs the required CP.':'Sweep is available.'}</small></p>`)};
render();
})();
