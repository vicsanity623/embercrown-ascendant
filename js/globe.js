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
function initGlobe(){
 const host=document.getElementById('globemap');if(!host||typeof maplibregl==='undefined')return;
 if(!globeHolder){globeHolder=document.createElement('div');globeHolder.id='globeinner';
  globeHolder.style.cssText='position:absolute;inset:0';}
 if(globeHolder.parentNode!==host)host.append(globeHolder);
 if(!globeMap){
  globeMap=new maplibregl.Map({container:globeHolder,
   style:'https://tiles.openfreemap.org/styles/dark',
   center:[-30,28],zoom:1.55,minZoom:1.55,maxZoom:1.55,attributionControl:{compact:true}});
  globeMap.scrollZoom.disable();globeMap.boxZoom.disable();
  globeMap.doubleClickZoom.disable();globeMap.keyboard.disable();
  globeMap.touchZoomRotate.disable();
  globeMap.on('load',()=>{geoStyle(globeMap);
   try{globeMap.setProjection({type:'globe'})}catch(e){}
   REALMS.forEach((name,i)=>{
    const open=realmOpen(i),doneR=realmComplete(i),unlockable=canUnlock(i);
    const cost=UNLOCK[i],costTxt=cost?(cost.gold?fmt(cost.gold)+' Gold':fmt(cost.ember)+' Embers'):'';
    const state=doneR?'Complete':open?S.done[0][i]+'/'+stagesIn(i)+' cleared':unlockable?'Unlock · '+costTxt:'Locked · '+costTxt;
    const el=document.createElement('button');
    el.className='globe-pin'+(open||unlockable?'':' locked');
    el.innerHTML=`<b>${ROMAN[i]} · ${name}</b><small>${REALM_GEO[i].region} · ${state}</small>`;
    el.onclick=()=>A.wmrealm(i);
    new maplibregl.Marker({element:el}).setLngLat(REALM_GEO[i].c).addTo(globeMap);});
   globeMap.resize();});
 }else globeMap.resize();
}
function initRegion(){
 const host=document.getElementById('regionmap');if(!host||typeof maplibregl==='undefined')return;
 const r=S.realm;
 if(!regionHolder){regionHolder=document.createElement('div');regionHolder.id='regioninner';
  regionHolder.style.cssText='position:absolute;inset:0';}
 if(regionHolder.parentNode!==host)host.append(regionHolder);
 const build=()=>{
  REALM_GEO[r].places.forEach(([name,lng,lat],k)=>{
   const first=k*10+1,el=document.createElement('button');
   el.className='globe-pin small';
   el.innerHTML=`<b>${name}</b><small>Stage ${globalStage(r,first)}+</small>`;
   el.onclick=()=>{if(canFight(r,first,S.hard))A.stage(first);
    else toast(name+' — clear earlier stages first')};
   new maplibregl.Marker({element:el}).setLngLat([lng,lat]).addTo(regionMap);});
  geoStyle(regionMap);regionMap.resize();
  if(lastRegionFly!==r){lastRegionFly=r;
   regionMap.jumpTo({center:REALM_GEO[r].c,zoom:3.2,pitch:0,bearing:0});
   regionMap.flyTo({center:REALM_GEO[r].c,zoom:7.4,pitch:52,bearing:-14,duration:5200,essential:true});}
 };
 if(!regionMap){
  regionMap=new maplibregl.Map({container:regionHolder,interactive:false,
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
#regionmap{position:relative;height:300px;border-radius:16px;overflow:hidden;border:1px solid #2a3a55;margin:8px 0}
.globe-pin{background:rgba(16,26,46,.88);border:1.5px solid #7c5cff;color:#fff;border-radius:12px;
 padding:5px 10px;font:700 12px system-ui;text-align:center;box-shadow:0 0 16px rgba(124,92,255,.55);cursor:pointer}
.globe-pin small{display:block;font-weight:600;color:#c4b5fd;font-size:10px}
.globe-pin.locked{border-color:#475569;box-shadow:none;opacity:.75}
.globe-pin.small{padding:3px 8px;font-size:11px}
.globe-hint{text-align:center;color:#94a3b8;font-size:12px;padding:6px}
</style>`;
V.worldMap=function(){
 return GLOBE_CSS+`<div id="globemap"></div>
 <div class="globe-hint">Drag to spin the globe · tap a realm to enter</div>
 <div style="text-align:center;padding:4px">${btn('hard',S.hard?'HARD':allRealmsCleared()?'NORMAL':'NORMAL · HARD LOCKED',true,'go')}</div>`;
};
const stageMapBase=V.stageMap;
V.stageMap=function(){
 return GLOBE_CSS+`<div id="regionmap"></div>
 <div class="globe-hint">${REALMS[S.realm]} — ${REALM_GEO[S.realm].region} · each stop is a real place</div>`
 +stageMapBase();
};
const globeRender=render;
render=function(){globeRender();
 if(tab==='map'){if(worldView)initGlobe();else initRegion();}};
render();
