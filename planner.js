const el=id=>document.getElementById(id);
const demo=new URLSearchParams(location.search).get('demo')==='1';
if(demo){el('switch').href='index.html';el('switch').textContent='Live data';el('more').href='explore.html?demo=1'}
const sample=[[13.082,80.242],[13.06,80.243]];
const map=L.map('map',{zoomControl:false,scrollWheelZoom:false,minZoom:11,maxZoom:18}).setView([13.071,80.242],14);
L.control.zoom({position:'topright'}).addTo(map);
const base=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(map);
// The bundled graph keeps paths legible when external tiles are unavailable.
function roads(){
 const g=CA_GRAPH, decode=(s,T)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
 const lat=decode(g.lat,Int32Array),lon=decode(g.lon,Int32Array),u=decode(g.u,Int32Array),v=decode(g.v,Int32Array),hw=decode(g.hw,Uint8Array);
 const canvas=L.DomUtil.create('canvas','',map.getPanes().tilePane);
 canvas.style.cssText='position:absolute;pointer-events:none;z-index:0';
 function paint(){
  const size=map.getSize(),b=map.getBounds().pad(.05);
  canvas.width=size.x;canvas.height=size.y;
  L.DomUtil.setPosition(canvas,map.containerPointToLayerPoint([0,0]));
  const c=canvas.getContext('2d'),point=i=>map.latLngToContainerPoint([lat[i]/1e6,lon[i]/1e6]);
  const lines=[new Path2D(),new Path2D()];
  for(let e=0;e<g.m;e++){
   const i=u[e],j=v[e],a=lat[i]/1e6,o=lon[i]/1e6;
   if(a<b.getSouth()||a>b.getNorth()||o<b.getWest()||o>b.getEast())continue;
   const p=point(i),q=point(j),line=lines[+(/primary|secondary|trunk/.test(g.classes[hw[e]]))];
   line.moveTo(p.x,p.y);line.lineTo(q.x,q.y);
  }
  c.strokeStyle='#c8d6cf';c.lineWidth=1.4;c.stroke(lines[0]);c.strokeStyle='#fff';c.lineWidth=4;c.stroke(lines[1]);
 }
 map.on('moveend resize',paint);paint();
}
roads();
const pins=L.layerGroup().addTo(map),paths=L.layerGroup().addTo(map);
let points=sample,mode='walk',fc,slots,version=0,offset=0;
const pad=n=>String(n).padStart(2,'0');
function clock(m){const t=offset+m;return pad(Math.floor(t/60)%24)+':'+pad(t%60)+(t>=1440?' +1d':'')}
const name=p=>p[0].toFixed(4)+'° N, '+p[1].toFixed(4)+'° E';
function markers(){
 pins.clearLayers();
 points.forEach((p,i)=>L.marker(p,{icon:L.divIcon({className:'pin '+(i?'finish':''),html:i?'B':'A',iconSize:[32,32]})}).addTo(pins));
 el('start').textContent=name(points[0]);el('end').textContent=points[1]?name(points[1]):'Choose destination';
 el('hint').textContent=points[1]?'Tap the map to change the start.':'Tap the map to set your destination.';
}
function update(inspect){
 if(!slots)return;
 const minutes=+el('slack').value;
 const {rows,best,deadline,baseline}=chooseTrip(slots,minutes);
 const pick=inspect??best,r=pick.r,saved=baseline.dose_ug-r.dose_ug;
 const diff=baseline.dose_ug?Math.abs(100*saved/baseline.dose_ug).toFixed(1):'0.0';
 el('arrival').textContent=clock(deadline)+' IST';
 el('budget').textContent=(minutes>=60?Math.floor(minutes/60)+' h ':'')+(minutes%60||!minutes?minutes%60+' min ':'')+'extra';
 el('slack').setAttribute('aria-valuetext',el('budget').textContent);
 el('answer').innerHTML=`<small>${pick.h===best.h?'LOWEST ESTIMATED DOSE':'SELECTED DEPARTURE'} · ${mode.toUpperCase()}</small>
 <strong>Leave at ${clock(60*pick.h)}</strong>
 Arrive ${clock(pick.arrival)} · ${r.km} km · ${r.minutes} min
 <div class="metrics"><div><b>${r.dose_ug.toFixed(2)}</b><small>µg estimated</small></div><div><b>${diff}%</b><small>${saved<0?'higher dose':saved>0?'lower dose':'same dose'}</small></div><div><b>${deadline-pick.arrival} min</b><small>before deadline</small></div></div>
 <small>Compared with the shortest trip at ${clock(0)} (${baseline.dose_ug.toFixed(2)} µg).</small>
 ${pick.h!==best.h?'<button id="back">Return to recommendation</button>':''}`;
 if(el('back'))el('back').onclick=()=>update();
 paths.clearLayers();
 L.polyline(baseline.coords,{color:'#b9561e',weight:10,dashArray:'6 7'}).addTo(paths);
 L.polyline(r.coords,{color:'#fff',weight:7}).addTo(paths);
 L.polyline(r.coords,{color:'#00745b',weight:4.5}).addTo(paths);
 const max=Math.max(1,...rows.map(x=>x.r.dose_ug));
 el('bars').replaceChildren();
 for(const row of rows){
   const button=document.createElement('button');
   button.className='slot'+(row.h===best.h?' win':'');
   button.disabled=!!row.late;button.setAttribute('aria-pressed',row.h===pick.h);
   button.innerHTML=(row.late?'Late':row.r.dose_ug.toFixed(1)+'<i style="height:'+Math.round(55*row.r.dose_ug/max)+'px"></i>')+'<span>'+clock(row.h*60)+'</span>';
   button.onclick=()=>update(row);el('bars').append(button);
 }
 el('summary').textContent=rows.filter(x=>!x.late).length+' of 7 departures fit. Select a bar to compare. Green marks the lowest estimated dose.';
}
async function plan(){
 const id=++version;slots=null;paths.clearLayers();markers();
 el('bars').replaceChildren();el('summary').textContent='';el('arrival').textContent='—';
 el('answer').textContent=points.length===1?'Choose your destination on the map.':'Checking seven departures…';
 if(!fc||points.length<2)return;
 const results=[];
 for(let h=0;h<=6;h++){
  await new Promise(resolve=>setTimeout(resolve,0));if(id!==version)return;
  const trip=CAL.route({from:points[0],to:points[1],mode,hour:h+(fc.startHour||0)});
  if(trip.error){el('answer').textContent=trip.error;return}
  results.push(trip.routes);
 }
 slots=results;
 map.fitBounds(L.latLngBounds([...slots[0].fastest.coords,...slots.flatMap(s=>s.cleanest.coords)]),{padding:[48,55],maxZoom:16,animate:false});
 update();
}
map.on('click',e=>{
 const {lat,lng}=e.latlng,[s,w,n,east]=CA_META.area.bbox;
 if(lat<s||lat>n||lng<w||lng>east){el('hint').textContent='Outside coverage. Try central Chennai.';return}
 points=points.length===2?[[lat,lng]]:[points[0],[lat,lng]];plan();
});
for(const k of ['walk','cycle'])el(k).onclick=()=>{mode=k;for(const m of ['walk','cycle'])el(m).setAttribute('aria-pressed',m===mode);plan()};
el('reset').onclick=()=>{points=sample;el('slack').value=180;el('walk').click()};
el('slack').oninput=()=>update();
markers();
CAL.load().then(data=>{
 fc=data;
 const baseHour=+fc.now.slice(11,13);
 offset=baseHour*60;
 if(fc.source==='live'){
  // Never offer an already elapsed departure. Sample forecasts at the next full hour.
  const now=new Date(Date.now()+19800000);
  const next=new Date((Math.floor(now.getTime()/3600000)+1)*3600000);
  offset=next.getUTCHours()*60;fc.tripDate=next.toISOString().slice(0,10);
  const shift=Math.round((next-Date.parse(fc.now+':00Z'))/3600000);
  if(shift<0||shift>6){el('answer').textContent='Refresh to get a current forecast.';return}
  fc.startHour=shift;
 }
 const label=fc.source==='live'?(fc.sensors?'Live · '+fc.sensors+' sensors + model':'Live · model'):(fc.source==='cached'?'Saved forecast':'Historical demo');
 el('status').textContent='CHENNAI  /  '+label+'  ·  '+(fc.tripDate||fc.now.slice(0,10))+' IST';
 el('source').textContent='First departure '+clock(0)+' IST. '+(fc.source==='live'?'Forecast-based estimates.':'Replay only. These times are historical.')+' Waiting exposure excluded.';
 plan();
}).catch(()=>el('answer').textContent='Unable to load air data. Try the historical demo.');
if(demo){
 el('guide').hidden=false;
 for(const [key,val] of [['tight',0],['loose',180]]) el(key).onclick=()=>{
  points=sample;el('slack').value=val;el('walk').click();
 };
}
