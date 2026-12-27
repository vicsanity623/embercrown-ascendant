'use strict';
/* Elden Dungeons ad hooks — PREPPED, NOT LIVE.
   Standalone Embercrown: AD_ENABLED=false, no buttons render, stub resolves false.
   Elden Earth wiring day: set AD_ENABLED=true and replace rewardedAd()
   body with the existing Appodeal rewarded flow (Diamond Wheel).
   Grants below then run as-is; in Elden Earth they must move server-side
   with idempotency keys + server cap checks (see brief addendum).
   Test mode: localStorage.setItem('emberAdsTest','1') simulates a completed ad.
   NEVER grant EB / RP / cash-convertible / wheel spins from these. */
const AD_ENABLED=false;
const AD_TEST=(()=>{try{return localStorage.getItem('emberAdsTest')==='1'}catch(e){return false}})();
const AD_PLACEMENTS={
 ap_refill:{cap:5,label:'Watch ad: refill AP'},
 refill_shard:{cap:3,label:"Watch ad: refill + Adventurer's Shard"},
 craft_discount:{cap:5,label:'Watch ad: -25% this craft/upgrade'},
 defeat_retry:{cap:3,label:'Watch ad: retry free (no AP)'},
 sweep_bonus:{cap:5,label:'Watch ad: +50% sweep loot'},
 daily_chest:{cap:1,label:"Watch ad: today's bonus chest"}
};
function adDayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function adCounts(){if(S.adDay!==adDayKey()){S.adDay=adDayKey();S.adCounts={}}return S.adCounts}
function adAvailable(id){return (AD_ENABLED||AD_TEST)&&!!AD_PLACEMENTS[id]&&(adCounts()[id]||0)<AD_PLACEMENTS[id].cap}
function adBtn(id){return adAvailable(id)?btn('adwatch:'+id,AD_PLACEMENTS[id].label,true,'go'):''}
/* THE swap point. Elden Earth: return appodealRewarded(id) here. */
function rewardedAd(id){
 if(AD_TEST)return Promise.resolve(true);
 if(!AD_ENABLED)return Promise.resolve(false);
 return Promise.resolve(false); /* wired in Elden Earth build */
}
const AD_GRANTS={
 ap_refill(){S.stam=CONFIG.stamina;toast('AP refilled')},
 refill_shard(){S.stam=CONFIG.stamina;S.advShard=(S.advShard||0)+1;toast("Refill + 1 Adventurer's Shard")},
 daily_chest(){const ore=500+Math.floor(Math.random()*500);S.ore=(S.ore||0)+ore;S.frag=(S.frag||0)+10;S.ccrys=(S.ccrys||0)+3;toast('Bonus chest: +'+ore+' ore, +10 fragments, +3 crystals')},
 /* context placements: grant applied by caller after rewardedAd() resolves true.
    craft_discount: caller multiplies cost by .75 at confirm.
    defeat_retry: caller re-enters stage without AP cost.
    sweep_bonus: caller adds 50% of sweep tally. */
 craft_discount(){},defeat_retry(){},sweep_bonus(){}
};
A.adwatch=id=>{
 if(!adAvailable(id)){toast('No ad available right now');return}
 rewardedAd(id).then(done=>{
  if(!done){toast('No ad available right now');return}
  adCounts()[id]=(adCounts()[id]||0)+1;
  AD_GRANTS[id]&&AD_GRANTS[id]();
  save();render();
 });
};
window.rewardedAd=rewardedAd;window.adBtn=adBtn;window.adAvailable=adAvailable;
