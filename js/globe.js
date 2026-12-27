'use strict';
/* Globe world map + real-region stage travel maps. Realms live in real places. */
const REALM_GEO=[
 {c:[-18,65],region:'Iceland',places:[['Downtown Reykjavik',-21.9426,64.1466],['Kopavogur',-21.91,64.11],['Hafnarfjordur',-21.96,64.07],['Akureyri',-18.0878,65.6885],['Reykjanesbaer',-22.56,63.999],['Gardabaer',-21.93,64.09],['Mosfellsbaer',-21.72,64.17],['Akranes',-22.07,64.32],['Selfoss',-21.0,63.93],['Egilsstadir',-14.39,65.27]]},
 {c:[8.2,48.3],region:'Black Forest, Germany',places:[['Downtown Freiburg',7.8494,47.9959],['Karlsruhe',8.4037,49.0069],['Baden-Baden',8.2398,48.7606],['Offenburg',7.9436,48.4737],['Villingen-Schwenningen',8.458,48.0607],['Pforzheim',8.6946,48.8922],['Lahr',7.873,48.34],['Rastatt',8.205,48.858],['Donaueschingen',8.498,47.953],['Downtown Stuttgart',9.1829,48.7758]]},
 {c:[-112.5,39.8],region:'Utah',places:[['Downtown Salt Lake City',-111.891,40.7608],['Downtown Ogden',-111.9738,41.223],['Downtown Provo',-111.6585,40.2338],['Downtown Logan',-111.8338,41.737],['Park City Main Street',-111.498,40.6461],['Downtown St George',-113.5684,37.0965],['Downtown Cedar City',-113.0619,37.6775],['Downtown Moab',-109.5498,38.5733],['Downtown Sandy',-111.876,40.589],['Downtown Las Vegas',-115.1398,36.1699]]},
 {c:[0.5,49.2],region:'Normandy, France',places:[['Downtown Rouen',1.0993,49.4432],['Downtown Caen',-0.3707,49.1829],['Downtown Le Havre',0.1079,49.4944],['Cherbourg',-1.6169,49.6826],['Dieppe',1.0775,49.9225],['Evreux',1.1508,49.0241],['Alencon',0.0913,48.431],['Saint-Lo',-1.09,49.115],['Lisieux',0.227,49.145],['Downtown Paris',2.3522,48.8566]]},
 {c:[-79.9,40.4],region:'Iron Country, Pennsylvania',places:[['Downtown Pittsburgh',-79.9959,40.4406],['Downtown Erie',-80.0851,42.1292],['Youngstown',-80.6495,41.0998],['Wheeling',-80.7209,40.0639],['Morgantown',-79.9559,39.6295],['Altoona',-78.3947,40.5187],['Johnstown',-78.9219,40.3267],['Greensburg',-79.5389,40.3015],['Butler',-79.8953,40.8612],['Downtown Cleveland',-81.6944,41.4993]]},
 {c:[-4.5,57.5],region:'Scottish Highlands',places:[['Downtown Inverness',-4.2247,57.4778],['Fort William',-5.1052,56.8198],['Oban',-5.4719,56.4152],['Aviemore',-3.8283,57.1953],['Pitlochry',-3.7306,56.7042],['Thurso',-3.5221,58.5936],['Wick',-3.0877,58.4399],['Elgin',-3.3151,57.6495],['Nairn',-3.868,57.584],['Downtown Aberdeen',-2.0943,57.1497]]},
 {c:[12.5,42.3],region:'Rome and Tuscany',places:[['Downtown Rome',12.4964,41.9028],['Downtown Florence',11.2558,43.7696],['Siena',11.3308,43.3188],['Perugia',12.3908,43.1107],['Livorno',10.3106,43.5485],['Pisa',10.4017,43.7228],['Arezzo',11.8781,43.4633],['Grosseto',11.111,42.7635],['Viterbo',12.1086,42.4207],['Downtown Naples',14.2681,40.8518]]},
 {c:[16,-23],region:'Namibia, Voidshore',places:[['Downtown Windhoek',17.0658,-22.5609],['Swakopmund',14.5053,-22.6786],['Walvis Bay',14.5053,-22.9576],['Oshakati',15.6983,-17.7833],['Rundu',19.7667,-17.9167],['Katima Mulilo',24.2667,-17.5],['Otjiwarongo',16.6478,-20.4637],['Gobabis',18.9731,-22.4539],['Keetmanshoop',18.1333,-26.5833],['Downtown Cape Town',18.4241,-33.9249]]},
 {c:[-156.5,20.2],region:'Hawaii, Ember Throne',places:[['Downtown Honolulu',-157.8583,21.3069],['Waikiki',-157.829,21.2793],['Hilo',-155.0907,19.7071],['Kailua-Kona',-155.9969,19.6419],['Kahului',-156.4729,20.8893],['Lihue',-159.3711,21.9811],['Pearl City',-157.975,21.3972],['Waipahu',-158.0092,21.3868],['Kaneohe',-157.8036,21.4181],['Downtown Las Vegas',-115.1398,36.1699]]},
 {c:[86.5,28.2],region:'Himalayas, Crownfall',places:[['Downtown Kathmandu',85.324,27.7172],['Pokhara',83.9856,28.2096],['Lalitpur',85.3247,27.6588],['Bhaktapur',85.4289,27.671],['Biratnagar',87.2834,26.4525],['Birgunj',84.877,27.01],['Dharan',87.2846,26.8124],['Butwal',83.4484,27.7006],['Hetauda',85.0333,27.4283],['Downtown Thimphu',89.5916,27.4728]]}];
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
   center:[-30,28],zoom:1.55,minZoom:1.4,maxZoom:18,attributionControl:{compact:true}});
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
.stage-list{max-height:38dvh;overflow-y:auto;-webkit-overflow-scrolling:touch;margin-top:8px;
 display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:2px}
.stage-row{display:flex;align-items:center;gap:8px;text-align:left;padding:9px 10px;border-radius:12px;
 background:rgba(16,26,46,.92);border:1px solid #2a3a55;color:#e9e4ff;cursor:pointer;min-height:0}
.stage-row b{color:#f5c542;font-size:15px;min-width:34px}
.stage-row span{flex:1;font-size:12px;line-height:1.2}
.stage-row small{color:#94a3b8;font-size:11px}
.stage-row.won{border-color:#2e7d32}.stage-row.won small{color:#a7f3c9}
.stage-row.now{border-color:#f5c542;box-shadow:0 0 14px rgba(245,197,66,.55)}
.stage-row.lock{opacity:.55}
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
const globeRender=render;let lastTab='';
render=function(){globeRender();
 if(tab==='map'){initGlobe();
  if(lastTab!=='map'&&worldView&&globeMap){
   /* seamless entry: start far out over the village side, pull back to globe */
   const active=REALMS.findIndex((_,i)=>realmOpen(i)&&!realmComplete(i));
   globeHolder.style.opacity='0';globeHolder.style.transition='opacity .45s';
   requestAnimationFrame(()=>{globeMap.resize();
    globeMap.jumpTo({center:[-77.04,38.89],zoom:5.5,pitch:45,bearing:0});
    globeHolder.style.opacity='1';
    globeMap.flyTo({center:active>=0?REALM_GEO[active].c:[-30,28],zoom:2.6,pitch:0,bearing:0,duration:2400,essential:true})})}}
 lastTab=tab;};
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
 if(o&&n%2===0){S.passport+=1;o.extra.push('Passport +1')}return o};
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
 ${overview?stageListHTML(r):''}
 <div class="globe-hint">Golden = your next stage · ‹ › browse stages · tap a stage to fight/replay</div>`;
};
function stopAt(r,n){const places=REALM_GEO[r].places;
 const seg=Math.min(9,Math.floor((n-1)/10)),k=(n-1)%10,a=places[seg];
 if(k===0)return[a[1],a[2]];
 const ang=k*2.39996,rad=0.00035+0.00013*k;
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
 if(overview)return;
 const from=Math.max(1,focusN-2),to=Math.min(MAX,focusN+10);
 const segStart=Math.floor((focusN-1)/10)*10+1;
 const pts=Array.from({length:10},(_,k)=>stopAt(r,Math.min(MAX,segStart+k)));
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

function stageListHTML(r){const done=S.done[S.hard][r],MAX=stagesIn(r);
 let h='<div class="stage-list">';
 for(let n=1;n<=MAX;n++){const st=n<=done?'won':n===done+1?'now':'lock';
  h+=`<button class="stage-row ${st}" data-a="stagefocus:${n}"><b>${globalStage(r,n)}</b><span>${stagePlace(r,n)}</span><small>${n<=done?'Cleared':n===done+1?'Next':'Locked'}</small></button>`}
 return h+'</div>'}
A.stagefocus=x=>{focusN=+x;overview=false;render();
 if(globeMap){globeMap.jumpTo({center:stopAt(S.realm,focusN),zoom:16,pitch:55,bearing:-14});
  stageSig='';drawStages()}
 if(A.stage)A.stage(focusN)};
function flyFocus(){if(!globeMap)return;stageSig='';drawStages();
 globeMap.flyTo(overview?{center:REALM_GEO[S.realm].c,zoom:6.2,pitch:0,bearing:0,duration:1400,essential:true}:{center:stopAt(S.realm,focusN),zoom:16,pitch:55,bearing:-14,duration:1400,essential:true});}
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
