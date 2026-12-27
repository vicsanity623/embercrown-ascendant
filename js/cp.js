/* NC-style center CP banner: count-up + delta arrow + before -> after stats.
   Fires on equip/unequip, stat points, respec, level up, successful
   Workshop upgrades, rune upgrades/equips and Kai swaps. */
window.cpBanner=function(before,after,title,note){
 const d=Math.round(after.cp-before.cp);
 const rows=['hp','atk','def','spd','crit'].map(k=>[k,after[k]-before[k]])
  .filter(x=>Math.abs(x[1])>=(x[0]==='crit'?.1:.5));
 if(!d&&!rows.length&&!title&&!note)return;
 const statFmt=(k,v)=>k==='crit'?v.toFixed(1)+'%'
  :Math.abs(v)>=1000?fmt(v):String(Math.round(v*10)/10);
 const old=document.getElementById('cpbanner');if(old)old.remove();
 const el=document.createElement('div');el.id='cpbanner';
 el.style.cssText='position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);z-index:90;pointer-events:none;text-align:center;background:rgba(16,8,14,.88);border:2px solid #c9a44a;border-radius:14px;padding:14px 18px;box-shadow:0 0 34px rgba(255,120,40,.45);min-width:min(86vw,380px);box-sizing:border-box';
 el.innerHTML=(title?`<div style="font-size:24px;color:#ffd94a;font-weight:bold">${title}</div>`:'')+
  `<div style="font-size:30px;color:#ffb03a;font-weight:bold;white-space:nowrap">CP <span id="cpnum">${Math.floor(before.cp).toLocaleString('en-US')}</span>`+
  (d?` <span style="color:${d>0?'#5ee06a':'#ff5a5a'};font-size:22px">${d>0?'▲':'▼'} ${Math.abs(d).toLocaleString('en-US')}</span>`:'')+'</div>'+
  (note?`<div style="font-size:15px;color:#8fe08a;line-height:1.35">${note}</div>`:'')+
  rows.map(([k,v])=>{let b=statFmt(k,before[k]),a=statFmt(k,after[k]);
   if(b===a){b=Math.round(before[k]).toLocaleString('en-US');a=Math.round(after[k]).toLocaleString('en-US')}
   return `<div style="font-size:16px;color:${v>0?'#8fe08a':'#ff8a8a'};white-space:nowrap">${k.toUpperCase()} ${b} → ${a} (${v>0?'+':'-'}${statFmt(k,Math.abs(v))})</div>`}).join('');
 document.body.append(el);
 const num=el.querySelector('#cpnum'),t0=performance.now();
 (function tick(now){const p=Math.min(1,(now-t0)/750),e=1-Math.pow(1-p,3);
  num.textContent=Math.floor(before.cp+(after.cp-before.cp)*e).toLocaleString('en-US');
  if(p<1)requestAnimationFrame(tick)})(t0);
 if(d>0)[659,880].forEach((f,i)=>setTimeout(()=>beep(f,.16),i*90));
 setTimeout(()=>{el.style.transition='opacity .45s';el.style.opacity='0';
  setTimeout(()=>el.remove(),480)},2600);
};
function snap(){const s=stats();return{...s,cp:power()}}
function wrapCP(name,titleFn){
 const orig=A[name];if(!orig)return;
 A[name]=function(...args){const before=snap(),lv=S.lv;
  const r=orig.apply(this,args);
  const after=snap();
  cpBanner(before,after,titleFn?titleFn(lv):null);
  return r};
}
wrapCP('equip');wrapCP('unequip');wrapCP('respec');
/* stat points always banner, even at crit cap (overflow -> ATK) */
(function(){const orig=A.al;A.al=function(k){const before=snap();const r=orig(k);const after=snap();
 cpBanner(before,after,null,(k==='crit'&&after.crit>=80)?'CRIT capped 80% — overflow boosts ATK':'');return r}})();
/* Workshop upgrade, rune upgrade/equip and Kai swap call
   showStatChange() themselves so they can title the banner. */
/* level up anywhere gain() runs */
const _gain=gain;
gain=function(r){const before=snap(),lv=S.lv;_gain(r);
 if(S.lv>lv)cpBanner(before,snap(),'Level '+S.lv+'!')};
