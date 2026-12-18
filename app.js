const $=s=>document.querySelector(s),base='https://github.com/Vishwatej384/',nav=$('nav'),menu=$('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}
function update(){let active='home';for(const s of document.querySelectorAll('section[id]'))if(s.getBoundingClientRect().top<innerHeight*.4)active=s.id;for(const a of nav.children)a.classList.toggle('active',a.hash==='#'+active)}
onscroll=update;update()
const search=$('input')
search.oninput=()=>{$('#list').innerHTML=repos.filter(n=>n.toLowerCase().includes(search.value.trim().toLowerCase())).map(n=>'<a href="'+base+n+'">'+n+' ↗</a>').join('')||'No matching repositories.'};search.oninput()
const {sin,cos,PI,random}=Math,tau=2*PI
;[
['AgentLab','AgentLab','Give a coding agent a failing Python test. Follow each edit, review the patch and see whether the test passes.','Python · Docker · AI agents','#c2a3ff'],
['DigitLab','DigitLab','Shift handwritten digits one pixel left and correct predictions fall from 354 to 210 out of 360. Inspect the nearest neighbors behind each prediction.','Machine learning · k-NN','#69deed'],
['MiniVec','MiniVec','Compare three ways to search vectors, from an exact scan to a graph that takes shortcuts between similar items.','NumPy · HNSW · FastAPI','#ffac85'],
['devhub-api-marketplace','DevHub','Publish an API, find it in the catalog and test the subscriber experience from key creation to revocation.','React · Spring Boot · H2','#92e9bb']
].forEach(([repo,title,desc,tech,color],k)=>{
let art=''
for(let j=0;j<58;j++){
let a=j*tau/58
if(k===1){let x=j%8,y=Math.floor(j/8);if(['00111100','01100110','01100110','00111100','01100110','01100110','00111100'][y]?.[x]==1)art+='<rect fill="currentColor" x="'+(195+27*x)+'" y="'+(55+27*y)+'" width="23" height="23" rx="4" opacity="'+(.55+random()*.45)+'"/>'}
else art+='<ellipse transform="translate('+(300+cos(a)*[90,0,55,85][k])+' '+(150+sin(a*(k===3?2:1))*40)+') rotate('+(k===2?j*3:sin(a)*35)+')" rx="'+(k===2?125:63)+'" ry="72" />'
}
$('#cards').innerHTML+='<a class="card" href="'+base+repo+'"><svg aria-hidden="true" viewBox="0 0 600 300" style="background:radial-gradient('+color+'30,#11121c);color:'+color+'" stroke="currentColor" fill="none">'+art+'</svg><h3>'+title+'</h3><p>'+desc+'</p><small>'+tech+'</small></a>'
})
const canvas=$('canvas'),ctx=canvas.getContext('2d'),pause=$('#pause'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let points=[],t=0,px=0,py=0,playing=!reduce,last=0
function path(u){return [sin(u)+2*sin(2*u),cos(u)-2*cos(2*u),-1.25*sin(3*u)]}
for(let i=0;i<560;i++){
let u=tau*i/560,[x,y,z]=path(u),[X,Y,Z]=path(u+.001),a=Math.atan2(Y-y,X-x),b=Math.atan2(Z-z,Math.hypot(X-x,Y-y))
for(let j=0;j<62;j++){
let v=tau*j/62+u*3,r=.57+.065*sin(5*v+3*u)+(random()<.09?random()**3*.56:0),m=r*cos(v),n=r*sin(v)
points.push([x-m*sin(a)-n*cos(a)*sin(b),y+m*cos(a)-n*sin(a)*sin(b),z+n*cos(b),random(),v])
}}
for(let i=0;i<1050;i++)points.push([random()*8-4,random()*8-4,random()*6-3,random()*.8,0,true])
function draw(){
let w=canvas.width,s=w/8,c=cos(t*.22-.35+px),d=sin(t*.22-.35+px),e=cos(.32*sin(t*.6)+py),f=sin(.32*sin(t*.6)+py)
ctx.clearRect(0,0,w,w);ctx.globalCompositeOperation='lighter'
for(let [x,y,z,h,v,dust] of points){
let X=x*c-y*d,Y=(x*d+y*c)*e-z*f,Z=(x*d+y*c)*f+z*e,l=(Z+2.6)/5.2,size=(.006+.018*h+.008*l)*s
ctx.fillStyle=X+Y*.6+sin(v+t)*.7< -1?'#63a6ff':X+Y*.7>1.2?'#cf85ff':'#9681ff'
ctx.globalAlpha=dust?h*.6:Math.min(1,(.15+.78*l*l)*(.55+h*.8)*(.8+.2*sin(v*4+t)))
ctx.fillRect(w*.5+s*X,w*.49+s*Y,size,size)
}}
function resize(){canvas.width=canvas.height=Math.min(1400,canvas.clientWidth*Math.max(1.6,devicePixelRatio));draw()}
resize();addEventListener('resize',resize)
canvas.onpointermove=ev=>{if(playing){px=(ev.offsetX/canvas.clientWidth-.5)*.45;py=(ev.offsetY/canvas.clientHeight-.5)*.45}}
function frame(now){if(!playing)return;if(now-last>33){if(canvas.getBoundingClientRect().bottom>0){t+=Math.min(.06,(now-last)/1000);draw()}last=now}requestAnimationFrame(frame)}
function sync(){pause.textContent=playing?'Ⅱ':'▷';pause.setAttribute('aria-label',playing?'Pause animation':'Play animation');if(playing)requestAnimationFrame(frame)}
pause.onclick=()=>{playing=!playing;sync()};sync()
if(!reduce){const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'});io.unobserve(target)}}));document.querySelectorAll('.card,article,h2').forEach(el=>io.observe(el))}
