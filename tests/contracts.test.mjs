import assert from 'node:assert/strict'
import { test } from 'node:test'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import collector from '../collector.mjs'

const source=()=>readFileSync('dist/server/index.js','utf8')
async function app(){
  execFileSync(process.execPath,['build.cjs'])
  return (await import('data:text/javascript;base64,'+Buffer.from(source()).toString('base64'))).default
}
test('generated Sites Worker serves complete page, with no secret/config literal',async()=>{
  const worker=await app()
  const r=await worker.fetch(new Request('https://test.invalid/'),{})
  assert.equal(r.status,200)
  assert.match(r.headers.get('Content-Type'),/text\/html/)
  const body=await r.text()
  for(const id of ['planet','pair','observe','plot','spec','refresh'])assert.match(body,new RegExp('id="'+id+'"'))
  assert.match(body,/WebGL|webgl/)
  assert.doesNotMatch(body,/ENTRY_HTML|ENTRY_CSS|GLOBE_CODE|LAND_MAP|SEED_DATA/)
  assert.equal((await worker.fetch(new Request('https://test.invalid/pulse'),{})).status,503)
  assert.equal((await worker.fetch(new Request('https://test.invalid/unknown'),{})).status,404)
})
test('Sites proxy forwards server-side credential and preserves response/failure',async()=>{
  const worker=await app()
  const old=globalThis.fetch
  try{
    const row={id:0,checked:1,ok:1,latest:1,error:null,body:'[[1,2]]'}
    globalThis.fetch=async (url,opts)=>{
      assert.equal(url,'https://collector.example.invalid/')
      assert.equal(opts.headers.Authorization,'Bearer sample-key')
      return Response.json([row])
    }
    const r=await worker.fetch(new Request('https://test.invalid/pulse'),{PULSE_URL:'https://collector.example.invalid/',PULSE_KEY:'sample-key'})
    assert.deepEqual(await r.json(),[row])
    globalThis.fetch=async()=>new Response(null,{status:503})
    assert.equal((await worker.fetch(new Request('https://test.invalid/pulse'),{PULSE_URL:'https://collector.example.invalid/',PULSE_KEY:'sample-key'})).status,502)
  }finally{globalThis.fetch=old}
})
test('Collector blocks missing or wrong credentials before touching storage',async()=>{
  const r=new Request('https://collector.example.invalid/')
  assert.equal((await collector.fetch(r,{})).status,403)
  assert.equal((await collector.fetch(r,{KEY:'sample-key'})).status,403)
  const authorized=new Request(r,{headers:{Authorization:'Bearer sample-key'}})
  const DB={prepare:sql=>({all:async()=>({results:[{id:0}]})})}
  assert.deepEqual(await (await collector.fetch(authorized,{KEY:'sample-key',DB})).json(),[{id:0}])
})
test('Scheduled collector writes all six source types and preserves cached body on source failure',async()=>{
  const old=globalThis.fetch, records=new Map(), now=Date.now()-60000, iso=new Date(now).toISOString()
  const DB={prepare:sql=>({bind:(...args)=>({run:async()=>{
    if(sql.startsWith('INSERT OR REPLACE')){let [id,checked,ok,latest,body]=args;records.set(id,{checked,ok,latest,body,error:null})}
    else{let [id,checked,error]=args;records.set(id,{...records.get(id),checked,error})}
  }})})}
  const feed=[{time_tag:iso,Kp:3}],dst=[{time_tag:iso,dst:-14}],goes=[{max_time:iso,max_class:'M1.0'}]
  const quake={features:[{properties:{time:now,mag:6,place:'test',url:'https://example.invalid/'}}]}
  const rss='<rss><channel><item><pubDate>'+new Date(now).toUTCString()+'</pubDate><gdacs:eventtype>TC</gdacs:eventtype><title>test</title><link>https://example.invalid/</link><gdacs:alertlevel>Green</gdacs:alertlevel></item></channel></rss>'
  try{
    globalThis.fetch=async u=>{
      if(u.includes('k-index'))return Response.json(feed)
      if(u.includes('kyoto-dst'))return Response.json(dst)
      if(u.includes('xray-flares'))return Response.json(goes)
      if(u.includes('geojson'))return Response.json(quake)
      if(u.includes('rss.xml'))return new Response(rss)
      if(u.includes('.png'))return new Response(Uint8Array.of(137,80,78,71))
      throw Error('Unexpected endpoint')
    }
    await collector.scheduled({}, {DB})
    assert.equal(records.size,6)
    for(const value of records.values()){assert.equal(value.error,null);assert.ok(value.body.length)}
    const before=records.get(0).body
    globalThis.fetch=async()=>new Response(null,{status:503})
    await collector.scheduled({}, {DB})
    assert.equal(records.get(0).body,before)
    assert.match(records.get(0).error,/503/)
  }finally{globalThis.fetch=old}
})
