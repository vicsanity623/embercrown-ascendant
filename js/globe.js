'use strict';
/* Globe world map + real-region stage travel maps. Realms live in real places. */
const REALM_GEO=[
 {c:[-18,65],region:'Iceland',places:[['Reykjavik',-21.94,64.15],['Thingvellir',-21.13,64.26],['Geysir',-20.3,64.31],['Gullfoss',-20.12,64.33],['Vik',-19,63.42],['Hofn',-15.21,64.25],['Akureyri',-18.09,65.68],['Myvatn',-16.99,65.6],['Krafla',-16.77,65.7],['Askja',-16.75,65.03]]},
 {c:[8.2,48.3],region:'Black Forest, Germany',places:[['Freiburg',7.85,47.99],['Titisee',8.15,47.9],['Triberg',8.23,48.13],['Baden-Baden',8.24,48.76],['Freudenstadt',8.41,48.46],['Offenburg',7.94,48.47],['Villingen',8.46,48.06],['Donaueschingen',8.5,47.95],['Feldberg',8.0,47.87],['Todtnau',7.94,47.83]]},
 {c:[-112.5,39.8],region:'Utah Salt Flats',places:[['Salt Lake City',-111.89,40.76],['Bonneville',-113.99,40.76],['Wendover',-114.04,40.74],['Delta',-112.58,39.35],['Fillmore',-112.32,38.97],['Beaver',-112.64,38.28],['Cedar City',-113.06,37.68],['St George',-113.57,37.1],['Moab',-109.55,38.57],['Goblin Valley',-110.71,38.57]]},
 {c:[0.5,49.2],region:'Normandy, France',places:[['Rouen',1.1,49.44],['Caen',-0.37,49.18],['Bayeux',-0.7,49.28],['Honfleur',0.23,49.42],['Dieppe',1.08,49.92],['Le Havre',0.11,49.49],['Cherbourg',-1.62,49.68],['Mont Saint-Michel',-1.51,48.64],['Lisieux',0.23,49.15],['Evreux',1.15,49.02]]},
 {c:[-79.9,40.4],region:'Iron Country, Pennsylvania',places:[['Pittsburgh',-79.99,40.44],['Erie',-80.09,42.13],['Youngstown',-80.65,41.1],['Wheeling',-80.72,40.06],['Morgantown',-79.96,39.63],['Altoona',-78.39,40.52],['Johnstown',-78.92,40.33],['Greensburg',-79.54,40.3],['Butler',-79.9,40.86],['New Castle',-80.35,40.99]]},
 {c:[-4.5,57.5],region:'Scottish Highlands',places:[['Inverness',-4.22,57.48],['Fort William',-5.11,56.82],['Isle of Skye',-6.2,57.27],['Ullapool',-5.16,57.9],['Aviemore',-3.83,57.19],['Pitlochry',-3.73,56.7],['Oban',-5.47,56.42],['Glencoe',-5.1,56.68],['Thurso',-3.52,58.59],['Wick',-3.09,58.44]]},
 {c:[12.5,42.3],region:'Rome and Tuscany',places:[['Rome',12.5,41.9],['Florence',11.25,43.77],['Siena',11.33,43.32],['Perugia',12.39,43.11],['Assisi',12.62,43.07],['Orvieto',12.11,42.72],['Viterbo',12.11,42.42],['Tivoli',12.8,41.96],['Ostia',12.29,41.76],['Civita',12.11,42.63]]},
 {c:[16,-23],region:'Namibia, Voidshore',places:[['Windhoek',17.07,-22.56],['Swakopmund',14.51,-22.68],['Walvis Bay',14.51,-22.96],['Sossusvlei',15.34,-24.74],['Luderitz',15.16,-26.65],['Keetmanshoop',18.13,-26.58],['Gobabis',18.97,-22.45],['Otjiwarongo',16.65,-20.46],['Etosha',16.32,-19.15],['Skeleton Coast',13.5,-20.5]]},
 {c:[-156.5,20.2],region:'Hawaii, Ember Throne',places:[['Hilo',-155.08,19.71],['Kona',-155.99,19.64],['Volcano',-155.24,19.43],['Waimea',-155.67,20.02],['Maui',-156.33,20.8],['Honolulu',-157.86,21.31],['Kauai',-159.5,22.05],['Molokai',-157.02,21.14],['Lanai',-156.92,20.83],['Mauna Kea',-155.47,19.82]]},
 {c:[86.5,28.2],region:'Himalayas, Crownfall',places:[['Kathmandu',85.32,27.71],['Pokhara',83.99,28.21],['Lukla',86.73,27.81],['Namche',86.71,27.8],['Everest',86.93,27.99],['Annapurna',83.82,28.6],['Lhasa',91.1,29.65],['Thimphu',89.59,27.47],['Darjeeling',88.26,27.04],['Gangtok',88.61,27.33]]}];
window.stagePlace=(r,n)=>{const p=REALM_GEO[r].places[Math.floor((n-1)/10)%10][0],s=(n-1)%10+1;
 return p+(s>1?' · '+s:'')};
function geoStyle(m){try{
 for(const l of m.getStyle().layers){
  if(l.type==='symbol')m.setLayoutProperty(l.id,'visibility','none');
  try{
   if(l.type==='background')m.setPaintProperty(l.id,'background-color','#0b1020');
   else if(l.id.includes('water'))m.setPaintProperty(l.id,'fill-color','#123a5c');
   else if(l.id.includes('building'))m.setPaintProperty(l.id,'fill-color','#2a3560');
   else if(l.type==='fill')m.setPaintProperty(l.id,'fill-color','#1a2a44');
   else if(l.type==='line')m.setPaintProperty(l.id,'line-color','#3d5580');
  }catch(e){}}
 if(m.setFog)m.setFog({color:'#0b1020','high-color':'#1c2447','horizon-blend':.12});
}catch(e){}}
let globeMap=null,globeHolder=null,regionMap=null,regionHolder=null,lastRegionFly=-1;
let globeMarkers=[],stageMarkers=[],stageSig='',focusN=0,overview=false;
function initGlobe(){
 const host=document.getElementById('globemap');if(!host||typeof maplibregl==='undefined')return;
 if(!globeHolder){globeHolder=document.createElement('div');globeHolder.id='globeinner';
  globeHolder.style.cssText='position:absolute;inset:0';}
 if(globeHolder.parentNode!==host)host.append(globeHolder);
 if(!globeMap){
  globeMap=new maplibregl.Map({container:globeHolder,
   style:'https://tiles.openfreemap.org/styles/dark',
   center:[-30,28],zoom:1.55,minZoom:1.4,maxZoom:8,attributionControl:{compact:true}});
  globeMap.scrollZoom.disable();globeMap.boxZoom.disable();
  globeMap.doubleClickZoom.disable();globeMap.keyboard.disable();
  globeMap.touchZoomRotate.disable();
  globeMap.on('load',()=>{geoStyle(globeMap);
   try{globeMap.setProjection({type:'globe'})}catch(e){}
   const active=REALMS.findIndex((_,i)=>realmOpen(i)&&!realmComplete(i));
   REALMS.forEach((name,i)=>{
    const open=realmOpen(i),doneR=realmComplete(i),unlockable=canUnlock(i);
    const cost=UNLOCK[i],costTxt=cost?(cost.gold?fmt(cost.gold)+' Gold':fmt(cost.ember)+' Embers'):'';
    const state=doneR?'Complete':open?S.done[0][i]+'/'+stagesIn(i)+' cleared':unlockable?'Unlock · '+costTxt:'Locked · '+costTxt;
    const el=document.createElement('button');
    if(i===active){el.className='globe-pin golden';
     el.innerHTML=`<b>${ROMAN[i]} · ${name}</b><small>${REALM_GEO[i].region} · ${state}</small>`;}
    else{el.className='globe-dot'+(open||unlockable?'':' locked');el.textContent=ROMAN[i];
     el.title=name+' — '+state;}
    el.onclick=()=>A.wmrealm(i);
    globeMarkers.push(new maplibregl.Marker({element:el}).setLngLat(REALM_GEO[i].c).addTo(globeMap));});
   try{const bl=globeMap.getStyle().layers.find(l=>l.id.includes('building'));
    if(bl&&!globeMap.getLayer('b3d'))globeMap.addLayer({id:'b3d',type:'fill-extrusion',
     source:bl.source,'source-layer':bl['source-layer'],minzoom:13,
     paint:{'fill-extrusion-color':'#33477a','fill-extrusion-height':['get','render_height'],
      'fill-extrusion-opacity':.92}})}catch(e){}
   globeMap.resize();
   if(active>=0)globeMap.flyTo({center:REALM_GEO[active].c,zoom:2.6,duration:2600,essential:true});});
 }else globeMap.resize();
}
function initRegion(){
 const host=document.getElementById('regionmap');if(!host||typeof maplibregl==='undefined')return;
 const r=S.realm;
 if(!regionHolder){regionHolder=document.createElement('div');regionHolder.id='regioninner';
  regionHolder.style.cssText='position:absolute;inset:0';}
 if(regionHolder.parentNode!==host)host.append(regionHolder);
 const build=()=>{
  const places=REALM_GEO[r].places,MAX=stagesIn(r),done=S.done[S.hard][r];
  const stopAt=n=>{const seg=Math.min(9,Math.floor((n-1)/10)),t=((n-1)%10)/10;
   const a=places[seg],b=places[Math.min(9,seg+1)];
   return[a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
  try{if(regionMap.getSource('route')){regionMap.removeLayer('route');regionMap.removeSource('route')}
   regionMap.addSource('route',{type:'geojson',data:{type:'Feature',geometry:{type:'LineString',
    coordinates:Array.from({length:MAX},(_,k)=>stopAt(k+1))}}});
   regionMap.addLayer({id:'route',type:'line',source:'route',
    paint:{'line-color':'#f5c542','line-width':5,'line-opacity':.95}});
  }catch(e){}
  for(let n=1;n<=MAX;n++){
   const el=document.createElement('button');
   const st=n<=done?'won':canFight(r,n,S.hard)?'now':'lock';
   el.className='stage-stop '+st+(n%2===0?' boss':'')+(overview?' dot':'');
   el.textContent=globalStage(r,n);
   el.title=stagePlace(r,n);
   el.onclick=()=>{if(canFight(r,n,S.hard))A.stage(n);else toast(stagePlace(r,n)+' — locked')};
   new maplibregl.Marker({element:el}).setLngLat(stopAt(n)).addTo(regionMap);}
  geoStyle(regionMap);regionMap.resize();
  if(lastRegionFly!==r){lastRegionFly=r;
   regionMap.jumpTo({center:REALM_GEO[r].c,zoom:3.2,pitch:0,bearing:0});
   regionMap.flyTo({center:REALM_GEO[r].c,zoom:7.4,pitch:52,bearing:-14,duration:5200,essential:true});}
 };
 if(!regionMap){
  regionMap=new maplibregl.Map({container:regionHolder,
   style:'https://tiles.openfreemap.org/styles/dark',
   center:REALM_GEO[r].c,zoom:3.2,attributionControl:{compact:true}});
  regionMap.on('load',build);
 }else if(regionMap.loaded()){ /* realm changed: rebuild markers */
  if(lastRegionFly!==r){document.querySelectorAll('#regioninner .maplibregl-marker').forEach(e=>e.remove());build();}
  else regionMap.resize();
 }
}
const GLOBE_CSS=`<style>
#globemap{position:relative;height:calc(100dvh - 250px);min-height:480px;border-radius:16px;overflow:hidden;
 border:1px solid #2a3a55;background:radial-gradient(ellipse at 50% 42%,#1c2447,#0b1020 70%)}
#regionmap{position:relative;height:calc(100dvh - 300px);min-height:440px;border-radius:16px;overflow:hidden;border:1px solid #2a3a55;margin:8px 0}
.globe-pin{background:rgba(16,26,46,.88);border:1.5px solid #7c5cff;color:#fff;border-radius:12px;
 padding:5px 10px;font:700 12px system-ui;text-align:center;box-shadow:0 0 16px rgba(124,92,255,.55);cursor:pointer}
.globe-pin small{display:block;font-weight:600;color:#c4b5fd;font-size:10px}
.globe-pin.locked{border-color:#475569;box-shadow:none;opacity:.75}
.globe-pin.small{padding:3px 8px;font-size:11px}
.globe-pin.golden{background:linear-gradient(110deg,#8a6a1a,#f5c542 40%,#fff3c4 50%,#f5c542 60%,#8a6a1a);
 background-size:220% 100%;animation:goldShine 2.2s linear infinite;border-color:#ffe9a8;color:#3a2a00;
 box-shadow:0 0 26px rgba(245,197,66,.85);font-size:14px;padding:8px 16px}
.globe-pin.golden small{color:#5a4300}
@keyframes goldShine{to{background-position:-220% 0}}
.globe-dot{width:34px;height:34px;border-radius:50%;background:rgba(16,26,46,.9);border:1.5px solid #7c5cff;
 color:#e9e4ff;font:700 12px Georgia,serif;cursor:pointer;box-shadow:0 0 10px rgba(124,92,255,.5)}
.globe-dot.locked{border-color:#475569;color:#94a3b8;box-shadow:none}
.stage-stop{width:34px;height:34px;min-height:0;line-height:1;border-radius:50%;border:2px solid #c4b5fd;background:#7c5cff;
 color:#fff;font:700 10px system-ui;cursor:pointer;padding:0}
.stage-stop.won{background:#2e7d32;border-color:#a7f3c9}
.stage-stop.lock{background:#334155;border-color:#64748b;color:#94a3b8}
.stage-stop.now{background:linear-gradient(110deg,#8a6a1a,#f5c542,#fff3c4,#f5c542);color:#3a2a00;
 border-color:#ffe9a8;box-shadow:0 0 22px rgba(245,197,66,.95);width:46px;height:46px;font-size:14px}
.stage-stop.boss{border-radius:8px}
.stage-stop.dot{width:12px;height:12px;font-size:0;border-width:1px}
.stage-arrow{position:absolute;bottom:14px;z-index:7;padding:10px 16px;
 border-radius:14px;background:rgba(10,16,32,.78);border:1.5px solid #f5c542;color:#f5c542;
 font-size:15px;font-weight:700;cursor:pointer;backdrop-filter:blur(6px)}
.stage-overview{position:absolute;right:8px;top:8px;z-index:7;padding:8px 14px;border-radius:999px;
 background:rgba(10,16,32,.78);border:1.5px solid #a78bfa;color:#e9e4ff;font-weight:700;cursor:pointer}
#bootload{position:fixed;inset:0;z-index:200;background:radial-gradient(ellipse at 50% 35%,#1c2447,#050711 75%);
 display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;transition:opacity .45s}
.boot-title{font:700 34px Georgia,serif;letter-spacing:6px;color:#f5c542;text-shadow:0 0 26px rgba(245,197,66,.6)}
.boot-sub{color:#c4b5fd;font-size:14px;letter-spacing:1px}
.boot-bar{width:min(72vw,320px);height:8px;border-radius:99px;background:#1e293b;overflow:hidden}
.boot-bar i{display:block;height:100%;width:8%;border-radius:99px;
 background:linear-gradient(90deg,#7c5cff,#f5c542);transition:width .5s}
.globe-hint{text-align:center;color:#94a3b8;font-size:12px;padding:6px}
</style>`;
V.worldMap=function(){
 return GLOBE_CSS+`<div id="globemap"></div>
 <div class="globe-hint">Drag to spin the globe · tap a realm to enter</div>
 <div style="text-align:center;padding:4px">${btn('hard',S.hard?'HARD':allRealmsCleared()?'NORMAL':'NORMAL · HARD LOCKED',true,'go')}</div>`;
};
V.stageMap=function(){
 const r=S.realm,done=S.done[S.hard][r];
 return GLOBE_CSS+`<div class="row">${btn('worldmap','← Globe',true,'go')}
  <b>${ROMAN[r]} · ${REALMS[r]} — ${REALM_GEO[r].region} · ${done}/${stagesIn(r)}</b>
  ${btn('hard',S.hard?'Hard':'Normal')}</div>
 <div id="regionmap"></div>
 <div class="globe-hint">Golden = your next stage · dimmed = upcoming · tap golden to fight</div>`;
};
const globeRender=render;
render=function(){globeRender();
 if(tab==='map')initGlobe();};
render();

/* ---- Passport Points + Moon ---- */
if(S.passport==null)S.passport=0;
if(S.moon==null)S.moon=false;
if(!S.moonPlots)S.moonPlots=[];
let moonView=false;
const MOON_COST=5000;
/* +1 Passport per boss kill in dungeon world stages (even stages) */
const rewardBeforePassport=reward;
reward=function(r,n,h){const o=rewardBeforePassport(r,n,h);
 if(o&&n%2===0){S.passport+=1;o.extra=(o.extra?o.extra+' · ':'')+'Passport +1'}return o};
/* +5 Passport Points per World Boss challenge participation */
const bossBeforePassport=A.boss;
A.boss=function(){S.passport+=5;save();toast('+5 Passport Points — World Boss challenge');bossBeforePassport()};
A.moon=()=>{
 if(S.moon){moonView=true;render();return}
 if(S.passport<MOON_COST){toast('Moon trip costs 5,000 Passport Points — you have '+fmt(S.passport));return}
 confirmBox('Fly to the Moon','<p>Pay <b>5,000 Passport Points</b> to unlock the Moon forever. Flights back and forth are free after.</p><p>You have '+fmt(S.passport)+'.</p>','Fly to the Moon',()=>{
  if(S.passport<MOON_COST)return;S.passport-=MOON_COST;S.moon=true;moonView=true;save();
  toast('The Moon is yours — fly free forever');render();});};
A.earth=()=>{moonView=false;render()};
A.moonplot=x=>{const i=+x;
 if(S.moonPlots.includes(i)){toast('Your moon plot');return}
 if(S.gold<25000){toast('Moon plot costs 25K Gold');return}
 confirmBox('Claim moon land','<p>Claim this lunar plot for <b>25K Gold</b>?</p>','Claim',()=>{
  if(S.gold<25000||S.moonPlots.includes(i))return;
  S.gold-=25000;S.moonPlots.push(i);save();toast('Moon land claimed');render();});};
function moonSurface(){
 let plots='';for(let i=0;i<25;i++){const owned=S.moonPlots.includes(i);
  plots+=`<button class="moon-plot ${owned?'owned':''}" data-a="moonplot:${i}">${owned?'◆':''}</button>`}
 return GLOBE_CSS+`<style>
 .moon-wrap{position:relative;border-radius:16px;overflow:hidden;border:1px solid #475569;padding:18px 14px;
  background:radial-gradient(circle at 22% 18%,#334155 0 9%,transparent 10%),radial-gradient(circle at 78% 30%,#2b3648 0 12%,transparent 13%),radial-gradient(circle at 60% 78%,#334155 0 10%,transparent 11%),linear-gradient(180deg,#0b1020,#1e293b 34%,#475569 35%,#64748b)}
 .moon-title{text-align:center;color:#f1f5f9;font:700 20px Georgia,serif;letter-spacing:4px;text-shadow:0 2px 10px #000}
 .moon-sub{text-align:center;color:#cbd5e1;font-size:12px;padding:4px 0 12px}
 .moon-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:340px;margin:0 auto}
 .moon-plot{aspect-ratio:1;border-radius:8px;border:1.5px dashed rgba(226,232,240,.65);
  background:rgba(15,23,42,.35);color:#c4b5fd;font-size:18px;cursor:pointer}
 .moon-plot.owned{background:rgba(124,92,255,.75);border:1.5px solid #c4b5fd;box-shadow:0 0 14px rgba(124,92,255,.8)}
 </style><div class="moon-wrap">
 <div class="moon-title">THE MOON</div>
 <div class="moon-sub">Sea of Tranquility · ${S.moonPlots.length} plot${S.moonPlots.length===1?'':'s'} claimed · tap a tile to claim land (25K Gold)</div>
 <div class="moon-grid">${plots}</div>
 <div style="text-align:center;padding-top:14px">${btn('earth','← Fly back to Earth (free)',true,'go')}</div>
 </div>`;
}
const worldMapBeforeMoon=V.worldMap;
V.worldMap=function(){
 if(moonView)return moonSurface();
 return worldMapBeforeMoon()+
 `<div style="text-align:center;padding:8px">
  <button class="globe-pin" data-a="moon" style="font-size:14px;padding:9px 18px">
   ☾ THE MOON<small>${S.moon?'Unlocked forever · fly free':'5,000 Passport Points · you have '+fmt(S.passport)}</small>
  </button>
  <div class="globe-hint">Passport Points: +1 per dungeon boss kill · +5 per World Boss challenge</div>
 </div>`;
};


/* ONE map: globe flies into realm, stages drawn on the same map */
V.map=function(){
 if(moonView)return moonHTML();
 if(worldView)return V.worldMap();
 const r=S.realm,done=S.done[S.hard][r];
 return GLOBE_CSS+`<div class="row">${btn('worldmap','← Globe',true,'go')}
  <b>${ROMAN[r]} · ${REALMS[r]} — ${REALM_GEO[r].region} · ${done}/${stagesIn(r)}</b>
  ${btn('hard',S.hard?'Hard':'Normal')}</div>
 <div style="position:relative"><div id="globemap"></div>
 <button class="stage-arrow" style="left:8px" data-a="stageprev">‹ Prev</button>
 <button class="stage-arrow" style="right:8px" data-a="stagenext">Next ›</button>
 <button class="stage-overview" data-a="stageoverview">${overview?'Focus':'Overview'}</button></div>
 <div class="globe-hint">Golden = your next stage · ‹ › browse stages · tap a stage to fight/replay</div>`;
};
function stopAt(r,n){const places=REALM_GEO[r].places;
 const seg=Math.min(9,Math.floor((n-1)/10)),k=(n-1)%10,a=places[seg];
 if(k===0)return[a[1],a[2]];
 const ang=k*2.39996,rad=0.0022+0.0016*k;
 return[a[1]+Math.cos(ang)*rad/Math.max(.35,Math.cos(a[2]*Math.PI/180)),
        a[2]+Math.sin(ang)*rad]}
async function roadRoute(coords){
 const key='route.'+coords.map(c=>c.map(v=>v.toFixed(3)).join(',')).join(';');
 try{const hit=localStorage.getItem(key);if(hit)return JSON.parse(hit)}catch(e){}
 try{const url='https://router.project-osrm.org/route/v1/driving/'+
   coords.map(c=>c[0]+','+c[1]).join(';')+'?overview=full&geometries=geojson';
  const j=await(await fetch(url)).json();
  const line=j.routes&&j.routes[0]&&j.routes[0].geometry.coordinates;
  if(line&&line.length>1){try{localStorage.setItem(key,JSON.stringify(line))}catch(e){}return line}
 }catch(e){}
 return coords}
function clearStages(){
 stageMarkers.forEach(m=>m.remove());stageMarkers=[];stageSig='';
 if(globeMap&&globeMap.getSource&&globeMap.getSource('route')){
  try{globeMap.removeLayer('route');globeMap.removeSource('route')}catch(e){}}}
function drawStages(){
 if(!globeMap||!globeMap.loaded||!globeMap.loaded())return;
 const r=S.realm,MAX=stagesIn(r),done=S.done[S.hard][r];
 const cur=Math.min(MAX,done+1);if(!focusN)focusN=cur;
 const sig=r+'/'+S.hard+'/'+done+'/'+focusN+'/'+overview;
 if(sig===stageSig)return;clearStages();stageSig=sig;
 globeMarkers.forEach(m=>m.getElement().style.display='none');
 const from=overview?1:Math.max(1,focusN-2),to=overview?Math.min(MAX,done+1):Math.min(MAX,focusN+10);
 const pts=Array.from({length:to-from+1},(_,k)=>stopAt(r,from+k));
 try{globeMap.addSource('route',{type:'geojson',data:{type:'Feature',geometry:{type:'LineString',coordinates:pts}}});
  globeMap.addLayer({id:'route',type:'line',source:'route',
   paint:{'line-color':'#f5c542','line-width':5,'line-opacity':.95}});
  if(!overview)roadRoute(pts).then(line=>{const src=globeMap.getSource('route');
   if(src)src.setData({type:'Feature',geometry:{type:'LineString',coordinates:line}})});
 }catch(e){}
 for(let n=from;n<=to;n++){
  const el=document.createElement('button');
  const st=n<=done?'won':n===cur?'now':'lock';
  el.className='stage-stop '+st+(n%2===0?' boss':'')+(overview?' dot':'');
  el.textContent=globalStage(r,n);el.title=stagePlace(r,n);
  el.onclick=()=>{if(canFight(r,n,S.hard))A.stage(n);else toast(stagePlace(r,n)+' — clear earlier stages first')};
  stageMarkers.push(new maplibregl.Marker({element:el}).setLngLat(stopAt(r,n)).addTo(globeMap));}
}
const wmrealmBase=A.wmrealm;
A.wmrealm=x=>{const i=+x;
 if(!realmOpen(i)){wmrealmBase(i);return}
 S.realm=i;worldView=false;overview=false;focusN=Math.min(stagesIn(i),S.done[S.hard][i]+1);render();
 if(globeMap){globeMap.dragPan.disable();
  const cur=Math.min(stagesIn(i),S.done[S.hard][i]+1);globeMap.flyTo({center:stopAt(i,cur),zoom:16,pitch:55,bearing:-14,duration:3200,essential:true});
  globeMap.once('moveend',drawStages);setTimeout(drawStages,2700);}};
const worldmapBase=A.worldmap;
A.worldmap=()=>{clearStages();
 globeMarkers.forEach(m=>m.getElement().style.display='');
 worldView=true;render();
 if(globeMap){globeMap.dragPan.enable();globeMap.setMaxBounds(null);
  const active=REALMS.findIndex((_,i)=>realmOpen(i)&&!realmComplete(i));
  globeMap.flyTo({center:active>=0?REALM_GEO[active].c:[-30,28],zoom:2.6,pitch:0,bearing:0,duration:2200,essential:true});}};

function flyFocus(){if(!globeMap)return;stageSig='';drawStages();
 globeMap.flyTo({center:stopAt(S.realm,focusN),zoom:overview?7.4:16,pitch:overview?0:55,bearing:-14,duration:1400,essential:true});}
A.stageprev=()=>{focusN=Math.max(1,(focusN||1)-1);overview=false;render();flyFocus()};
A.stagenext=()=>{const max=Math.min(stagesIn(S.realm),S.done[S.hard][S.realm]+1);
 focusN=Math.min(max,(focusN||1)+1);overview=false;render();flyFocus()};
A.stageoverview=()=>{overview=!overview;render();flyFocus()};
/* boot loading screen + precache current realm tiles */
(function bootLoad(){
 const ov=document.createElement('div');ov.id='bootload';
 ov.innerHTML='<div class="boot-title">ELDEN EARTH</div><div class="boot-sub" id="bootmsg">Loading world…</div><div class="boot-bar"><i id="bootfill"></i></div>';
 document.body.append(ov);
 const msg=t=>{const e=document.getElementById('bootmsg');if(e)e.textContent=t};
 const fill=v=>{const e=document.getElementById('bootfill');if(e)e.style.width=v+'%'};
 let done=false;const finish=()=>{if(done)return;done=true;fill(100);
  setTimeout(()=>{ov.style.opacity='0';setTimeout(()=>ov.remove(),450)},250)};
 setTimeout(finish,6000);
 const pre=()=>{
  if(typeof maplibregl==='undefined'||typeof S==='undefined'){setTimeout(pre,300);return}
  if(!globeHolder){globeHolder=document.createElement('div');globeHolder.id='globeinner';
   globeHolder.style.cssText='position:absolute;inset:0';}
  const host=document.createElement('div');
  host.style.cssText='position:fixed;left:-9999px;top:0;width:400px;height:700px';
  host.append(globeHolder);document.body.append(host);
  fill(30);msg('Loading globe…');
  initGlobe();
  const wait=setInterval(()=>{
   if(globeMap&&globeMap.loaded&&globeMap.loaded()){
    clearInterval(wait);fill(65);msg('Precaching your realm…');
    const r=REALMS.findIndex((_,i)=>realmOpen(i)&&!realmComplete(i));
    if(r>=0){const cur=Math.min(stagesIn(r),S.done[0][r]+1);
     globeMap.jumpTo({center:stopAt(r,cur),zoom:16,pitch:55});
     globeMap.once('idle',()=>{globeMap.jumpTo({center:REALM_GEO[r].c,zoom:2.6,pitch:0});
      msg('World ready');finish();});
     setTimeout(finish,3500);
    }else finish();
   }},250);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pre);else pre();
})();
