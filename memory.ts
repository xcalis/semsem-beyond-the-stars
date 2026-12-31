import './memory.css'

export const memoryWords=[
 'سمسم… تذكرين هاي الرسمة؟',
 'الحلو بعلاقتنا إنّو ما إلها مسمّى محدّد!!',
 'شويّة رفقة، وشويّة نحب بعض، وشويّة «يهود خيبر» 😂',
 'بس بالأخير… ما إلنا غير بعض. ❤️',
 'وأحلى شي من نكون مختلفين، وبنصّ الزعل تصير سالفة تضحّك وأوّل شخص أريد أحچيها إله هو إنتِ. يعني هسّه آني زعلان منچ، زين أروح أحچي لمَن؟',
 'هالمرّة گلت أبدّل الأدوار. إنتِ تتفرّجين، وآني أرسم لج. بديت بخط أزرق، وكل ما أوصل للَفّة أگول هسّه وين يروح هذا الخط؟ وألگاه يرجع يلتقي بالثاني. ذكّرتني بينا.',
 'فخلّينا مثل هالرسمة يا سمسم. كل خط ياخذ راحته، يلفّ ويدور على كيفه، وبالأخير نطلع سوه شي حلو ما يشبه غيرنا.',
 'ومن هسّه إذا شفتي هالورقة، أريدچ تتذكّرين إن مرّة علي گعد يتبع خطوطها وحدة وحدة، بس حتى يرجّع لج هالذكرى بأوّل ليلة من سنة جديدة. ✦'
]
export function memory(){
 return `<div class="memory">
 <div class="keepsake">
 <canvas width="1024" height="728" role="img" aria-label="رسمة سمسم على الورقة المثلثة، زهور ونجوم ومربعات بحبر أزرق"></canvas>
 <svg class="stylus" viewBox="0 0 1024 728" aria-hidden="true">
 <defs><linearGradient id="barrel"><stop stop-color="#26225c"/><stop offset=".23" stop-color="#655cc7"/><stop offset=".45" stop-color="#292977"/><stop offset="1" stop-color="#0a0b31"/></linearGradient></defs>
 <g id="nib"><path d="M0 0L-11 -39V-221Q0 -233 11 -221V-39Z" fill="url(#barrel)" stroke="#dad3ff" stroke-width="1.4"/>
 <path d="M0 0L-11 -39H11ZM-11 -48H11V-53H-11ZM-12 -199H12V-208H-12" fill="#f4d59c"/>
 <path d="M5 -203V-140" stroke="#f2d089" stroke-width="5" stroke-linecap="round"/>
 <path d="M0 1V-8" stroke="#221961" stroke-width="4" stroke-linecap="round"/></g></svg>
 </div>
 <button class="inkControl" lang="ar" dir="rtl">عرض الرسمة كاملة</button>
 <div class="memoryText" dir="rtl" lang="ar">${memoryWords.map((s,i)=>i===0?'<h3>'+s+'</h3>':'<p>'+s+'</p>').join('')}</div></div>`
}

// Coordinates follow the hand-cut edge and the ink trails in the supplied drawing.
const paper=new Path2D('M28 308L110 281L122 250L145 230L170 220L202 227L201 246L224 228L262 218L304 228L321 248L339 194L345 192L370 213L376 229L385 207L444 187L485 200L496 187L507 157L542 150L580 180L620 166L656 165L690 189L718 165L762 169L753 143L767 134L790 146L797 113L839 77L870 67L911 76L891 111L922 115L964 99L999 105L990 148L879 272L798 371L663 520L493 715L464 721L28 308Z')
const strokes:[number,string][]=[
 [27,'M36 315C93 280 115 326 164 299S233 212 286 252Q305 270 312 328'],
 [31,'M315 329C300 203 239 212 194 278S93 279 32 313'],
 [18,'M107 290C112 235 191 209 190 251S120 312 122 266C124 231 173 231 164 260Q155 281 130 276'],
 [34,'M42 324L94 335M79 364Q129 344 145 352Q190 357 217 316L235 296L288 299'],
 [36,'M112 383L148 393L167 388M166 339L178 316L228 331L260 285L289 311'],
 [22,'M133 410Q198 456 229 386Q246 370 290 382L355 378'],
 [25,'M140 422Q187 455 227 395Q243 377 277 389L332 394'],
 [24,'M336 372Q251 384 211 359Q240 336 301 362L332 373Q242 334 208 358L306 369'],
 [29,'M335 362Q258 363 233 309Q288 306 335 362L254 325L305 362'],
 [27,'M348 352L309 308L324 257L362 302L348 352L327 277L333 329'],
 [28,'M341 286L345 209L376 259L350 319L364 266L354 221'],
 [25,'M355 345L370 263L398 299L383 345L365 291L380 324'],
 [23,'M379 292Q380 237 413 242L418 289L398 319L398 264L385 294'],
 [29,'M382 344L405 301L443 281L430 326L382 344L429 301L411 328'],
 [22,'M338 393L344 434L373 393L383 436L420 397L395 347L450 353L462 380L405 367L381 405L347 421'],
 [25,'M371 253C385 172 463 211 495 225Q570 249 587 192Q626 150 676 196Q703 222 728 195Q765 161 806 208'],
 [23,'M381 242Q396 186 460 215C532 265 567 239 582 211C636 137 679 262 730 199Q758 177 793 209'],
 [18,'M516 232C470 176 534 135 554 176S517 218 525 182L544 205M494 170L543 155L569 182'],
 [20,'M607 197C658 187 668 223 645 209C597 195 590 276 636 258S633 207 621 241'],
 [26,'M418 238L426 219L465 227L423 284M451 320Q492 272 510 257L563 251L577 216L540 263L487 281L444 322'],
 [24,'M353 375Q416 293 480 354T630 433L700 395Q765 343 842 319'],
 [25,'M340 390Q415 309 483 365L618 446L675 417L756 363L842 306'],
 [27,'M483 357Q522 291 583 288Q653 282 674 270Q733 205 786 222L850 228Q888 226 893 181Q927 130 988 128'],
 [22,'M493 360C577 249 622 339 698 264S814 266 861 220Q888 172 926 141L986 115'],
 [29,'M781 217L763 148L808 166L837 218L787 168L804 208M829 215L799 137L832 160L842 207L819 168'],
 [23,'M840 207L835 109L858 138L848 206L845 137M852 209L870 103L889 143L859 213L871 131'],
 [26,'M876 78Q795 90 804 165M886 124L942 112L984 121'],
 [18,'M878 225Q917 166 931 157C975 138 961 206 933 194Q909 180 933 164Q950 161 941 179'],
 [22,'M721 274L750 238C780 223 790 275 762 285C728 295 734 241 754 266M757 279L797 250L821 234'],
 [24,'M869 214L921 214L881 251L820 280L861 271L955 152'],
 [32,'M498 350L560 320L614 336L552 387L497 367L555 346L578 337L521 378'],
 [22,'M539 310Q584 299 615 325T682 329Q747 265 789 299L863 281'],
 [25,'M540 323C619 310 632 374 697 327Q738 288 793 308L849 296'],
 [29,'M601 409L603 367L637 346L601 398L642 367L687 337L617 419L665 388L748 318L818 306L734 349L700 357L776 313'],
 [28,'M317 411L368 404L376 443L413 401L490 378Q426 421 413 456L469 437L504 392L448 435L507 415L543 398L501 448L573 416L541 459L587 426L599 463'],
 [25,'M212 430L228 455L242 492L261 443L308 451L359 429L396 447L272 504M267 515L301 471L309 424'],
 [32,'M831 324Q708 362 605 452L825 342L624 471L772 388L649 488L740 411L663 507'],
 [34,'M268 534Q422 393 654 499L682 485M668 510Q427 427 291 557M309 574Q422 468 661 519'],
 [31,'M645 538C514 521 420 510 331 595M346 610L460 565L619 551M604 573L472 577L370 628'],
 [30,'M389 650L454 595L582 595M562 622L407 668M425 689L535 642L467 717L511 673L451 708'],
 [23,'M313 524L378 604L481 702M526 670L407 588L365 486M422 458L477 581L568 607M487 445L482 571L597 579M559 453L488 571L627 542'],
 [38,'M62 318L134 347L209 379L256 271M170 416L247 436L283 462L357 420M494 335L584 293L647 309L718 261L780 284L889 231L975 140']
]
const guide=strokes.map(([width,d])=>{
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d',d)
 return {width,path,length:path.getTotalLength()}
})
const ink=new Image()
ink.src='./ink.svg'
export function animateMemory(root:HTMLElement){
 const c=root.querySelector('canvas')!,ctx=c.getContext('2d')!
 const nib=root.querySelector<SVGGElement>('#nib')!
 const control=root.querySelector<HTMLButtonElement>('.inkControl')!
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const duration=guide.reduce((v,s)=>v+s.length,0)
 const layer=document.createElement('canvas')
 layer.width=c.width;layer.height=c.height
 const brush=layer.getContext('2d')!
 brush.lineCap=brush.lineJoin='round'
 const raster=document.createElement('canvas')
 raster.width=c.width;raster.height=c.height
 const prepare=()=>raster.getContext('2d')!.drawImage(ink,0,0)
 ctx.clip(paper)
 function base(){
   const fill=ctx.createLinearGradient(120,90,620,680)
   fill.addColorStop(0,'#fffef3');fill.addColorStop(.5,'#f7f3f5');fill.addColorStop(1,'#dddff9')
   ctx.fillStyle=fill;ctx.fillRect(0,0,c.width,c.height)
 }
 let frame=0,elapsed=0,last=0,i=0,position=0,finished=false
 function finish(){
   cancelAnimationFrame(frame);finished=true
   const top=root.getBoundingClientRect().top
   base();ctx.drawImage(raster,0,0)
   root.classList.add('written');nib.style.opacity='0'
   control.textContent='↻  شوفيها مرّة ثانية'
   if(!still&&root.isConnected){
     const delta=top-root.getBoundingClientRect().top
     root.animate([{transform:'translateY('+delta+'px)'},{transform:'none'}],{duration:900,easing:'cubic-bezier(.22,.66,.28,1)'})
   }
 }
 function step(now:number){
   if(!root.isConnected)return
   frame=requestAnimationFrame(step)
   if(document.hidden||document.querySelector('dialog[open]')){last=now;return}
   if(last&&now-last<30)return
   elapsed+=last?Math.min(80,now-last):0;last=now
   const t=(elapsed-400)/18400
   if(t<0)return
   if(t>=1){finish();return}
   let remaining=duration*(t-.006*Math.sin(10*Math.PI*t))
   for(let k=0;k<i;k++)remaining-=guide[k].length
   while(i<guide.length&&remaining>=position){
     const {width,length,path}=guide[i],end=Math.min(length,remaining)
     const from=path.getPointAtLength(position)
     brush.beginPath();brush.moveTo(from.x,from.y)
     for(let j=position+3;j<end;j+=3){
       const p=path.getPointAtLength(j)
       if(Math.hypot(p.x-from.x,p.y-from.y)>85)brush.moveTo(p.x,p.y)
       else brush.lineTo(p.x,p.y)
     }
     const p=path.getPointAtLength(end)
     brush.lineTo(p.x,p.y);brush.lineWidth=width*1.56;brush.stroke()
     nib.style.opacity='1'
     nib.setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+(32+Math.sin(t*40)*6)+')')
     if(end<length){position=end;break}
     i++;position=0;remaining-=length
   }
   brush.globalCompositeOperation='source-in'
   brush.drawImage(raster,0,0)
   brush.globalCompositeOperation='source-over'
   base();ctx.drawImage(layer,0,0)
 }
 function start(){
   finished=false;elapsed=last=i=position=0
   root.classList.remove('written');base();brush.clearRect(0,0,c.width,c.height)
   control.textContent='عرض الرسمة كاملة'
   frame=requestAnimationFrame(step)
 }
 control.onclick=()=>{if(finished)start();else finish()}
 base()
 if(ink.complete&&ink.naturalWidth){prepare();if(still)finish();else start()}
 else{
   control.disabled=true
   ink.onload=()=>{prepare();control.disabled=false;control.onclick=()=>{if(finished)start();else finish()};if(still)finish();else start()}
   ink.onerror=()=>{root.classList.add('written');control.disabled=false;control.textContent='إعادة تحميل الرسمة';control.onclick=()=>{ink.src='./ink.svg?retry='+Date.now()}}
   if(ink.complete)ink.src='./ink.svg?retry='+Date.now()
 }
}
