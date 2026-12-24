/* Nine Chronicles design assets - PERSONAL USE ONLY, never production.
   Hotlinked from official planetarium/NineChronicles repo (development).
   Replace/remove before any public or commercial use. */
const NC='https://raw.githubusercontent.com/planetarium/NineChronicles/development/nekoyume/Assets/Resources/UI/Icons/';
const NC_NAV={home:'Navigation/icon_Navigation_001.png',map:'Navigation/icon_Navigation_005.png',
 forge:'Navigation/icon_Navigation_008.png',arena:'Navigation/icon_Navigation_011.png',hero:'Navigation/icon_Navigation_003.png'};
const NC_SLOT={weapon:'Item/13100000.png',armor:'Item/10210000.png',belt:'Item/10310000.png',
 ring:'Item/10510000.png',necklace:'Item/10410000.png'};
const NC_ELEM=['ElementalType/icon_elemental_fire.png','ElementalType/icon_elemental_water.png',
 'ElementalType/icon_elemental_wind.png','ElementalType/icon_elemental_land.png','ElementalType/icon_element_normal.png'];
const NC_BUFF=['Buff/icon_buff_plus_attack.png','Buff/icon_buff_iceshield.png','Buff/icon_buff_plus_speed.png',
 'Buff/icon_buff_lifesteal.png','Buff/icon_buff_plus_defense.png','Buff/icon_buff_focus.png'];
window.ncImg=(path,size=34)=>`<img src="${NC}${path}" width="${size}" height="${size}" style="object-fit:contain" alt="" loading="lazy" onerror="this.remove()">`;
/* slot icons everywhere svg(slot) is used */
const _svg=svg;
svg=function(s){return NC_SLOT[s]?ncImg(NC_SLOT[s],34):_svg(s)};
/* nav icons injected after each render */
const _render=render;
render=function(){_render();
 document.querySelectorAll('#nav button').forEach(b=>{
  const k=(b.dataset.a||'').split(':')[1];
  if(NC_NAV[k]&&!b.querySelector('img'))
   b.insertAdjacentHTML('afterbegin',ncImg(NC_NAV[k],26))})};
render();

/* targeted gear tiers (visually verified escalating sets) + materials + loot */
const NC_GEAR={
 weapon:['10100000','10121000','10131000','10134001','10143000','10151001','10155000','10181000'],
 armor:['10210000','10221000','10231001','10240000','10243001','10252000','10270000','10282000'],
 belt:['10310000','10321000','10332000','10343000','10351001','10353001','10370000','10381000'],
 necklace:['10410000','10421000','10432000','10443000','10451001','10453001','10471000','10482000'],
 ring:['10510000','10520000','10530000','10540000','10550000','10552001','10570000','10580000']};
const NC_MAT={fen:'302004',wisp:'306084',shard:'301000',amber:'306014',splinter:'306070',
 pearl:'302016',bark:'302020',seed:'302028',ore:'302000',tear:'306042',spark:'10630003',
 fang:'306098',bone:'306056',ash:'306028',voids:'10650004',crown:'10660000',embercore:'10640004',kingsash:'306028',starfall:'306084',dawnshard:'302016',crownheart:'10660000',firstflame:'10630003',
 weapon:'303000',armor:'303101',ring:'303400',necklace:'303303',belt:'303202',
 gold:'302024',xp:'10620003',ember:'10640004'};
window.ncGear=(slot,tier,size=64)=>NC_GEAR[slot]?ncImg('Item/'+NC_GEAR[slot][Math.min(7,tier||0)]+'.png',size):'';
window.ncMat=(m,size=40)=>NC_MAT[m]?ncImg('Item/'+NC_MAT[m]+'.png',size):null;
