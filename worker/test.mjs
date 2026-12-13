import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source = readFileSync(new URL('openaq-proxy.js',import.meta.url),'utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
let requests=0;
globalThis.fetch=async(url,opts)=>{
  assert.equal(new URL(url).host,'api.openaq.org');
  assert.equal(opts.headers['X-API-Key'],'fixture');
  requests++;
  return Response.json({results:[]});
};
const pass={limit:async()=>({success:true})},block={limit:async()=>({success:false})};
const env={CLIENT_LIMIT:pass,UPSTREAM_LIMIT:pass,OPENAQ_KEY:'fixture'};
const origin='https://meranjith28.github.io';
const loc='/v3/locations?bbox=80.195,12.935,80.305,13.185&limit=200';
const now=Date.now(), hours='/v3/sensors/123/hours?datetime_from='+new Date(now-78*3600000).toISOString()+'&datetime_to='+new Date(now).toISOString()+'&limit=200';
let checks=0;
async function test(expected,path=loc,headers={origin},method='GET',bindings=env){
  const response=await worker.fetch(new Request('https://worker.example'+path,{headers,method}),bindings);
  assert.equal(response.status,expected);
  if(expected===200)assert.equal(response.headers.get('Access-Control-Allow-Origin'),origin);
  checks++;
}
await test(403,loc,{});
await test(403,loc,{origin:'https://untrusted.example'});
await test(405,loc,{origin},'POST');
await test(204,loc,{origin},'OPTIONS');
await test(400,'/v3/other?limit=200');
await test(400,loc+'&limit=200');
await test(400,loc.replace('80.195','80.196'));
await test(400,hours.replace('datetime_from','invalid'));
await test(503,loc,{origin},'GET',{...env,CLIENT_LIMIT:null});
for(const name of ['CLIENT_LIMIT','UPSTREAM_LIMIT'])await test(429,loc,{origin},'GET',{...env,[name]:block});
assert.equal(requests,0);
await test(200);
await test(200,hours);
assert.equal(requests,2);
console.log(checks,'mock Worker checks passed');
