// Run with Node 18+ from the project directory. All network calls are disabled.
const assert = require('node:assert/strict');
const fs = require('node:fs');
global.window = global;
global.fetch = async () => { throw Error('offline test') };
for (const moduleName of ['meta','metrics','forecast','graph','live']) require('./'+moduleName);
for (const [,script] of fs.readFileSync('explore.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(script);
async function test(){
  const fc = await CAL.load();
  assert.equal(fc.source,'replay');
  const from=[13.082,80.242];
  const destinations=[[13.06,80.243],[13.04,80.23],[13.11,80.29],[13.01,80.24]];
  assert.ok(CAL.route({from,to:from}).error);
  assert.ok(CAL.route({from,to:[0,0]}).error);
  let count=0;
  for(const to of destinations) for(const mode of ['walk','cycle'])
    for(const hour of [0,6,18]) for(const profile of ['general','asthma']){
      const {routes,basis}=CAL.route({from,to,mode,hour,profile,lang:profile==='general'?'en':'ta'});
      assert.equal(basis,profile==='general'?'median':'p90');
      assert.ok(routes.fastest.km<=routes.cleanest.km);
      assert.ok(routes.cleanest.dose_ug<=routes.balanced.dose_ug);
      assert.ok(routes.balanced.dose_ug<=routes.fastest.dose_ug);
      assert.ok(routes.balanced.minutes<=1.25*routes.fastest.minutes);
      for(const r of Object.values(routes)){
        assert.ok(r.advice && r.category_label);
        assert.equal(r.timeline.length,7);
        assert.equal(r.timeline[0].dose_ug,r.dose_ug);
        assert.equal(r.timeline[6].hour,hour+6);
        assert.equal(r.best.dose_ug, Math.min(...r.timeline.map(t=>t.dose_ug)));
      }
      count++;
    }
  console.log(count,'replay scenarios passed plus two invalid trip checks');
}
test().catch(e=>{console.error(e);process.exitCode=1});
