'use strict';
/* Pass E: world boss fix and path map. New save fields: wb.hp */
/* boss: a real fight against a weekly HP pool. Damage counts only if the battle is watched to its end. */
const bossHp=()=>{if(!S.wb.hp)S.wb.hp=S.wb.total+stats().atk*150;return S.wb.hp};
const bossLeft=()=>Math.max(0,bossHp()-S.wb.total);
bossView=function(){ensure();if(!S.wb.base)S.wb.base=stats().atk*10;const dead=bossLeft()<=0;
 return card('World boss: '+BOSS[S.wb.week%4],`<div class="bar"><i style="width:${bossLeft()/bossHp()*100}%"></i></div><p>${dead?'Slain this week.':'HP left '+fmt(bossLeft())+'. '+triesLeft()+' attacks left today.'} Rewards come only with the kill.</p>`+btn('boss','Attack',!dead&&triesLeft()>0,'go')+'<ol>'+board().map(([n,d])=>`<li>${n==='You'?'<b>You</b>':n}: ${fmt(d)}</li>`).join('')+'</ol>')};
A.boss=()=>confirmBox('Attack world boss','<p>Uses one daily attack. Forfeiting records no damage.</p>','Confirm',()=>{
 if(triesLeft()<=0||bossLeft()<=0)return;if(S.wb.day!==today()){S.wb.day=today();S.wb.tries=0}S.wb.tries++;window.__stageLabel='World Boss';const h=stats(),left=bossLeft(),week=S.wb.week;
 const res=fight([{hp:left,atk:h.hp/9+h.def,def:2*scale(S.lv),spd:90,crit:0,boss:true}]);const dmg=Math.min(left,res.ev.reduce((a,e)=>a+(e.me?e.v:0),0));
 show(res,'');const id=anim,box=$('end');if(box)box.innerHTML=btn('forfeit','Forfeit');
 const wait=()=>{const e=$('end');if(!e||id!==anim)return;if(!e.querySelector('h3'))return void setTimeout(wait,100);if(S.wb.week!==week)return;S.wb.total+=dmg;
  if(res.win){const w={gold:4000*scale(S.lv),ember:400};gain(w);bump('win');e.innerHTML=`<h3>Victory: boss slain</h3><p>${desc(w)}. ${dropRune(S.lv)}</p>${closeBtn}`}
  else e.innerHTML=`<h3>You fell</h3><p>${fmt(dmg)} damage recorded. The boss has ${fmt(bossLeft())} HP left.</p>${closeBtn}`;render()};setTimeout(wait,100)});
A.forfeit=()=>{anim++;A.close();toast('Forfeited: no damage recorded')};
/* map */
const THEME=[['#27402f','#4d6b3a',['M0 20V4M6 20V0M12 20V6']],['#1f3f46','#3f8f8a',['M8 0L16 14H0zM7 14h2v6H7z','M4 20L8 7L12 20zM12 20L15 11L18 20z','M9 0L15 11L9 20L3 11Z']],['#4a4660','#b9b3d6',['M8 0l5 9-5 11-5-11z']],['#3b2a3f','#7a4f6b',['M8 20V9M8 12L2 4M8 10l7-8']],['#24303f','#60728c',['M0 20l5-13 4 6 3-9 4 16z']],['#232046','#6a64b8',['M9 0L2 11h5l-2 9 9-12H9z']],['#46444f','#d9d4e6',['M2 20V6q6-9 12 0v14zM8 6v8M5 9h6']],['#0f1026','#4b3f8f',['M8 2a7 7 0 1 0 .1 0M2 14l12-9']],['#3a1518','#ff7a2e',['M8 0q9 9 6 16-6 7-12 0Q0 9 8 0z']],['#2a2008','#d9a94e',['M2 18l2-10 5 5 3-9 3 9 5-5 2 10z']]];
const matIcon=m=>{const slot=SLOTS.includes(m),i=Object.keys(MATS).indexOf(m);return`<svg class="mi" viewBox="0 0 34 34" style="color:${slot?'#e8d3a8':TINT[i>>1]}" aria-label="${MATS[m][0]}"><path d="${slot?ICON[m]:i%2?'M17 3q12 14 9 22a10 10 0 0 1-18 0Q5 17 17 3z':'M17 2l13 11-13 19L4 13z'}" fill="${slot?'none':'currentColor'}"/></svg>`};
const px=n=>180+105*Math.sin(n*.75),py=n=>44+(n-1)*78;
V.stageMap=function(){const r=S.realm,h=S.hard,done=S.done[h][r],[bg,fg,decos]=THEME[r],MAX=stagesIn(r),H=py(MAX)+60;
 let path=`M${px(1)} ${py(1)}`,art='',nodes='';for(let n=2;n<=MAX;n++)path+=` Q${px(n-.5)} ${py(n-.5)} ${px(n)} ${py(n)}`;
 for(let i=0;i<70;i++){const y=(i*173)%(H-40),x=i%2?8+(i*37)%50:300+(i*53)%40;art+=`<path transform="translate(${x} ${y}) scale(${1+i%3*.4})" d="${decos[i%decos.length]}"/>`}
 const mats=new Set();for(let n=1;n<=MAX;n++){const d=dropsAt(stageL(r,n,0));d.forEach(m=>mats.add(m));const st=n<=done?'won':canFight(r,n,h)?'now':'lock',kind=n%10===0?' boss wall':n%2===0?' boss':'';
  nodes+=`<button class="node ${st}${kind}" style="left:${px(n)/3.6}%;top:${py(n)}px" data-a="stage:${n}" aria-label="Stage ${globalStage(r,n)}" ${st==='lock'?'disabled':''}>${globalStage(r,n)}</button><div class="mats" style="left:${px(n)/3.6}%;top:${py(n)+(n%2?23:30)}px">${d.map(matIcon).join('')}</div>`}
 return`<div class="rtabs"><div class="row">${btn('worldmap','← World Map',true,'go')}</div><div class="row">${REALMS.map((x,i)=>btn('realm:'+i,ROMAN[i],realmOpen(i),i===r?'go':'')).join('')}</div><div class="row"><b>${REALMS[r]} ${done}/${MAX}</b>${btn('hard',h?'Hard':'Normal')}</div></div>`
 +(mats.size?`<p class="legend">${[...mats].map(m=>`<span>${matIcon(m)}${MATS[m][0]}</span>`).join(' ')}</p>`:'<p class="legend">No recipe materials drop in this realm.</p>')
 +`<div class="map" style="height:${H}px;background:${bg}"><svg class="land" viewBox="0 0 360 ${H}" preserveAspectRatio="none"><g fill="${fg}" stroke="${fg}" opacity=".7">${art}</g><path d="${path}" fill="none" stroke="#1a120c" stroke-width="20"/><path d="${path}" fill="none" stroke="#c9a46a" stroke-width="12" stroke-dasharray="14 6"/></svg>${nodes}</div>`};
let seen='';const mapRender=render;
render=function(){mapRender();if(tab!=='map'){seen='';return}const bar=document.querySelector('.rtabs'),top=$('top');if(bar&&top)bar.style.top=top.offsetHeight+'px';const key=S.realm+'.'+S.hard+'.'+S.done[S.hard][S.realm];if(key===seen)return;seen=key;const e=document.querySelector('.node.now')||document.querySelector('.node');if(e)e.scrollIntoView({block:'center'})};
render();
