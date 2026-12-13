const assert=require('node:assert/strict');
global.window=global;
global.fetch=async()=>{throw Error('fixed replay')};
for(const f of ['meta','graph','metrics','forecast','live','window']) require('./'+f);
(async()=>{
  const fc=await CAL.load();
  assert.equal(fc.source,'replay');
  let checks=0;
  for(const to of [[13.06,80.243],[13.04,80.23],[13.11,80.29],[13.01,80.24]]) for(const mode of ['walk','cycle']){
    const slots=Array.from({length:7},(_,hour)=>CAL.route({from:[13.082,80.242],to,hour,mode}).routes);
    let prev=Infinity;
    for(const slack of [0,15,30,60,90,120,180,240,300,360]){
      const {best,deadline,rows,saved,percent}=chooseTrip(slots,slack);
      assert.ok(best.arrival<=deadline && saved>=0 && best.r.dose_ug<=prev);
      prev=best.r.dose_ug;
      for(const [h,s] of slots.entries()) for(const r of Object.values(s)){
        if(h*60+r.minutes<=deadline)assert.ok(!rows[h].late && best.r.dose_ug<=r.dose_ug);
      }
      if(to[0]===13.06 && mode==='walk' && [0,60,180].includes(slack))console.log(fc.now,slack,best.h,best.r.minutes,best.r.dose_ug,percent.toFixed(1));
      checks++;
    }
  }
  console.log(checks,'deadline cases passed');
})().catch(e=>{console.error(e);process.exitCode=1});
