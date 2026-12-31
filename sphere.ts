// Project a star shell through a rotating camera. Local coordinates face -Z.
export function sphere(){
 const canvas=document.querySelector<HTMLCanvasElement>('#sphere')!
 const g=canvas.getContext('2d')!
 let seed=2027
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function tile(size:number){
   const c=document.createElement('canvas')
   c.width=c.height=size
   return c.getContext('2d')!
 }
 function cloud(color:string){
   const c=tile(128),fill=c.createRadialGradient(64,64,0,64,64,64)
   fill.addColorStop(0,color);fill.addColorStop(1,'transparent')
   c.fillStyle=fill;c.fillRect(0,0,128,128);return c.canvas
 }
 const mist=[cloud('#6955fc'),cloud('#cf8aff'),cloud('#448cff'),cloud('#ffcca4')]
 function moon(){
   const m=tile(512)
   m.save()
   m.beginPath();m.arc(256,256,252,0,Math.PI*2);m.clip()
   m.fillStyle='#fff0d2';m.fillRect(0,0,512,512)
   for(let j=0;j<550;j++){
     const size=rand()*95
     m.globalAlpha=.06+rand()*.12
     m.drawImage(mist[j%4],rand()*512-size/2,rand()*512-size/2,size,size)
   }
   for(let j=0;j<900;j++){
     const x=rand()*512,y=rand()*512,r=.5+Math.pow(rand(),6)*19
     const edge=Math.sqrt(Math.max(.008,1-((x-256)**2+(y-256)**2)/65536))
     m.save();m.translate(x,y);m.rotate(Math.atan2(y-256,x-256));m.scale(edge,1)
     m.globalAlpha=.05+rand()*.13;m.fillStyle='#453472'
     m.beginPath();m.arc(0,0,r,0,7);m.fill()
     m.beginPath();m.arc(r*.15,r*.17,r*.83,0,7);m.fillStyle='#fff';m.fill()
     m.restore()
   }
   m.globalAlpha=1
   const shadow=m.createRadialGradient(88,112,24,132,154,415)
   shadow.addColorStop(0,'#fffbe392');shadow.addColorStop(.56,'#ffa75d1a')
   shadow.addColorStop(.75,'#3a285064');shadow.addColorStop(.92,'#221d4fcf');shadow.addColorStop(1,'#6263ac')
   m.fillStyle=shadow;m.fillRect(0,0,512,512)
   m.restore()
   return m.canvas
 }
 const lunar=moon()
 const points=Array.from({length:4600},(_,i)=>{
   const a=rand()*Math.PI*2
   const lat=i<2300?Math.asin(rand()*2-1):.47*Math.sin(a+.45)+(rand()+rand()+rand()-1.5)*.23
   return [Math.cos(lat)*Math.sin(a),Math.sin(lat),-Math.cos(lat)*Math.cos(a),rand(),rand()*6]
 })
 let w=0,h=0
 return function render(m:number[],t:number){
   if(w!==canvas.clientWidth||h!==canvas.clientHeight){
     w=canvas.clientWidth;h=canvas.clientHeight
     const d=Math.min(2,devicePixelRatio,Math.sqrt(2200000/(w*h)))
     canvas.width=w*d;canvas.height=h*d;g.setTransform(d,0,0,d,0,0)
   }
   const f=Math.min(w,h)*.92
   g.globalAlpha=1;g.fillStyle='#050924';g.fillRect(0,0,w,h)
   let X=0,Y=0,Z=0
   function project(x:number,y:number,z:number){
     Z=-(m[6]*x+m[7]*y+m[8]*z)
     if(Z<.19)return false
     X=w/2+f*(m[0]*x+m[1]*y+m[2]*z)/Z
     Y=h/2-f*(m[3]*x+m[4]*y+m[5]*z)/Z
     return true
   }
   g.globalCompositeOperation='lighter'
   for(let i=2300;i<2550;i++){
     const [a,b,c,r]=points[i]
     if(!project(a,b,c))continue
     const radius=f*(.14+r*.44)/Z
     g.globalAlpha=.043+.028*Math.sin(t*.16+i)
     g.drawImage(mist[i%3],X-radius,Y-radius,radius*2,radius*2)
   }
   for(let i=0;i<points.length;i++){
     const [a,b,c,r,p]=points[i]
     if(!project(a,b,c)||X<0||Y<0||X>w||Y>h)continue
     const size=.38+r*r*(i<2300?1.15:.64)
     g.globalAlpha=.58+.38*Math.sin(t*(.7+r)+p)
     g.fillStyle=i%3?'#fff5de':'#bbb5ff'
     g.beginPath();g.arc(X,Y,size,0,7);g.fill()
     if(i%20===0){
       g.drawImage(mist[(i/20)%4],X-8,Y-8,16,16)
       g.fillRect(X-.45,Y-5,.9,10);g.fillRect(X-4,Y-.45,8,.9)
     }
   }
   const drift=.04*Math.sin(t*.18)
   if(project(drift,.09+.025*Math.cos(t*.27),-1)){
     const R=f*.197/Z
     g.globalAlpha=.38;g.drawImage(mist[3],X-2.9*R,Y-2.9*R,5.8*R,5.8*R)
     g.globalAlpha=.6;g.drawImage(mist[1],X-1.9*R,Y-1.9*R,3.8*R,3.8*R)
     g.save();g.translate(X,Y);g.rotate(Math.atan2(-m[3],m[0]))
     g.globalCompositeOperation='source-over';g.globalAlpha=1
     g.drawImage(lunar,-R,-R,2*R,2*R)
     g.restore()
   }
   // An inclined orbital plane on the opposite side of the sky.
   if(project(0,-.04,1)){
     const r=f*.19/Z
     g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1
     g.translate(X,Y);g.rotate(Math.atan2(-m[3],m[0])-.36)
     const s=g.createRadialGradient(-r*.5,-r*.44,0,0,0,r)
     s.addColorStop(0,'#ffd5ac');s.addColorStop(.45,'#ac6694');s.addColorStop(.92,'#161339');s.addColorStop(1,'#9971d8')
     g.strokeStyle='#ffdfab99';g.lineWidth=2
     g.beginPath();g.ellipse(0,0,r*1.9,r*.29,0,0,7);g.stroke()
     g.fillStyle=s;g.beginPath();g.arc(0,0,r,0,7);g.fill()
     for(let j=0;j<7;j++){g.lineWidth=1+j%3;g.beginPath();g.ellipse(0,0,r*(1.46+j*.074),r*(.22+j*.012),0,0,Math.PI);g.stroke()}
     g.restore()
   }
   for(let i=0;i<120;i++){
     const [a,b,c,r,p]=points[i]
     if(!project(a+.06*Math.cos(t*.17+p),b+.08*Math.sin(t*.19+p),c))continue
     const glint=3+r*6;g.globalAlpha=.26+r*.16;g.drawImage(mist[3],X-glint,Y-glint,glint*2,glint*2)
   }
   g.globalAlpha=1;g.globalCompositeOperation='source-over'
 }
}
