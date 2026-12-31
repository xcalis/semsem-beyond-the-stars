import {motion} from './motion'
import {sphere} from './sphere'
export function universe(){
 const c=document.querySelector('canvas')!,g=c.getContext('2d')!
 const move=motion()
 let render:ReturnType<typeof sphere>|undefined
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let w=0,h=0,last=0,zoom=0,scene=-1,birth=0
 const stars=Array.from({length:640},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6])
 function resize(){
   w=innerWidth;h=innerHeight
   const d=Math.min(devicePixelRatio,Math.sqrt(2300000/(w*h)),2)
   c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)
 }
 resize();addEventListener('resize',resize)
 function frame(ms:number){
   requestAnimationFrame(frame)
   if(document.hidden||ms-last<(reduce.matches&&!document.querySelector('#dome[open]')?450:30))return
   last=ms
   const t=reduce.matches?0:ms/1000
   const {x,y,roll,open,view}=move(ms)
   if(open){
     render??=sphere()
     render(view,t)
     return
   }
   const n=Math.min(stars.length,Math.floor(w*h/1700)+115)
   g.clearRect(0,0,w,h)
   zoom=reduce.matches?0:zoom*.89
   g.save()
   g.translate(w/2,h/2);g.rotate(roll*.012);g.translate(-w/2,-h/2)
   const wrap=(v:number,range:number)=>((v+12)%(range+24)+range+24)%(range+24)-12
   for(let i=0;i<n;i++){
     const [a,b,z,p]=stars[i]
     const galaxy=[1,2,5,6,11].includes(scene)&&i%2===0
     const radius=z*Math.min(w,h)*.64
     const angle=a*.45+z*6+i%3*2.094+t*.045
     const u=galaxy?Math.cos(angle)*radius:(a-.5)*w
     const v=galaxy?Math.sin(angle)*radius*.46-u*.28+b*32-16:(b-.5)*h
     const depth=14+z*z*118
     const px=w/2+u*(1+zoom*z)+x*depth+Math.sin(t*.2+p)*5
     const py=h/2+v*(1+zoom*z)+y*depth+Math.cos(t*.17+p)*6
     const X=galaxy?px:wrap(px,w),Y=galaxy?py:wrap(py,h)
     const r=.32+z*z*1.18
     g.globalAlpha=.58+.39*Math.sin(t*(.65+a)+p)
     g.fillStyle=i%3?'#fff9ee':'#ffdb97'
     g.beginPath();g.arc(X,Y,r,0,7);g.fill()
     if(i%19===0){g.fillRect(X-.45,Y-r*4,.9,r*8);g.fillRect(X-r*3,Y-.4,r*6,.8)}
   }
   g.restore()
   if(!reduce.matches){
     const p=t%8
     if(p<1.6){
       const X=w*.84-p*w*.42,Y=h*.04+p*h*.23
       const grad=g.createLinearGradient(X,Y,X+w*.14,Y-h*.077)
       grad.addColorStop(0,'#fff7da');grad.addColorStop(1,'#fff0')
       g.globalAlpha=Math.sin(p*1.96);g.strokeStyle=grad
       g.beginPath();g.moveTo(X,Y);g.lineTo(X+w*.14,Y-h*.077);g.stroke()
     }
     if(scene===8||ms-birth<4800&&scene===0){
       for(let k=0;k<5;k++){
         const f=((ms-birth+450*k)%2400)/2400
         const X=w*[.17,.78,.45,.87,.27][k],Y=h*[.32,.18,.15,.54,.62][k]
         g.globalAlpha=(1-f)**2;g.fillStyle=['#ffdf90','#ead7ff','#ffa998'][k%3]
         for(let j=0;j<90;j++){
           const R=Math.min(w,h)*(.13+.14*stars[j][0])*Math.sqrt(f)
           g.fillRect(X+Math.cos(j*2.4)*R,Y+Math.sin(j*2.4)*R+f*f*62,2,2)
         }
       }
     }
   }
 }
 requestAnimationFrame(frame)
 return (s:number)=>{if(s!==scene){scene=s;zoom=.85;birth=performance.now()}}
}
