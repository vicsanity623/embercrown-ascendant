/* NC-style center CP banner: count-up + delta arrow + stat changes.
   Fires on equip/unequip, stat points, respec, Kai equip, level up. */
window.cpBanner=function(before,after,title){
 const d=Math.round(after.cp-before.cp);
 const rows=['hp','atk','def','spd','crit'].map(k=>[k,after[k]-before[k]])
  .filter(x=>Math.abs(x[1])>=.5);
 if(!d&&!rows.length&&!title)return;
 const old=document.getElementById('cpbanner');if(old)old.remove();
 const el=document.createElement('div');el.id='cpbanner';
 el.style.cssText='position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);z-index:90;pointer-events:none;text-align:center;background:rgba(16,8,14,.88);border:2px solid #c9a44a;border-radius:14px;padding:14px 26px;box-shadow:0 0 34px rgba(255,120,40,.45);min-width:min(78vw,340px)';
 el.innerHTML=(title?`<div style="font-size:24px;color:#ffd94a;font-weight:bold">${title}</div>`:'')+
  `<div style="font-size:30px;color:#ffb03a;font-weight:bold">CP <span id="cpnum">${Math.floor(before.cp).toLocaleString('en-US')}</span>`+
  (d?` <span style="color:${d>0?'#5ee06a':'#ff5a5a'};font-size:22px">${d>0?'▲':'▼'} ${Math.abs(d).toLocaleString('en-US')}</span>`:'')+'</div>'+
  rows.map(([k,v])=>`<div style="font-size:16px;color:${v>0?'#8fe08a':'#ff8a8a'}">${k.toUpperCase()} ${v>0?'+':'-'}${fmt(Math.abs(v))}${k==='crit'?'%':''}</div>`).join('');
 document.body.append(el);
 const num=el.querySelector('#cpnum'),t0=performance.now();
 (function tick(now){const p=Math.min(1,(now-t0)/750),e=1-Math.pow(1-p,3);
  num.textContent=Math.floor(before.cp+(after.cp-before.cp)*e).toLocaleString('en-US');
  if(p<1)requestAnimationFrame(tick)})(t0);
 if(d>0)[659,880].forEach((f,i)=>setTimeout(()=>beep(f,.16),i*90));
 setTimeout(()=>{el.style.transition='opacity .45s';el.style.opacity='0';
  setTimeout(()=>el.remove(),480)},1900);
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
wrapCP('equip');wrapCP('unequip');wrapCP('al');wrapCP('respec');wrapCP('kaiwear');
/* level up anywhere gain() runs */
const _gain=gain;
gain=function(r){const before=snap(),lv=S.lv;_gain(r);
 if(S.lv>lv)cpBanner(before,snap(),'Level '+S.lv+'!')};
