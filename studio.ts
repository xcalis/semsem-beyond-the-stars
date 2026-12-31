import {art,sketch,draw,type Sketch} from './illustrations'
type Stroke={color:string,points:[number,number][]}
const strokes:Stroke[]=[]
const colors=['#263d87','#673224','#c73867','#723897','#167068']
let color=colors[0]
const studies:Sketch[]=Array.from(new Set<Sketch>(["rose","butterfly","birds","heart","tulip","flower","quill",...Object.keys(art) as Sketch[]])).filter(n=>!(["planet","comet","moon"] as Sketch[]).includes(n))
let study=0
export function studio(onInk=()=>{}){
 const box=document.querySelector<HTMLDialogElement>('#studio')!
 box.innerHTML=`<button class="exit" aria-label="Close sketchbook">×</button>
 <div class="label">Semsem’s Sketchbook</div>
 <div id="paper"><canvas aria-label="Drawing surface" width="1080" height="1080"></canvas><div id="guide"></div></div>
 <div class="paints">${colors.map((c,i)=>`<button style="--paint:${c}" aria-label="${['أزرق','بنّي','وردي','بنفسجي','أخضر'][i]}" aria-pressed="${c===color}"></button>`).join('')}</div>
 <div class="tools" lang="ar" dir="rtl"><button id="study">رسمة ثانية</button><button id="blank">إخفاء الرسم</button><button id="undo">تراجع</button><button id="save">حفظ</button></div>
 <div lang="ar" dir="rtl">هذا الدفتر إلچ… ارسمي بإصبعچ فوق الخطوط أو بحرّيتچ</div>`
 box.showModal()
 const c=box.querySelector('canvas')!,ctx=c.getContext('2d')!
 const guide=box.querySelector<HTMLElement>('#guide')!
 const undo=box.querySelector<HTMLButtonElement>('#undo')!
 const blank=box.querySelector<HTMLButtonElement>('#blank')!
 function trace(){
   guide.hidden=false
   blank.textContent='إخفاء الرسم'
   guide.innerHTML=sketch(studies[study])
   draw(guide)
 }
 trace()
 box.querySelector<HTMLButtonElement>('.exit')!.onclick=()=>box.close()
 box.querySelector<HTMLButtonElement>('#study')!.onclick=()=>{study=(study+1)%studies.length;trace()}
 blank.onclick=()=>{if(guide.hidden)trace();else{guide.hidden=true;blank.textContent='إظهار الرسم'}}
 box.querySelectorAll<HTMLButtonElement>('.paints button').forEach((b,i)=>b.onclick=()=>{
    box.querySelector('[aria-pressed=true]')!.setAttribute('aria-pressed','false')
    b.setAttribute('aria-pressed','true')
    color=colors[i]
 })
 function paint({color,points}:Stroke){
   ctx.strokeStyle=color;ctx.lineWidth=6;ctx.lineJoin=ctx.lineCap='round'
   ctx.beginPath();ctx.moveTo(...points[0])
   for(const [x,y] of points)ctx.lineTo(x+.01,y+.01)
   ctx.stroke()
 }
 function redraw(){
   ctx.clearRect(0,0,1080,1080)
   strokes.forEach(paint);undo.disabled=!strokes.length
 }
 redraw()
 undo.onclick=()=>{strokes.pop();redraw()}
 let active:number|undefined
 function input(e:PointerEvent){
   if(active!==e.pointerId||!strokes.length)return
   const r=c.getBoundingClientRect(),s=strokes[strokes.length-1]
   s.points.push([(e.clientX-r.left)*1080/r.width,(e.clientY-r.top)*1080/r.height])
   paint({color:s.color,points:s.points.slice(-2)})
 }
 c.onpointerdown=e=>{
   if(active!==undefined)return
   c.setPointerCapture(e.pointerId);active=e.pointerId
   onInk();strokes.push({color,points:[]});undo.disabled=false;input(e)
 }
 c.onpointermove=input
 c.onlostpointercapture=e=>{if(active===e.pointerId)active=undefined}
 box.querySelector<HTMLButtonElement>('#save')!.onclick=()=>{
   const out=document.createElement('canvas')
   out.width=out.height=1080
   const g=out.getContext('2d')!
   g.fillStyle='#fff7ea';g.fillRect(0,0,1080,1080)
   if(!guide.hidden){
     g.save();g.translate(0,135);g.scale(4.5,4.5)
     g.strokeStyle='#905038';g.globalAlpha=strokes.length ? .48 : 1;g.lineWidth=1.7
     guide.querySelectorAll('svg > path').forEach(p=>{
       g.save()
       if(p.hasAttribute('transform')){g.translate(240,0);g.scale(-1,1)}
       g.stroke(new Path2D(p.getAttribute('d')!));g.restore()
     })
     g.restore()
   }
   g.drawImage(c,0,0)
   g.fillStyle='#9c5047';g.font='30px Cinzel';g.textAlign='center';g.fillText('SEMSEM   ✦   2027',540,1030)
   const a=document.createElement('a');a.download='Semsem-'+Date.now()+'.png';a.href=out.toDataURL();a.click()
 }
}
