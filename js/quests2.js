/* Milestone quest catalog: XP + AP rewards 50..5000 */
(function(){
 const Q=[];
 const add=(id,name,desc,ap,xp,check)=>Q.push({id,name,desc,ap,xp,check});
 [5,10,25,50,75,100,150,200,300,400,500,750,999].forEach((lv,i)=>
  add('lv'+lv,'Reach Level '+lv,'Grow to level '+lv,50+i*i*22,lv*40,()=>S.lv>=lv));
 REALMS.forEach((r,i)=>{if(i>0)add('realm'+i,'Unlock '+r,'Open realm '+(i+1)+': '+r,200*i,800*i,()=>realmOpen(i))});
 [10,25,50,100,250,500].forEach((n,i)=>
  add('tower'+n,'Tower Floor '+n,'Clear endless tower floor '+n,100+i*i*60,n*30,()=>S.tower>=n));
 [1000,5000,20000,100000,500000,2000000].forEach((n,i)=>
  add('cp'+n,'Power '+fmt(n),'Reach '+fmt(n)+' CP',150+i*i*90,n/5,()=>power()>=n));
 RAR.forEach((r,i)=>{if(i>=2)add('craft'+i,'Craft '+r+' gear','Craft or own a '+r+' item',120*i*i,600*i,
  ()=>S.inv.some(x=>x.r>=i)||Object.keys(S.crafted||{}).length>0&&S.inv.some(x=>x.r>=i))});
 KRAR.forEach((r,i)=>{if(i>=2)add('kai'+i,'Own '+r+' Kai','Summon a '+r+' Kai',150*i*i,700*i,
  ()=>(S.kais||[]).some(k=>k.r>=i))});
 add('hard1','First Hard clear','Win any Hard stage',300,2000,()=>S.done[1].some(d=>d>0));
 add('realm9','The Ember Throne','Unlock the final realm',5000,100000,()=>realmOpen(8));
 add('lv999','Ascendant','Reach level 999',5000,500000,()=>S.lv>=999);
 const ensure=()=>{S.mq=S.mq||{}};
 A.mqclaim=id=>{ensure();const q=Q.find(x=>x.id===id);
  if(!q||S.mq[id]||!q.check())return;
  S.mq[id]=1;S.stam+=q.ap;gain({xp:q.xp});
  toast(q.name+': +'+q.ap+' AP, +'+fmt(q.xp)+' EXP');save();render()};
 const oldHome=V.home;
 V.home=function(){ensure();
  const ready=Q.filter(q=>!S.mq[q.id]&&q.check());
  const next=Q.filter(q=>!S.mq[q.id]&&!q.check()).slice(0,6);
  const done=Q.filter(q=>S.mq[q.id]).length;
  const row=q=>`<div class="row line"><span><b>${q.name}</b><br><small>${q.desc} · +${q.ap} AP · +${fmt(q.xp)} EXP</small></span>`+
   (q.check()&&!S.mq[q.id]?btn('mqclaim:'+q.id,'Claim',true,'go'):'<small>'+(S.mq[q.id]?'Done':'Locked')+'</small>')+'</div>';
  return oldHome()+card('Milestone Quests ('+done+'/'+Q.length+')',
   (ready.length?'<p><b>'+ready.length+' ready to claim</b></p>'+ready.map(row).join(''):'')+
   next.map(row).join(''))};
})();
