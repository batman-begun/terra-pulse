;(()=>{
const el=id=>document.getElementById(id);let cv=el('planet'),human=el('pair'),paper=el('paper'),PI=Math.PI
const map=new Image(),clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
let yaw=1.79,pitch=.28,drag=null,run=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,last=0,clock=0,paint
// Perspective ray-sphere intersection. Sample geographic coordinates in the rotating object's frame.
const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const fs=`
precision highp float;
uniform sampler2D earth;
uniform float yaw,pitch,t,grid,side;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float seg(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(v,p-a)/dot(v,v),0.,1.));}
void main(){
vec2 uv=gl_FragCoord.xy/side;
vec2 cell=floor(uv*grid);
vec2 p=((cell+.5)/grid-.5)*2.13;
vec3 ray=normalize(vec3(p,-sqrt(15.)));
float b=-4.*ray.z,D=b*b-15.;
if(D<0.)discard;
vec3 n=normalize(vec3(0.,0.,4.)+(b-sqrt(D))*ray);
float light=max(0.,dot(n,normalize(vec3(-.65,.48,.69))));
float edge=1.-sqrt(D);
n.xy=rot(-.22)*n.xy;
n.yz=rot(-pitch)*n.yz;
float lon=atan(n.x,n.z)+yaw,lat=asin(clamp(n.y,-1.,1.));
vec2 m=vec2(fract(.5+lon/6.2831853),.5-lat/3.14159265);
float land=texture2D(earth,m).r;
float noise=fract(sin(dot(mod(cell,127.),vec2(12.9898,78.233)))*43758.545);
vec2 l=abs(fract(m*vec2(24.,12.)+.5)-.5);
float lines=1.-smoothstep(.01,.049,min(l.x,l.y));
float sweep=pow(max(0.,cos(lon*2.-t*.55+lat)),24.);
float bit=step(.5,fract(noise+floor(t*.65+noise)*.117));
vec2 q=fract(uv*grid)-.5;
float zero=abs(length(q*vec2(1.42,1.))-.345);
float one=min(seg(q,vec2(-.16,.19),vec2(.025,.34)),min(seg(q,vec2(.025,.34),vec2(.025,-.34)),seg(q,vec2(-.16,-.34),vec2(.19,-.34))));
float d=mix(zero,one,bit);
float ink=1.-smoothstep(.035+.036*land,.1+.04*land,d);
float alpha=mix(.17+.12*noise+.24*lines,.81+.19*noise,land)+.37*pow(edge,3.);
vec3 color=mix(vec3(.11,.16,.155),vec3(.49,.045,.14),land);
color*=.62+.46*light;
color=mix(color,vec3(.75,.045,.095),sweep*.66);
gl_FragColor=vec4(color,ink*alpha);
}`
function webgl(){
const g=cv.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false})
if(!g)throw Error()
const pr=g.createProgram()
for(const [type,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const sh=g.createShader(type);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(pr,sh)}
g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error();g.useProgram(pr)
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW)
const a=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0)
const T=g.TEXTURE_2D;g.bindTexture(T,g.createTexture());g.texImage2D(T,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,map)
for(let k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(T,k,g.CLAMP_TO_EDGE)
g.texParameteri(T,g.TEXTURE_MIN_FILTER,g.LINEAR)
const loc=['yaw','pitch','t','grid','side'].map(k=>g.getUniformLocation(pr,k))
return ()=>{g.viewport(0,0,cv.width,cv.height);g.clear(g.COLOR_BUFFER_BIT);[yaw,pitch,clock,Math.round(clamp(cv.clientWidth/5.9,64,105)),cv.width].forEach((v,i)=>g.uniform1f(loc[i],v));g.drawArrays(g.TRIANGLES,0,3)}
}
function software(){
const buf=document.createElement('canvas');buf.width=1440;buf.height=720;const b=buf.getContext('2d');b.drawImage(map,0,0);const data=b.getImageData(0,0,1440,720).data
let c=cv.getContext('2d');if(!c){const fresh=cv.cloneNode();for(let k of ['onpointerup','onpointerdown','onpointermove','onpointercancel','onlostpointercapture','onkeydown'])fresh[k]=cv[k];cv.replaceWith(fresh);cv=fresh;c=cv.getContext('2d')}
return ()=>{let w=cv.width,u=w/72;c.clearRect(0,0,w,w);c.font='bold '+u+'px monospace';c.textAlign='center'
for(let j=-34;j<=34;j++)for(let i=-34;i<=34;i++){let x=i/34,y=j/34,z=Math.sqrt(1-x*x-y*y);if(!isFinite(z))continue
let lat=Math.asin(y*Math.cos(pitch)+z*Math.sin(pitch)),lon=Math.atan2(x,z*Math.cos(pitch)-y*Math.sin(pitch))+yaw
let land=data[4*(Math.floor(((lon/(2*PI)+.5)%1+1)%1*1440)+1440*Math.floor(360-lat*720/PI))]
c.fillStyle=land?'#8b152e':'#11191644';c.fillText((i*151+j*57+i*j)&1,w/2+i*u,w/2-j*u+u*.34)}}
}
function fit(c){let s=Math.min(2,devicePixelRatio||1);c.width=Math.round(c.clientWidth*s);c.height=Math.round(c.clientHeight*s);return s}
const man='M55 28 Q48 24 48 13 Q49 2 60 2 Q72 2 72 14 Q72 23 65 28 L66 35 Q72 38 83 40 Q90 42 91 55 L96 80 L103 109 L105 122 L100 129 L97 118 L95 121 L94 108 L83 82 L79 62 L73 91 L78 116 Q80 128 74 153 L73 172 Q76 185 72 204 L70 225 L79 235 L78 238 L61 237 L62 225 L61 182 L62 157 L57 124 L51 163 L48 187 L41 222 L43 235 L25 235 L33 224 L35 193 Q33 182 38 162 L37 120 L41 90 L36 61 L19 80 Q11 85 9 74 L6 32 L1 20 L2 12 L7 16 L9 6 L14 9 L16 22 L13 32 L20 60 L31 44 Q37 37 53 35Z'
const woman='M48 40 Q36 42 31 37 Q35 32 35 18 Q35 1 50 1 Q67 1 66 22 Q67 32 72 37 L57 39 Q80 41 80 54 L84 85 L96 120 L94 132 L89 126 L88 115 L75 87 L69 64 Q67 77 64 86 Q66 94 74 110 Q79 123 70 152 L65 171 Q70 189 65 205 L61 226 L70 235 L54 235 L53 223 L54 191 L52 166 L50 131 L45 166 Q48 188 43 203 L40 225 L43 235 L28 235 L33 224 L31 186 L34 164 L26 127 Q24 111 34 90 L31 64 L25 90 L12 119 L10 132 L5 126 L7 114 L17 82 L21 51 Q23 41 42 40Z'
let dots=[]
function layout(){
fit(cv);let r=fit(paper),c=paper.getContext('2d');c.scale(r,r);c.font='10px monospace';let w=paper.clientWidth,h=paper.clientHeight
for(let x=2;x<w;x+=10)for(let y=9;y<h;y+=10){c.fillStyle='rgba(98,102,105,'+(.045+Math.random()*.085)+')';c.fillText(Math.random()>.5?'0':'1',x,y)}
r=fit(human);dots=[]
const mask=document.createElement('canvas');mask.width=240;mask.height=244;let m=mask.getContext('2d')
m.translate(8,1);m.fill(new Path2D(man));m.translate(117,14);m.scale(.94,.94);m.fill(new Path2D(woman))
let d=m.getImageData(0,0,240,244).data
for(let y=1;y<242;y+=4)for(let x=1;x<237;x+=3)if(d[(y*240+x)*4+3])dots.push([x,y,Math.random()])
paint?.();people()
}
function people(){
let c=human.getContext('2d'),w=human.width,h=human.height,u=h/245
c.clearRect(0,0,w,h);c.save();c.translate(w/2-120*u,0);c.scale(u,u);c.font='bold 5.5px monospace'
for(let [x,y,k] of dots){let beat=Math.exp(-((y-60)**2+(x-(x<120?74:173))**2)/140)
c.fillStyle=beat>.12||k<.14?'#8b152e':'#111916';c.globalAlpha=.76+k*.23;c.fillText(k>.5?'1':'0',x,y+3+Math.sin(clock*1.6)*beat*1.7)}
c.restore();c.font='10px monospace';for(let i=0;i<w;i+=13){if(Math.abs(i-w/2)<116*u)continue;c.fillStyle='#8b152e66';c.fillText(i%2,i,h*.96+Math.sin(i/28-clock)*3)}
}
let raf;function frame(t){if(!visible||document.hidden)return
if(t-last>39){let dt=Math.min(.08,(t-last)/1000);last=t;if(run&&!drag){clock+=dt;yaw-=dt*.073;paint();people()}}
if(run)raf=requestAnimationFrame(frame)}
function sync(){el('pause').textContent=run?'Ⅱ Tạm dừng':'▷ Tiếp tục';cancelAnimationFrame(raf);if(run&&paint)raf=requestAnimationFrame(frame)}
el('pause').onclick=()=>{run=!run;sync()}
el('reset').onclick=()=>{yaw=1.79;pitch=.28;paint?.()}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
cv.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*3/cv.clientWidth;pitch=clamp(drag[3]+(e.clientY-drag[1])*3/cv.clientWidth,-1.45,1.45);paint?.()}
cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=()=>drag=null
cv.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=e.key=='ArrowLeft'?-.16:e.key=='ArrowRight'?.16:0;pitch=clamp(pitch+(e.key=='ArrowUp'?.12:e.key=='ArrowDown'?-.12:0),-1.45,1.45);paint?.()}
map.onload=()=>{try{paint=webgl()}catch{paint=software()}layout();sync()
let pending=0;new ResizeObserver(()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(layout)}).observe(el('entry'))
new IntersectionObserver(([e])=>{if(visible!==e.isIntersecting){visible=e.isIntersecting;if(visible)sync()}}).observe(cv)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()})}
map.src='data:image/png;base64,LAND_MAP'
})()
