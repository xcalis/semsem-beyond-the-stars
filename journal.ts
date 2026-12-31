import './journal.css'
import type {SoundEffect} from './music'
type Cue=(name:SoundEffect,delay?:number)=>void
const reduced=matchMedia('(prefers-reduced-motion: reduce)')

export function turnPaper(host:HTMLElement,cue:Cue,back=false){
 cue('page')
 if(reduced.matches)return
 const book=host.querySelector('section')
 if(!book)return
 const r=book.getBoundingClientRect()
 const inside=host instanceof HTMLDialogElement
 const leaf=document.createElement('div')
 leaf.className='curlPage'
 leaf.inert=true
 leaf.setAttribute('aria-hidden','true')
 const side=back?-1:1
 const old=book.querySelector('article, .lastPage, .memoryText, p')
 const copy=document.createElement('div')
 if(old){
   copy.textContent=old.textContent
   copy.dir='auto'
 }
 leaf.append(copy)
 const parent=inside?host:document.body
 parent.querySelectorAll(':scope > .curlPage').forEach(other=>other.remove())
 Object.assign(leaf.style,{
    position:inside?'absolute':'fixed',
    left:inside?'0':r.left+'px',top:inside?'0':r.top+'px',
    width:inside?'100%':r.width+'px',height:inside?'100%':r.height+'px',
    transformOrigin:back?'left center':'right center'
 })
 parent.append(leaf)
 const anim=leaf.animate([
   {transform:'perspective(1250px) rotateY(0deg)',opacity:.98},
   {transform:'perspective(1250px) rotateY('+side*45+'deg) skewY('+side*3+'deg)',opacity:.96,offset:.45},
   {transform:'perspective(1250px) rotateY('+side*89+'deg)',opacity:.9,offset:.78},
   {transform:'perspective(1250px) rotateY('+side*106+'deg)',opacity:0}
 ],{duration:580,easing:'cubic-bezier(.35,0,.28,1)',fill:'forwards'})
 anim.onfinish=()=>leaf.remove()
}
const fountain=`<svg viewBox="0 0 66 83" width="59" height="75" fill="none">
 <path d="M2 81L7 62L44 9Q56 -8 64 8L22 68Z" fill="#142e5b" stroke="#6a4523" stroke-width="1.2"/>
 <path d="M12 62L53 5" stroke="#7396bc" stroke-width="4"/>
 <path d="M7 61L22 68 2 81Z M11 54L26 62 29 58 14 50Z M31 27L46 36 48 33 34 24Z" fill="#e7af50"/>
 <path d="M3 80L11 69" stroke="#523424" stroke-width="1.5"/>
 <path d="M59 10L46 28" stroke="#ffdc85" stroke-width="3" stroke-linecap="round"/>
</svg>`

// Measure rendered line boxes. The browser keeps the Arabic ligatures, bidi runs and wrapping intact.
export function writePaper(container:HTMLElement,cue:Cue,selector:string,delay=200){
 if(reduced.matches)return
 const nodes=[...container.querySelectorAll<HTMLElement>(selector)].filter(n=>n.offsetHeight&&n.textContent)
 if(!nodes.length)return
 const pen=document.createElement('span')
 pen.className='writer';pen.setAttribute('aria-hidden','true')
 pen.innerHTML=fountain
 let cancelled=false,frame=0
 const initialWidth=container.clientWidth
 const pages=nodes.map(node=>{
   const rtl=node.dir==='rtl'||node.lang==='ar'||getComputedStyle(node).direction==='rtl'
   const r=node.getBoundingClientRect()
   const range=document.createRange()
   range.selectNodeContents(node)
   const rects=[...range.getClientRects()].filter(b=>b.width>1).sort((a,b)=>a.top-b.top)
   const lines:{top:number,bottom:number,left:number,right:number}[]=[]
   for(const rect of rects){
     const prev=lines.at(-1)
     if(prev&&Math.abs(prev.top-(rect.top-r.top))<8){
       prev.left=Math.min(prev.left,rect.left-r.left);prev.right=Math.max(prev.right,rect.right-r.left)
     }else lines.push({top:rect.top-r.top,bottom:rect.bottom-r.top,left:rect.left-r.left,right:rect.right-r.left})
   }
   return {node,lines,rtl}
 }).filter(p=>p.lines.length)
 if(!pages.length)return
 const total=pages.reduce((n,p)=>n+p.lines.length,0)
 const duration=Math.max(180,Math.min(510,4300/total))
 const begin=performance.now()+delay
 let j=0,offset=0
 pages.forEach(({node})=>{node.style.clipPath='inset(0 100% 0 0)';node.style.position='relative'})
 container.append(pen)
 function finish(){
   if(cancelled)return
   cancelled=true;cancelAnimationFrame(frame)
   for(const {node} of pages)node.style.removeProperty('clip-path')
   pen.remove()
   container.removeEventListener('pointerdown',finish)
   container.removeEventListener('finish-writing',finish)
 }
 container.addEventListener('pointerdown',finish,{once:true,passive:true})
 container.addEventListener('finish-writing',finish,{once:true})
 cue('pen',delay/1000)
 function step(ms:number){
   if(cancelled)return
   if(!container.isConnected||!pen.isConnected||container.clientWidth!==initialWidth||!container.offsetWidth){finish();return}
   if(ms>=begin){
     const t=(ms-begin)/duration
     while(j<pages.length&&t>=offset+pages[j].lines.length){
       pages[j].node.style.removeProperty('clip-path')
       offset+=pages[j++].lines.length
     }
     if(j===pages.length){finish();return}
     const {node,rtl,lines}=pages[j]
     const i=Math.floor(t-offset),line=lines[i],u=Math.min(1,(t-offset-i)*1.07)
     const x=line.left+(line.right-line.left)*(rtl?1-u:u)
     const y=i?(line.top+lines[i-1].bottom)*.5:0
     const bottom=i+1===lines.length?node.offsetHeight:(line.bottom+lines[i+1].top)*.5
     const side=rtl?'100%':'0',other=rtl?'0':'100%'
     node.style.clipPath='polygon(0 0,100% 0,100% '+y+'px,'+side+' '+y+'px,'+side+' '+bottom+'px,'+x+'px '+bottom+'px,'+x+'px '+y+'px,'+other+' '+y+'px,0 '+y+'px)'
     const bounds=node.getBoundingClientRect(),box=container.getBoundingClientRect()
     const px=bounds.left-box.left+x,py=bounds.top-box.top+line.bottom-6+2*Math.sin(ms*.068)
     pen.style.transform='translate('+(px-2)+'px,'+(py-73)+'px) rotate('+(-9+Math.sin(ms*.034)*5)+'deg)'
     pen.style.opacity=u===1?'.3':'1'
   }
   frame=requestAnimationFrame(step)
 }
 frame=requestAnimationFrame(step)
}
