import * as T from 'three'
export function mountTour(){
const q=s=>document.querySelector(s),stage=q('#stage'),tour=q('#tour'),screen=q('#screen'),bar=q('#modes'),hint=q('#hint'),canvas=q('#viewer'),range=q('#angle'),buttons=[...bar.querySelectorAll('button')],clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
let available=false,camera,renderer,room,pan=0,tilt=0,fov=78,last,request,active=false,ready=false
function init(){
renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
camera=new T.PerspectiveCamera()
room=new T.Scene()
let image=new T.TextureLoader().load('/images/cabin.webp',()=>{ready=true;screen.classList.remove("still");refresh()});image.colorSpace=T.SRGBColorSpace;image.minFilter=T.LinearFilter
let dome=new T.Mesh(new T.SphereGeometry(10,96,64),new T.MeshBasicMaterial({map:image,side:T.DoubleSide}));dome.scale.z=-1;room.add(dome)
available=true
}
try{init()}catch(e){console.warn(e);tour.classList.add('no-webgl')}
tour.classList.remove('pending-tour')
function refresh(){if(!request)request=requestAnimationFrame(draw)}
function draw(){
request=0
let w=screen.clientWidth,h=screen.clientHeight
range.value=pan*180/Math.PI
if(!available||!ready){canvas.style.visibility='hidden';screen.style.backgroundPosition=(50+pan*15)+'% '+clamp(50-tilt*45,0,100)+'%';screen.style.backgroundSize='auto '+Math.max(100,152*78/fov)+'%';return}
canvas.style.visibility='visible';screen.style.backgroundSize=''
const sz=renderer.getSize(new T.Vector2()); if(sz.x!==w||sz.y!==h)renderer.setSize(w,h,false)
camera.aspect=w/h
camera.position.set(0,0,0)
camera.lookAt(Math.cos(pan)*Math.cos(tilt),Math.sin(tilt),Math.sin(pan)*Math.cos(tilt))
camera.fov=2*Math.atan(Math.tan(fov*Math.PI/360)*Math.min(1,1.52/camera.aspect))*180/Math.PI
camera.updateProjectionMatrix();renderer.render(room,camera)
}
stage.classList.add('inside')
range.min=-145;range.max=145;range.setAttribute('aria-label','Look around the cabin')
buttons.forEach((b,i)=>{b.textContent=['Left seat','Dashboard','Right seat','Starlights'][i];b.onclick=()=>{buttons.forEach(x=>x.classList.toggle('is-active',x===b));pan=[-1.54,0,1.54,0][i];tilt=i===3?1.04:-.08;fov=78;refresh()}})
if(hint)hint.textContent=available?'Drag to look around':'Photo panorama · drag to pan'
screen.classList.toggle('still',!available||!ready)
range.oninput=()=>{pan=Number(range.value)*Math.PI/180;refresh()}
screen.onpointerdown=e=>{screen.setPointerCapture(e.pointerId);last=[e.clientX,e.clientY];active=true}
screen.onpointermove=e=>{if(!active)return;let dx=e.clientX-last[0],dy=e.clientY-last[1];last=[e.clientX,e.clientY];pan=clamp(pan-dx*.005,-2.53,2.53);tilt=clamp(tilt+dy*.005,-1,1.3);refresh()}
screen.onlostpointercapture=()=>active=false
for(let k of [-1,1])q(k>0?'#closer':'#wider').onclick=()=>{fov=clamp(fov-k*12,36,94);refresh()}
q('#restore').onclick=()=>{pan=tilt=0;fov=78;refresh()}
const ro=new ResizeObserver(refresh);
ro.observe(screen);
refresh();
return()=>{
  if(request)cancelAnimationFrame(request);
  ro.disconnect();
  renderer?.dispose();
};
}
