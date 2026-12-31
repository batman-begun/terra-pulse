export default {async fetch(request,env){
let path=new URL(request.url).pathname
if(path==='/')return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})
if(path!='/pulse')return new Response(null,{status:404})
try{
if(!env.PULSE_URL||!env.PULSE_KEY)return new Response(null,{status:503})
let r=await fetch(env.PULSE_URL,{headers:{Authorization:'Bearer '+env.PULSE_KEY},redirect:'error',signal:AbortSignal.timeout(15000)})
if(r.ok)return Response.json(await r.json(),{headers:{'Cache-Control':'no-store'}})
}catch{}
return new Response(null,{status:502})
}}
