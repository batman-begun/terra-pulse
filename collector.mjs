const urls=["https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json","https://services.swpc.noaa.gov/products/kyoto-dst.json","https://services.swpc.noaa.gov/json/goes/primary/xray-flares-7-day.json","https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson","https://www.gdacs.org/xml/rss.xml","https://nckobs.hu/data/sr/SR_dynspec_codemo_latest.png"]
const utc=s=>Date.parse(s+(/[Z+]|-\d\d:\d\d$/.test(s)?'':'Z'))
function normalize(i,a){
if(i<2){if(Array.isArray(a[0]))a=a.slice(1).map(r=>({time_tag:r[0],Kp:r[1],dst:r[1]}));return a.map(o=>[utc(o.time_tag),o.Kp??o.kp??o.dst]).filter(([t,v])=>isFinite(t)&&v!=null&&Math.abs(v)<1000).map(([t,v])=>[t,+v]).sort((a,b)=>a[0]-b[0])}
if(i===2)return a.filter(o=>o.max_time&&o.max_class).map(o=>[utc(o.max_time),i,'Mặt Trời',o.max_class+' · Đỉnh bùng phát',urls[i],o.max_class])
if(i===3)return a.features.map(({properties:o})=>[o.time,i,'Động đất','M'+o.mag+' · '+o.place,o.url,o.mag])
return (a.match(/<item\b[^>]*>[\s\S]*?<\/item>/gi)||[]).map(o=>{
const val=k=>(o.split('<'+k+'>')[1]||'').split('</'+k+'>')[0].replace(/<!\[CDATA\[|\]\]>/g,'').replaceAll('&amp;','&').trim()
let k=val('gdacs:eventtype')
return [Date.parse(val('pubDate')||val('gdacs:fromdate')),4,({EQ:'EQ',TC:'Bão',FL:'Lũ',TS:'Sóng thần',VO:'Núi lửa'})[k]||'Khác',val('title')+' · '+val('gdacs:alertlevel'),val('link')]
}).filter(o=>o[2]!='EQ')
}
async function pulse(env){
await Promise.all(urls.map(async(url,id)=>{
let t=Date.now(),error
for(let src of id===4?[url,'https://gdacs.org/xml/rss.xml']:[url,url])try{
let r=await fetch(src,{signal:AbortSignal.timeout(14000),headers:{Accept:'*/*'}})
if(!r.ok)throw Error('HTTP '+r.status)
if(id===5){
const bytes=new Uint8Array(await r.arrayBuffer())
if(bytes[0]!==137||bytes[1]!==80||bytes.length>1450000)throw Error('PNG '+bytes.length)
let bin=''
for(let n=0;n<bytes.length;n+=16384)bin+=String.fromCharCode(...bytes.subarray(n,n+16384))
await env.DB.prepare('INSERT OR REPLACE INTO feeds VALUES(?,?,?,?,?,NULL)').bind(id,t,Date.now(),Date.parse(r.headers.get('last-modified'))||null,btoa(bin)).run()
return}
let a=normalize(id,id===4?await r.text():await r.json()).filter(o=>Number.isFinite(o[0])&&o[0]<=t+60000)
if(!a.length)throw Error('No valid records')
await env.DB.prepare('INSERT OR REPLACE INTO feeds VALUES(?,?,?,?,?,NULL)').bind(id,t,Date.now(),Math.max(...a.map(o=>o[0])),JSON.stringify(a)).run()
return
}catch(e){error=e.message.slice(0,120)}
await env.DB.prepare('INSERT INTO feeds(id,checked,error) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET checked=excluded.checked,error=excluded.error').bind(id,t,error).run()
}))
}
export default {async scheduled(e,env){await pulse(env)},async fetch(r,env){
if(!env.KEY||r.headers.get('Authorization')!=='Bearer '+env.KEY)return new Response(null,{status:403})
return Response.json((await env.DB.prepare('SELECT * FROM feeds ORDER BY id').all()).results,{headers:{'Cache-Control':'no-store'}})
}}
