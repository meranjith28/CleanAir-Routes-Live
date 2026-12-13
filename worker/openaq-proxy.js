// Keep OPENAQ_KEY in Worker secrets. Both rate limit bindings are required.
const origins = new Set([
  'https://meranjith28.github.io',
  'https://cleanair-routes-live.bonnyreed36.chatgpt.site',
  'http://localhost:8000', 'http://localhost:8765'
]);
function upstreamURL(requestURL) {
  const {pathname,searchParams:q} = new URL(requestURL);
  if (q.get('limit') !== '200') return null;
  const box = '80.195,12.935,80.305,13.185';
  if (pathname === '/v3/locations' && q.size === 2 && q.get('bbox') === box)
    return 'https://api.openaq.org/v3/locations?bbox='+box+'&limit=200';
  if (!/^\/v3\/sensors\/[1-9]\d{0,11}\/hours$/.test(pathname) || q.size !== 3) return null;
  const start = Date.parse(q.get('datetime_from')), end = Date.parse(q.get('datetime_to'));
  const hour = 3600000;
  if (!(start < end && end-start <= 79*hour && Math.abs(end-Date.now()) <= hour)) return null;
  const params = new URLSearchParams({datetime_from:new Date(start).toISOString(),
    datetime_to:new Date(end).toISOString(),limit:'200'});
  return 'https://api.openaq.org'+pathname+'?'+params;
}
export default {
  async fetch(req,env) {
    const origin = req.headers.get('Origin');
    if (!origins.has(origin)) return new Response('Forbidden',{status:403});
    const cors = {'Access-Control-Allow-Origin':origin,'Vary':'Origin',
      'Access-Control-Allow-Methods':'GET, OPTIONS'};
    const reject = (status,extra={}) => new Response(null,{status,headers:{...cors,...extra,'Cache-Control':'no-store'}});
    if (req.method === 'OPTIONS') return reject(204);
    if (req.method !== 'GET') return reject(405,{Allow:'GET, OPTIONS'});
    const url = upstreamURL(req.url);
    if (!url) return reject(400);
    if (!env.OPENAQ_KEY || !env.CLIENT_LIMIT || !env.UPSTREAM_LIMIT) return reject(503);
    try {
      const client = req.headers.get('CF-Connecting-IP') || 'unknown';
      if (!(await env.CLIENT_LIMIT.limit({key:client})).success ||
          !(await env.UPSTREAM_LIMIT.limit({key:'openaq'})).success)
        return reject(429,{'Retry-After':'60'});
    } catch { return reject(503); }
    try {
      const r = await fetch(url,{headers:{'X-API-Key':env.OPENAQ_KEY},redirect:'manual'});
      if (!r.ok) return reject(r.status===429?429:502);
      return new Response(r.body,{headers:{...cors,'Content-Type':'application/json','Cache-Control':'public, max-age=600'}});
    } catch { return reject(502); }
  }
};
