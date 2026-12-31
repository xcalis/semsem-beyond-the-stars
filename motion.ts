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
export function motion(){
 const dome=get('#dome') as HTMLDialogElement,entry=get('#motion') as HTMLButtonElement
 const status=get('#skyStatus'),toggle=get('#sensor') as HTMLButtonElement
 const sky=get('#sky'),surface=get('#sphere')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let origin:Q|null=null,goal=identity,current=identity
 let automatic=true,sensor=false,started=false,timeout=0,version=0,last=0
 let yaw=0,pitch=0,x=0,y=0,dragX=0,dragY=0,sx=0,sy=0,roll=0
 let tracking:number|undefined
 function calibration(){
   origin=null;goal=current=identity;yaw=pitch=dragX=dragY=x=y=0
 }
 function update(){
   entry.classList.toggle('live',started)
   toggle.textContent=sensor?'إيقاف الميلان':'تفعيل الميلان'
   toggle.setAttribute('aria-pressed',String(sensor))
   entry.title=started?'السما تتحرّك وياچ':'حرّكي السما'
 }
 function orientation(e:DeviceOrientationEvent){
   if((!sensor&&!automatic)||(reduced.matches&&!sensor)||e.beta==null||e.gamma==null||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return
   const angle=screen.orientation?.angle??window.orientation??0
   const q=mul(mul(axis(2,(e.alpha??0)*rad),axis(0,e.beta*rad)),mul(axis(1,e.gamma*rad),axis(2,-angle*rad)))
   if(!origin)origin=inverse(q)
   goal=mul(origin,q)
   if(!started){
     sensor=true;started=true;clearTimeout(timeout);update()
     status.textContent='لفّي التلفون ببطء… السما تتحرّك وياچ'
   }
 }
 function stop(text:string){
   automatic=false;version++;clearTimeout(timeout)
   window.removeEventListener('deviceorientation',orientation)
   started=sensor=false;status.textContent=text;calibration();update()
 }
 async function enable(){
   const turn=++version
   const fallback='الميلان مو متاح هسّه، اسحبي السما بإصبعچ'
   const api=window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {requestPermission?:()=>Promise<string>}
   if(!api||!window.isSecureContext){stop(fallback);return}
   status.textContent='ثبّتي التلفون لحظة، وبعدين حرّكيه'
   try{
     if(api.requestPermission){
       const choice=await api.requestPermission()
       if(turn!==version)return
       if(choice!=='granted'){stop('تگدرين تحرّكين السما بالسحب بدون إذن الحركة');return}
     }
     if(turn!==version)return
     calibration();sensor=true;update()
     window.addEventListener('deviceorientation',orientation,{passive:true})
     timeout=window.setTimeout(()=>{if(!started&&turn===version)stop(fallback)},3500)
   }catch{if(turn===version)stop(fallback)}
 }
 entry.onclick=()=>{
   dome.showModal()
   calibration()
   if(!sensor&&!reduced.matches&&automatic)void enable()
   else if(!sensor)status.textContent='اسحبي السما أو فعّلي الميلان'
 }
 toggle.onclick=()=>{if(sensor)stop('اسحبي السما بإصبعچ');else void enable()}
 get('#centerSky').onclick=calibration
 get('#exitSky').onclick=()=>dome.close()
 dome.onclose=()=>{tracking=undefined;calibration()}
 window.addEventListener('orientationchange',calibration)
 screen.orientation?.addEventListener('change',calibration)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)calibration()})
 reduced.addEventListener('change',()=>{if(reduced.matches)stop('اسحبي السما بإصبعچ')})
 surface.onpointerdown=e=>{
   if(tracking!==undefined)return
   surface.setPointerCapture(e.pointerId);tracking=e.pointerId;x=e.clientX;y=e.clientY
 }
 surface.onpointermove=e=>{
   if(e.pointerId!==tracking)return
   const speed=1.7/Math.max(270,Math.min(innerHeight,innerWidth))
   yaw+=(e.clientX-x)*speed;pitch=clamp(pitch/1.45+(e.clientY-y)*speed/1.45)*1.45
   x=e.clientX;y=e.clientY
 }
 surface.onlostpointercapture=()=>{tracking=undefined}
 dome.addEventListener('keydown',e=>{
   if(e.key.startsWith('Arrow'))e.preventDefault()
   if(e.key==='ArrowLeft')yaw-=.13
   if(e.key==='ArrowRight')yaw+=.13
   if(e.key==='ArrowUp')pitch-=.13
   if(e.key==='ArrowDown')pitch+=.13
 })
 const main=get('main')
 main.style.touchAction='pan-y pinch-zoom'
 let startX=0,startY=0
 main.addEventListener('pointerdown',e=>{startX=e.clientX;startY=e.clientY})
 main.addEventListener('pointermove',e=>{
   if(started||reduced.matches||dome.open||(e.target as Element).closest('button,input,nav'))return
   dragX=clamp(e.pointerType==='mouse'?e.clientX/innerWidth*2-1:(e.clientX-startX)/150)
   dragY=clamp(e.pointerType==='mouse'?e.clientY/innerHeight*2-1:(e.clientY-startY)/180)
 })
 function release(){dragX=dragY=0}
 for(const ev of ['pointercancel','pointerleave','pointerup'])main.addEventListener(ev,release)
 if(!reduced.matches&&window.isSecureContext&&'DeviceOrientationEvent' in window){
   window.addEventListener('deviceorientation',orientation,{passive:true})
 }
 function step(ms:number){
   const k=1-Math.exp(-Math.min(ms-last,90)/90)
   last=ms
   const sign=goal.reduce((sum,v,i)=>sum+v*current[i],0)<0?-1:1
   const mix=current.map((v,i)=>v+(goal[i]*sign-v)*k)
   const len=Math.hypot(...mix)
   current=mix.map(v=>v/len) as Q
   const m=matrix(inverse(current))
   const dx=started?Math.tanh(-m[2]*2.7):clamp(dragX+(reduced.matches?0:.32*Math.sin(ms*.00024)))
   const dy=started?Math.tanh(m[5]*2.7):clamp(dragY+(reduced.matches?0:.21*Math.sin(ms*.00032)))
   sx+=(dx-sx)*k;sy+=(dy-sy)*k;roll+=((started?-m[3]*4:dragX*.9)-roll)*k
   if(!dome.open){
     const amount=Math.max(Math.abs(sx),Math.abs(sy),Math.abs(roll)*.3)
     sky.style.translate=sx*3+'% '+sy*3+'%'
     sky.style.scale=String(1.055+amount*.06)
     sky.style.rotate=roll*.52+'deg'
     main.style.setProperty('--mx',sx.toFixed(3))
     main.style.setProperty('--my',sy.toFixed(3))
   }
   const camera=mul(axis(1,-yaw),mul(axis(0,-pitch),current))
   return {view:matrix(inverse(camera)),x:sx,y:sy,roll,live:started,open:dome.open}
 }
 update()
 return step
}
