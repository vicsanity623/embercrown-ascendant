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
