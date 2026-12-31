// Local development only. No production credentials needed.
import { createServer } from 'node:http'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
execFileSync(process.execPath,['build.cjs'],{stdio:'inherit'})
const source=readFileSync('dist/server/index.js','utf8')
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
const host='127.0.0.1', port=Number(process.env.PORT||8787)
createServer(async (req,res)=>{
  let response
  try {
    response = req.url === '/pulse'
      ? Response.json([], {headers:{'Cache-Control':'no-store'}})
      : await worker.fetch(new Request('http://'+host+':'+port+req.url),{})
  } catch {
    response=new Response(null,{status:500})
  }
  res.writeHead(response.status,Object.fromEntries(response.headers))
  res.end(Buffer.from(await response.arrayBuffer()))
}).listen(port,host,()=>console.log('Local preview: http://'+host+':'+port+' (empty dataset; no remote collection)'))
