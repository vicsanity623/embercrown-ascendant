'use strict';
/* Workshop fits one phone screen, no scrolling: compact layouts do
   most of it, this scales the whole panel down the last bit on
   shorter screens or with a big inventory, and stretches the panel
   to fill the space between header and bottom nav. */
(function(){
 function fit(){
  const v=document.getElementById('view');if(!v)return;
  document.body.dataset.tab=tab;document.body.dataset.sub=sub;
  if(tab!=='forge'){document.body.style.overflow='';v.style.height='';v.style.overflow='';v.style.paddingTop='';v.style.paddingBottom='';return}
  let w=document.getElementById('fitwrap');
  if(!w){w=document.createElement('div');w.id='fitwrap';
   while(v.firstChild)w.append(v.firstChild);v.append(w)}
  const head=document.getElementById('top'),nav=document.getElementById('nav');
  const headH=head?head.offsetHeight:118,navH=nav?nav.offsetHeight:84;
  const avail=window.innerHeight-headH-navH-10;
  if(avail<200)return;
  w.style.transform='none';w.style.minHeight=avail+'px';
  const h=w.scrollHeight;if(!h)return;
  const scale=Math.min(1,avail/h);
  document.body.style.overflow='hidden';if(window.scrollY)window.scrollTo(0,0);
  v.style.paddingTop=(headH+5)+'px';v.style.paddingBottom='0';
  v.style.height=(headH+5+avail)+'px';v.style.overflow='hidden';
  w.style.transformOrigin='top center';
  w.style.transform=scale<1?'scale('+scale+')':'none';
  w.dataset.scale=scale.toFixed(3);
 }
 const oldRender=render;
 render=function(){oldRender();fit()};
 window.addEventListener('resize',fit);
 window.addEventListener('orientationchange',()=>setTimeout(fit,80));
 window.addEventListener('load',fit);
 setInterval(()=>{if(tab==='forge')fit()},900);
 fit();
})();
