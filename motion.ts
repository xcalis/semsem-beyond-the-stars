// A device frame in portrait coordinates is Rz(alpha) Rx(beta) Ry(gamma).
// Express it relative to the first reading, accounting for the screen rotation.
type Q=[number,number,number,number]
const identity:Q=[0,0,0,1]
const rad=Math.PI/180
function mul([a,b,c,d]:Q,[x,y,z,w]:Q):Q{
 return [a*w+b*z-c*y+d*x,b*w+c*x-a*z+d*y,c*w+a*y-b*x+d*z,d*w-a*x-b*y-c*z]
}
const inverse=([a,b,c,d]:Q):Q=>[-a,-b,-c,d]
function axis(i:number,v:number):Q{
 const q:Q=[0,0,0,Math.cos(v/2)];q[i]=Math.sin(v/2);return q
}
export function matrix([x,y,z,w]:Q){
 return [
   1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),
   2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),
   2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)
 ]
}
const clamp=(v:number)=>Math.max(-1,Math.min(1,v))
const get=(q:string)=>document.querySelector<HTMLElement>(q)!
export function roomMotion(stage:HTMLElement){
 const surface=get('#atelier'),entry=get('#motion'),panel=get('#tour')
 const status=get('#signal'),sensor=get('#sensor')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let inTour=false,enabled=false,version=0,timer=0,source=''
 let origin:Q|undefined,tiltX=0,tiltY=0,panX=0,panY=0,zoom=1
 let viewX=0,viewY=0,viewScale=1,raf=0
 function paint(){
   const k=reduced.matches?1:.24
   const boundsX=Math.max(0,(stage.offsetWidth*zoom-surface.clientWidth)/2)
   const boundsY=Math.max(0,(stage.offsetHeight*zoom-surface.clientHeight)/2)
   const x=clamp(tiltX+panX)*boundsX,y=clamp(tiltY+panY)*boundsY
   viewScale+=(zoom-viewScale)*k
   viewX+=(x-viewX)*k;viewY+=(y-viewY)*k
   stage.style.transform='translate3d('+viewX.toFixed(2)+'px,'+viewY.toFixed(2)+'px,0) scale('+viewScale.toFixed(5)+')'
   raf=(Math.abs(viewScale-zoom)>.0001||Math.abs(viewX-x)+Math.abs(viewY-y)>.05)?requestAnimationFrame(paint):0
 }
 function move(){if(!raf)raf=requestAnimationFrame(paint)}
 function center(){
   origin=undefined;tiltX=tiltY=panX=panY=0;move()
 }
 function reading(e:DeviceOrientationEvent){
   if(!enabled||document.hidden||e.beta==null||e.gamma==null||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return
   if(source&&source!==e.type)return
   const rotation=screen.orientation?.angle??window.orientation??0
   const q=mul(mul(axis(2,(e.alpha||0)*rad),axis(0,e.beta*rad)),mul(axis(1,e.gamma*rad),axis(2,-rotation*rad)))
   if(!origin)origin=inverse(q)
   if(!source){
     source=e.type;clearTimeout(timer)
     sensor.setAttribute('aria-pressed','true')
     sensor.textContent='ثبّتي الغرفة'
     status.textContent='الميلان شغّال · لفّي التلفون أو اسحبي بإصبعچ'
   }
   const m=matrix(mul(origin,q))
   tiltX=Math.tanh((-m[2]+m[3]*.4)*3.1);tiltY=Math.tanh(-m[5]*3.2)
   move()
 }
 const events=['deviceorientation','deviceorientationabsolute']
 function stop(message:string){
   version++;clearTimeout(timer)
   for(const event of events)window.removeEventListener(event,reading as EventListener)
   enabled=false;source='';sensor.textContent='تفعيل الميلان'
   sensor.setAttribute('aria-pressed','false');status.textContent=message
   center()
 }
 async function enable(){
   const attempt=++version
   const api=window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {requestPermission?:()=>Promise<string>}
   const fallback='ما وصلني ميلان من الجهاز · اسحبي الغرفة بإصبعچ'
   if(!api||!window.isSecureContext){stop(fallback);return}
   status.textContent='ثبّتي التلفون لحظة… وتگدرين تسحبين هسّه'
   try{
     const permission=api.requestPermission?await api.requestPermission():'granted'
     if(attempt!==version)return
     if(permission!=='granted'){stop('إذن الحركة مغلق · اسحبي الغرفة بإصبعچ');return}
     enabled=true;sensor.textContent='إيقاف الميلان'
     for(const event of events)window.addEventListener(event,reading as EventListener,{passive:true})
     timer=window.setTimeout(()=>{if(attempt===version&&!source)stop(fallback)},3000)
   }catch{if(attempt===version)stop(fallback)}
 }
 function tour(open:boolean){
   inTour=open
   document.body.classList.toggle('touring',open)
   panel.hidden=!open
   get('main').inert=open
   const text=open?'رجوع':'حرّكي الغرفة'
   entry.setAttribute('aria-pressed',String(open));entry.setAttribute('aria-label',text)
   entry.querySelector('span')!.textContent=text
   zoom=open?1.48:1
   stop('')
   if(open)void enable()
 }
 entry.onclick=()=>tour(!inTour)
 get('#center').onclick=center
 sensor.onclick=()=>{if(enabled)stop('الميلان متوقّف · اسحبي الغرفة بإصبعچ');else void enable()}
 let pointer:number|undefined,sx=0,sy=0,startX=0,startY=0,moved=false
 surface.addEventListener('pointerdown',e=>{
   if(pointer!=null||e.button!==0)return
   pointer=e.pointerId;sx=e.clientX;sy=e.clientY;startX=panX;startY=panY;moved=false
 })
 surface.addEventListener('pointermove',e=>{
   if(pointer!==e.pointerId)return
   const dx=e.clientX-sx,dy=e.clientY-sy
   if(!moved&&Math.hypot(dx,dy)<6)return
   if(!moved){moved=true;surface.setPointerCapture(pointer)}
   panX=clamp(startX+dx/Math.max(35,(stage.offsetWidth*zoom-surface.clientWidth)/2))
   panY=clamp(startY+dy/Math.max(35,(stage.offsetHeight*zoom-surface.clientHeight)/2))
   move()
 })
 const release=(e:PointerEvent)=>{if(pointer===e.pointerId)pointer=undefined}
 window.addEventListener('pointerup',release)
 window.addEventListener('pointercancel',release)
 surface.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopImmediatePropagation()}},true)
 window.addEventListener('keydown',e=>{
   if(!inTour||document.querySelector('dialog[open]'))return
   if(e.key==='Escape'){tour(false);return}
   if(e.key==='ArrowLeft')panX=clamp(panX+.35)
   if(e.key==='ArrowRight')panX=clamp(panX-.35)
   if(e.key==='ArrowUp')panY=clamp(panY+.35)
   if(e.key==='ArrowDown')panY=clamp(panY-.35)
   move()
 })
 window.addEventListener('resize',center)
 screen.orientation?.addEventListener('change',center)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)center()})
 return ()=>{if(inTour)tour(false);else center()}
}
