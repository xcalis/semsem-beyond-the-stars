import type {SoundEffect} from './music'
import './kitten.css'

const ball=`<svg viewBox="0 0 60 60" aria-hidden="true">
 <circle cx="30" cy="30" r="28" fill="#b94356"/>
 <g stroke="#ff9792" stroke-width="2.6" stroke-linecap="round" fill="none">
 <path d="M3 29Q16 7 36 4M5 37Q28 11 46 10M7 44Q23 22 51 15M14 49Q28 31 54 21M20 54Q39 33 57 30"/>
 <path d="M45 53Q47 21 18 6M51 46Q48 20 27 4M36 55Q42 37 10 13M27 56Q31 33 6 21" stroke="#d75863" stroke-width="4.5"/>
 <path d="M44 53Q46 21 17 6M50 46Q47 20 26 4M35 55Q41 37 9 13M26 56Q30 33 5 21" stroke="#ffc1ac" stroke-width="1.7"/>
 </g></svg>`
export const floorToy=`<button class="floorToy" data-do="kitten" aria-label="لعبي ويا البزونة">${ball}</button>`
export function kitten(locked:boolean){
 return `<h3 lang="ar" dir="rtl">البزونة وسالفة الخيط</h3>
 <div class="playMat">
 <svg class="kitten" viewBox="0 0 360 286" aria-hidden="true">
 <defs>
   <radialGradient id="ginger" cx=".35" cy=".28" r=".8">
     <stop stop-color="#ffe4b3"/><stop offset=".45" stop-color="#f8b464"/><stop offset=".8" stop-color="#d7792b"/><stop offset="1" stop-color="#a85028"/>
   </radialGradient>
   <radialGradient id="bib" cx=".4" cy=".36" r=".7"><stop stop-color="#fffef4"/><stop offset=".65" stop-color="#fff2da"/><stop offset="1" stop-color="#dbb58e"/></radialGradient>
   <radialGradient id="iris" cx=".5" cy=".9"><stop stop-color="#ffc455"/><stop offset="1" stop-color="#604328"/></radialGradient>
 </defs>
 <ellipse cx="179" cy="237" rx="157" ry="34" fill="#bd7964" opacity=".17"/>
 <ellipse cx="183" cy="230" rx="103" ry="16" fill="#944a25" opacity=".26"/>
 <g class="bodyKit">
 <g class="catTail" stroke-linecap="round" fill="none">
  <path d="M211 208Q305 255 295 174T310 121" stroke="#b66125" stroke-width="25"/>
  <path d="M211 205Q305 252 295 171T310 118" stroke="#ed9b46" stroke-width="19"/>
  <path d="M211 205Q305 252 295 171T310 118" stroke="#c87131" stroke-width="21" stroke-dasharray="3 21"/>
  <path d="M304 112L310 118" stroke="#fff3de" stroke-width="22"/>
 </g>
 <path d="M98 210Q81 185 108 149Q130 105 182 105Q225 111 240 139Q281 193 247 216Q216 234 178 220Q144 235 98 210" fill="url(#ginger)"/>
 <ellipse cx="178" cy="177" rx="49" ry="51" fill="url(#bib)"/>
 <g class="paws">${[135,219].map((x,i)=>`<g transform="translate(${x} 167)"><g class="grab grab${i}"><path d="M-18 -8Q-24 13 -19 50Q-15 64 17 57L17 4" fill="url(#ginger)"/><ellipse cy="52" rx="23" ry="17" fill="url(#bib)"/><path d="M-8 65Q-10 60 -7 57M5 66Q4 60 7 58" fill="none" stroke="#b88157" stroke-width="1.3"/></g></g>`).join('')}</g>
 <g class="catHead">
  <path d="M104 98C97 57 97 13 108 11Q139 14 155 48L213 47Q251 1 258 16Q272 35 254 105Z" fill="url(#ginger)"/>
  <path d="M112 68L109 26Q125 29 148 59M217 55L252 26Q260 35 245 77" fill="#ea9081"/>
  <path d="M109 42L114 68L124 54L127 70L139 58M255 38L242 65L240 53L228 66L229 55" fill="#ffe4ba"/>
  <path d="M99 103Q104 38 179 37T260 103L267 111L257 110L263 119L252 117C252 174 108 180 103 120L94 122L101 113L91 112Z" fill="url(#ginger)"/>
  <g fill="#bc612b" opacity=".72">
   <path d="M167 39Q170 65 180 76Q188 65 193 39L186 39L180 56L175 38Z M146 43Q146 60 161 68L155 40M203 40L199 67Q211 56 213 43"/>
   <path d="M103 91L128 100L100 99M101 104L128 112L101 113M255 88L231 99L257 96M259 102L230 112L259 112"/>
  </g>
  <path d="M180 71Q168 109 124 119Q106 144 153 159Q186 171 226 151Q257 123 228 118Q190 107 180 71" fill="url(#bib)"/>
  ${[145,214].map(x=>`<g class="catEye"><ellipse cx="${x}" cy="98" rx="17" ry="18" fill="#583b25"/><ellipse cx="${x}" cy="100" rx="15" ry="16" fill="url(#iris)"/><g class="look"><ellipse cx="${x}" cy="99" rx="10.6" ry="14.3" fill="#251f23"/><circle cx="${x-4}" cy="91" r="4.2" fill="white"/><circle cx="${x+5}" cy="104" r="2" fill="#fff8df"/></g></g>`).join('')}
  <ellipse cx="163" cy="130" rx="19" ry="14" fill="#fff9ec"/><ellipse cx="196" cy="130" rx="19" ry="14" fill="#fff9ec"/>
  <path d="M170 120Q179 116 190 120Q187 127 180 129Q173 127 170 120" fill="#c87370"/>
  <path d="M180 128V134Q171 142 165 134M180 134Q190 142 195 134" fill="none" stroke="#693e35" stroke-width="1.7"/>
  <path d="M158 127Q134 119 79 121M156 131Q121 128 85 135M156 135Q118 138 97 148M201 127Q237 116 281 123M203 131Q243 128 279 137M203 135Q238 138 262 150" stroke="#fff9db" stroke-width="1.4" fill="none"/>
 </g></g>
 <path id="thread" d="M55 254Q154 243 180 234" stroke="#bc4e5e" stroke-linecap="round" fill="none" stroke-width="2"/>
 </svg>
 <button id="yarn" aria-label="كرة الخيط">${ball}</button></div>
 <div id="gameHint" lang="ar" dir="rtl" role="status">${locked?'جرّي الخيط يمها، شوفي شتسوي!':'لمسي الكرة أو جرّيها للبزونة ٣ مرّات حتى تلگين سرّها'}</div>`
}

export function playWithCat(cue:(n:SoundEffect)=>void,won:()=>void,locked:boolean){
 const mat=document.querySelector<HTMLElement>('.playMat')!
 const yarn=mat.querySelector<HTMLButtonElement>('#yarn')!
 const hint=document.querySelector<HTMLElement>('#gameHint')!
 const thread=mat.querySelector('#thread')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let x=64,y=235,score=0,drag:number|undefined,moved=false,last=0
 let vx=0,vy=0,spin=0,raf=0
 function paint(){
   const dx=(x-180)/150
   mat.style.setProperty('--look',String(dx))
   mat.style.setProperty('--follow',String(Math.max(-1,Math.min(1,(y-108)/140))))
   yarn.style.left=x/3.6+'%';yarn.style.top=y/2.86+'%'
   yarn.style.rotate=spin+'deg'
   thread.setAttribute('d','M42 256C88 219 137 283 155 249S'+x+' 270 '+x+' '+y)
 }
 function leap(){
   const side=x<180?0:1
   if(!reduced.matches){
     mat.querySelector('.grab'+side)!.animate([{transform:'none'},{transform:'rotate('+(side?-36:36)+'deg) translateY(14px)'},{transform:'none'}],{duration:470})
     mat.querySelector('.paws')!.animate([{transform:'none'},{transform:'translateY(-11px)'},{transform:'none'}],{duration:450})
   }
 }
 function frame(t:number){
   if(!mat.isConnected||!mat.closest('dialog[open]'))return
   const dt=Math.min(.04,(t-last)/1000)
   last=t
   x+=vx*dt;y+=vy*dt;spin+=vx*dt*1.94;vy+=1020*dt
   if(x<33||x>327){vx*=-.67;x=Math.max(33,Math.min(327,x))}
   if(y>=242){y=242;vy=-Math.abs(vy)*.42;vx*=.86}
   paint()
   if(Math.abs(vx)>6||Math.abs(vy)>28||y<241)raf=requestAnimationFrame(frame)
 }
 function hit(){
   if(score===3&&!locked)return
   score++;leap()
   cue('cat')
   cancelAnimationFrame(raf)
   if(!reduced.matches){
     vx=x<180?334:-334;vy=-202;last=performance.now();raf=requestAnimationFrame(frame)
   }else{x=x<180?277:75;y=235;paint()}
   if(locked){hint.textContent=score%2?'مسكتها! يلا مرّة ثانية':'ردّيها يمها، تحبّ الخيط';return}
   if(score===3){
     hint.textContent='لكيناها! هاي الورقة چانت تحت إيدها…'
     setTimeout(()=>{if(mat.isConnected&&mat.closest('dialog[open]'))won()},850)
   }else hint.textContent=score===1?'بعد مرّتين…':'وحدة بعد!'
 }
 yarn.onpointerdown=e=>{
   if(drag!=null)return
   drag=e.pointerId;moved=false;cancelAnimationFrame(raf);yarn.setPointerCapture(e.pointerId)
 }
 yarn.onpointermove=e=>{
   if(drag!==e.pointerId)return
   const r=mat.getBoundingClientRect(),next=(e.clientX-r.left)*360/r.width
   if(!moved&&Math.abs(next-x)<4&&Math.abs((e.clientY-r.top)*286/r.height-y)<4)return
   moved=true;spin+=(next-x)*1.6;x=Math.max(32,Math.min(328,next))
   y=Math.max(45,Math.min(245,(e.clientY-r.top)*286/r.height));paint()
 }
 yarn.onlostpointercapture=e=>{if(e.pointerId===drag){drag=undefined;if(moved)hit()}}
 yarn.onclick=e=>{if(!moved||!e.detail)hit()}
 mat.querySelector<SVGSVGElement>('.kitten')!.onclick=()=>{cue('cat');leap()}
 paint()
}
