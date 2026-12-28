'use strict';
/* Pass B: walls, 3 waves, no skipping, sweep and repeat. No new save fields. */
const wallMult=(r,n)=>{const l=globalStage(r,n);return(Math.min(1.25,CONFIG.ease+l*CONFIG.easeStep))*Math.pow(1.0035,Math.max(0,l-50))*(n%10===0?CONFIG.wallMult:n%2===0?CONFIG.bossMult:1)};
function stageFoes(r,n,h){const l=stageL(r,n,h),m=wallMult(r,n)*(h?CONFIG.hardPower:1),mk=(w,x,boss)=>({...foe(l,m*x,boss),w});
 return[mk(1,.8),mk(2,.6),mk(2,.6),n%2===0?mk(3,.65,true):mk(3,1.1)]}
/* expected-damage check: would these stats, scaled by x, clear the stage? */
function clears(s,x,foes){let hp=s.hp*x,a=s.atk*x;const d=s.def*x;
 for(const f of foes){const out=a*a/(a+f.def)*(1+s.crit/100)*(1-Math.max(3,Math.min(45,(f.evade||0)-((s.hit||90)-90)))/100),inc=f.atk*f.atk/(f.atk+d)*1.05*(1-Math.max(3,Math.min(45,(s.evade||0)-((f.hit||90)-90)))/100);let fh=f.hp,p=0,q=0,t=0;
  while(fh>0&&hp>0&&t++<150){p+=s.spd;q+=f.spd;while(p>=100&&fh>0){p-=100;fh-=out}while(q>=100&&fh>0){q-=100;hp-=inc}}if(fh>0||hp<=0)return false}return true}
function requiredCP(foes){const s=stats();let lo=.02,hi=1;while(!clears(s,hi,foes)&&hi<1e6)hi*=2;for(let i=0;i<22;i++){const m=(lo+hi)/2;clears(s,m,foes)?hi=m:lo=m}return power({...s,hp:s.hp*hi,atk:s.atk*hi,def:s.def*hi})}
const winRate=(foes,n=40)=>{let w=0;for(let i=0;i<n;i++)if(fight(foes).win)w++;return w/n};
const realmOpen=r=>r===0||(S.done[0][r-1]>=stagesIn(r-1)&&!!(S.realmUnlocked&&S.realmUnlocked[r]))||S.done[0][r]>0;
const won=(r,n,h)=>S.done[h][r]>=n;
const canFight=(r,n,h)=>realmOpen(r)&&(won(r,n,h)||n===S.done[h][r]+1&&(!h||won(r,n,0)));
function reward(r,n,h){const l=stageL(r,n,h),k=h?CONFIG.hardReward:1,first=!won(r,n,h);
 S.clears=S.clears||{};const ck=h+'-'+r+'-'+n,prior=S.clears[ck]||0;
 const xpScale=Math.max(.01,Math.pow(.82,prior));S.clears[ck]=prior+1;
 const w={gold:Math.round((25+l*2)*scale(l)*k*.45),xp:Math.max(1,Math.round((30+l*9)*k*xpScale)),ore:(1+R(3))*k};
 if(first&&n%2===0)w.ember=(n%10===0?15:5)*k;gain(w);bump('win');S.done[h][r]=Math.max(S.done[h][r],n);
 book();const got={};for(const m of dropsAt(l))if(Math.random()<MATS[m][3]*.6)got[m]=(1+R(2))*k;for(const m in got)S.mats[m]=(S.mats[m]||0)+got[m];
 const extra=[];if(n%2===0&&Math.random()<(first?.6:.15))extra.push(dropRune(l));if(Math.random()<.04){const i=makeItem(SLOTS[R(5)],roll());extra.push('Loot: '+RAR[i.r]+' '+NAMES[i.s])}
 return{w,got,extra}}
function lootText(w,got,extra){return[desc(w),...Object.entries(got).map(([m,c])=>MATS[m][0]+' x'+c),...extra].join(', ')}
function advice(){const tips=[];if(S.pts)tips.push(`Spend your ${S.pts} stat points (Hero).`);
 const r=RECIPES.find(r=>isOpen(r)&&!S.crafted[r.id]);if(r){const m=r.need.find(([m,n])=>(S.mats[m]||0)<n);tips.push(m?`Craft ${r.name}: farm ${MATS[m[0]][0]} at ${whereAt(m[0])}.`:`${r.name} is ready to craft.`)}
 if(worn().some(i=>i.plus<5))tips.push('Upgrade your worn gear (Workshop).');
 if(Object.keys(S.pets).length)tips.push('Level up your pets.');else tips.push('Summon a pet for a permanent bonus.');
 return'<ul>'+tips.slice(0,4).map(t=>`<li>${t}</li>`).join('')+'</ul>'}
V.map=function(){const r=S.realm,h=S.hard,done=S.done[h][r];let b='';for(let n=1;n<=50;n++){const tag=n%10===0?' Wall':n%2===0?' Boss':'';b+=btn('stage:'+n,n+tag,canFight(r,n,h),n===done+1&&canFight(r,n,h)?'go':'')}
 return`<div class="row">${REALMS.map((x,i)=>btn('realm:'+i,ROMAN[i],realmOpen(i),i===r?'go':'')).join('')}</div>`+card(REALMS[r],btn('hard',h?'Hard':'Normal')+` Won ${done}/50. Win every stage to open the next realm.<div class="grid">${b}</div>`)};
A.stage=x=>{const n=+x,r=S.realm,h=S.hard;if(!canFight(r,n,h))return;book();const foes=stageFoes(r,n,h),mine=power(),req=requiredCP(foes),p=Math.round(winRate(foes)*100),old=won(r,n,h),met=mine>=req,ok=S.stam>=CONFIG.stageCost;
 modal(`<h3>${REALMS[r]} ${n}${h?' Hard':''} — ${window.stagePlace?stagePlace(r,n):''}</h3><div class="cpbox"><span>My CP</span><b class="${met?'up':'down'}">${fmt(mine)}</b><span>Required CP, about</span><b class="${met?'up':'down'}">${fmt(req)}</b><span>Win chance now</span><b>${p}%</b></div><p>3 waves${n%2===0?', boss in wave 3':''}. HP carries over with no healing.</p><p><small>Drops: ${dropsAt(stageL(r,n,h)).map(m=>MATS[m][0]+' '+Math.round(MATS[m][3]*100)+'%').join(', ')||'no materials'}</small></p><p>${btn('fight:'+n,'Start ('+CONFIG.stageCost+' stamina)',ok,'go')} ${btn('multi:'+n+'.r','Repeat',ok)} ${btn('multi:'+n+'.s','Sweep',ok&&old&&met)} ${btn('close','Cancel')}</p><p><small>${!old?'Sweep and Skip unlock after your first win.':!met?'Sweep needs the required CP.':'Sweep is available.'}</small></p>`)};
A.multi=x=>{const[n0,kind]=x.split('.'),n=+n0,r=S.realm,max=Math.floor(S.stam/CONFIG.stageCost),sw=kind==='s';if(max<1)return;
 modal(`<h3>${sw?'Sweep':'Repeat'} stage ${globalStage(r,n)}</h3><p>${sw?'Instant clears with rewards and EXP. No battle.':'Battles play back to back and stop at the first loss.'}</p><p><b id="cntl">1 run, ${CONFIG.stageCost} stamina</b></p><input id="cnt" type="range" min="1" max="${max}" value="1" aria-label="Number of runs"><p>${btn((sw?'sweep:':'repeat:')+n,'Start',true,'go')} ${btn('close','Cancel')}</p>`)};
document.addEventListener('input',e=>{const l=$('cntl');if(e.target.id==='cnt'&&l){const c=+e.target.value;l.textContent=c+(c>1?' runs, ':' run, ')+c*CONFIG.stageCost+' stamina'}});
const count=()=>{const e=$('cnt');return e?+e.value:1};
const tally=(t,o)=>{for(const k in o.w)t.w[k]=(t.w[k]||0)+o.w[k];for(const k in o.got)t.got[k]=(t.got[k]||0)+o.got[k];t.extra.push(...o.extra)};
const summary=t=>t.wins?lootText(t.w,t.got,t.extra):'No rewards.';
A.sweep=x=>{const n=+x,r=S.realm,h=S.hard,c=count();if(!won(r,n,h)||!canFight(r,n,h)||S.stam<c*CONFIG.stageCost||power()<requiredCP(stageFoes(r,n,h)))return;const t={w:{},got:{},extra:[],wins:c};
 for(let i=0;i<c;i++){S.stam-=CONFIG.stageCost;tally(t,reward(r,n,h))}modal(`<h3>Swept x${c}</h3><p>${summary(t)}</p>${closeBtn}`);beep(900,.3)};
/* one watched battle; skip only if the stage was already won */
let noSkip=false;const skipAny=A.skip;A.skip=()=>{if(!noSkip)skipAny()};
function battle(r,n,h,done){window.__stageN=n;const old=won(r,n,h);S.stam-=CONFIG.stageCost;const res=fight(stageFoes(r,n,h)),o=res.win?reward(r,n,h):null,wave=res.foes[res.ev[res.ev.length-1].n].w;
 noSkip=!old;show(res,o?lootText(o.w,o.got,o.extra):'');const id=anim;if(noSkip){const e=$('end');if(e)e.innerHTML='<small>First clear: watch all 3 waves.</small>'}
 const wait=()=>{const e=$('end');if(!e||id!==anim)return;if(!e.querySelector('h3'))return void setTimeout(wait,100);noSkip=false;done(res,o,wave,e);render()};setTimeout(wait,100)}
const defeat=(res,wave)=>`<h3>Defeated at wave ${wave} of 3</h3><p>CP ${fmt(power())}, about ${fmt(requiredCP(res.foes))} required.</p>${advice()}`;
A.fight=x=>{const n=+x,r=S.realm,h=S.hard;window.__stageLabel=REALMS[r]+' · Stage '+globalStage(r,n)+(h?' · Hard':'');if(!canFight(r,n,h)||S.stam<CONFIG.stageCost)return;book();window.__autoNext=(n<stagesIn(r)&&S.stam>=CONFIG.stageCost*2)?()=>A.fight(n+1):null;battle(r,n,h,(res,o,wave,e)=>{if(!res.win)e.innerHTML=defeat(res,wave)+closeBtn})};
let stopRuns=false;A.stoprep=()=>{stopRuns=true;toast('Stopping after this run')};
A.repeat=x=>{const n=+x,r=S.realm,h=S.hard,c=count();if(!canFight(r,n,h)||S.stam<c*CONFIG.stageCost)return;book();stopRuns=false;const t={w:{},got:{},extra:[],wins:0};let used=0;
 const next=()=>{used++;battle(r,n,h,(res,o,wave,e)=>{if(o){t.wins++;tally(t,o)}const more=res.win&&!stopRuns&&used<c&&S.stam>=CONFIG.stageCost;
   if(more){e.innerHTML=`<p>Run ${used} of ${c} won.</p>${btn('stoprep','Stop after next run')}`;const id=anim;setTimeout(()=>{if(id===anim){if(stopRuns){e.innerHTML=`<h3>Stopped: ${t.wins} wins</h3><p>${summary(t)}</p>${closeBtn}`}else next()}},1200);return}
   e.innerHTML=(res.win?`<h3>${t.wins} of ${c} runs won</h3>`:defeat(res,wave))+`<p>${summary(t)}</p>${closeBtn}`});
  const box=$('end');if(box&&c>1)box.insertAdjacentHTML('beforeend',`<p><small>Run ${used} of ${c}</small></p>`)};next()};
render();
