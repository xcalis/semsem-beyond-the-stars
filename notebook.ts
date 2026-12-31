import {art, type Sketch} from './illustrations'

const studies:Sketch[]=['butterfly','rose','cat','birds','bouquet','heart','signature']
const colors=['#293b82','#a93061','#613e77','#116571','#a53353','#ae283e','#263f89']
let serial=0

// Every stroke starts at a move. Lift the nib between contours, even within one illustration.
export function notebook(){
 const id=++serial
 return `<div class="folio" aria-hidden="true">
  <div class="leaf"></div><div class="turnLeaf"></div><div class="coils"></div>
  <svg class="workbook" viewBox="0 0 240 180" fill="none" stroke-linejoin="round" stroke-linecap="round">
   <defs>
    <linearGradient id="lacquer${id}"><stop stop-color="#130e36"/><stop offset=".22" stop-color="#274284"/><stop offset=".38" stop-color="#96bee2"/><stop offset=".52" stop-color="#3a6699"/><stop offset=".9" stop-color="#132747"/><stop offset="1" stop-color="#060c31"/></linearGradient>
    <linearGradient id="brass${id}"><stop stop-color="#804123"/><stop offset=".3" stop-color="#fff1b3"/><stop offset=".62" stop-color="#d69a30"/><stop offset="1" stop-color="#86502b"/></linearGradient>
   </defs>
   <g class="marks" stroke-width="3.1"></g>
   <g class="fountain">
    <path fill="url(#lacquer${id})" d="M-6-19L-9-136Q-9-145 0-145T9-136L6-19Z" stroke="#503930" stroke-width=".7"/>
    <g fill="url(#brass${id})"><path d="M0 0L-6-13L-4-22H4L6-13ZM-7-21V-26H7V-21ZM-8-79V-86H8V-79ZM-9-133V-138H9V-133ZM-6-71V-74H6V-71Z"/><rect x="2" y="-136" width="3.7" height="40" rx="1.6"/></g>
    <path d="M0 0V-11" stroke="#2e2439" stroke-width=".9"/><circle cy="-10" r="1.55" fill="#372147"/>
   </g>
  </svg>
 </div>`
}

export function animateBook(root:HTMLElement,first=0){
 const svg=root.querySelector<SVGSVGElement>('.workbook')!
 const marks=svg.querySelector<SVGGElement>('.marks')!
 const nib=svg.querySelector<SVGGElement>('.fountain')!
 const turn=root.querySelector<HTMLElement>('.turnLeaf')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let index=first,frameId=0,start=0,stroke=0,total=0,last=0,finished=false
 let lines:{p:SVGPathElement,len:number,mirror:boolean,offset:number}[]=[]
 let flip:Animation|undefined
 function page(){
   const study=studies[index]
   marks.innerHTML=art[study].map((path,i)=>path.split(/(?=M)/).map(d=>
     `<path d="${d}" ${study==='butterfly'&&i>5?'transform="translate(240 0) scale(-1 1)"':''}/>`
   ).join('')).join('')
   marks.setAttribute('stroke',colors[index])
   total=stroke=start=0
   finished=false
   lines=[...marks.querySelectorAll('path')].map(p=>{
     const len=p.getTotalLength(),offset=total
     total+=len
     p.style.strokeDasharray=String(len+1)
     p.style.strokeDashoffset=reduced.matches?'0':String(len+1)
     return {p,len,offset,mirror:p.hasAttribute('transform')}
   })
   nib.style.opacity=reduced.matches?'0':'1'
   root.dataset.drawing=study
 }
 function step(ms:number){
   if(!root.isConnected)return
   if(reduced.matches){nib.style.opacity='0';for(const {p} of lines)p.style.strokeDashoffset='0';return}
   frameId=requestAnimationFrame(step)
   if(ms-last<20)return
   const paused=document.hidden||!root.getClientRects().length||(!root.closest('dialog')&&document.querySelector('dialog[open]'))
   if(paused){if(start)start+=ms-last;last=ms;return}
   last=ms
   if(!start)start=ms
   const elapsed=ms-start
   const duration=Math.min(5800,3000+total*1.1)
   const distance=Math.min(1,elapsed/duration)*total
   while(stroke<lines.length && distance>=lines[stroke].offset+lines[stroke].len-.001){
     lines[stroke++].p.style.strokeDashoffset='0'
   }
   if(stroke<lines.length){
     const {p,offset,len,mirror}=lines[stroke]
     const local=distance-offset,point=p.getPointAtLength(local)
     p.style.strokeDashoffset=String(len-local)
     nib.setAttribute('transform',`translate(${mirror?240-point.x:point.x} ${point.y}) rotate(${42+Math.sin(elapsed/320)*5})`)
   }else{
     if(!finished){
       finished=true
       nib.style.opacity='0'
       root.classList.add('complete')
     }
     if(elapsed>duration+1250)next()
   }
 }
 function next(){
   cancelAnimationFrame(frameId)
   flip?.cancel()
   root.classList.remove('complete')
   root.dispatchEvent(new CustomEvent('paperturn',{bubbles:true}))
   index=(index+1)%studies.length
   if(!reduced.matches){
     // The top edge stays on the wire binding as the finished page lifts.
     turn.innerHTML='<svg viewBox="0 0 240 180" fill="none" stroke-linecap="round">'+marks.outerHTML+'</svg>'
     flip=turn.animate([
       {transform:'perspective(550px) rotateX(0)',opacity:1},
       {transform:'perspective(550px) rotateX(66deg)',opacity:1,offset:.5},
       {transform:'perspective(550px) rotateX(145deg)',opacity:0}
     ],{duration:740,easing:'ease-in-out'})
   }
   page()
   frameId=requestAnimationFrame(step)
 }
 page()
 frameId=requestAnimationFrame(step)
 return next
}
