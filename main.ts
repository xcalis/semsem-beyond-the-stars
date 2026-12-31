import {memory,animateMemory} from './memory'
import {pages,ending} from './story'
import {clues,whispers,january,reasons} from './notes'
import type {Sketch} from './illustrations'
import {sketch,draw} from './illustrations'
import {studio} from './studio'
import {letter} from './letter'
import '@fontsource/cinzel/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/amiri/arabic-400.css'
import './style.css'
import './art.css'
import './experience.css'
import {music} from './music'
import {universe} from './universe'
import {roomMarkup} from './room'
import './room.css'

const $=(q:string)=>document.querySelector<HTMLElement>(q)!
const main=$('main'), modal=$('dialog') as HTMLDialogElement
const fly=universe()
const soundtrack=music()
const ambience=new Audio('./birds.mp3'); ambience.loop=true; ambience.volume=.24
let rainMode=false
const moon=`<svg class="moon" aria-hidden="true" viewBox="-90 -67 180 134">
<defs><linearGradient id="gold" x2=".6" y2="1"><stop stop-color="#fff8dd"/><stop offset=".55" stop-color="#efbd70"/><stop offset="1" stop-color="#ffeab9"/></linearGradient></defs>
<g fill="none" stroke="url(#gold)" stroke-width=".7">
<circle r="47" stroke-dasharray="1 4"/><ellipse rx="77" ry="20" transform="rotate(-21)"/>
<circle r="39" opacity=".42"/></g>
<g fill="url(#gold)"><path d="M4-32a33 33 0 1 0 25 49A29 29 0 0 1 4-32"/>
<path d="M14-26Q15-10 27-9Q15-8 14 7Q13-8 1-9Q13-10 14-26M-52-29l1 6 5 1-5 1-1 6-1-6-5-1 5-1M55 9l1 6 5 1-5 1-1 6-1-6-5-1 5-1"/>
<circle cx="62" cy="-31" r="2.8"/><circle cy="-47" r="2"/><circle cx="-39" cy="31" r="2"/></g></svg>`
const title='<h1>SEMSEM</h1><div class="subtitle">غرفة سمسم</div>'
const ar=(s:string)=>'<p lang="ar" dir="rtl">'+s+'</p>'
const button=(label:string,action='next')=>`<button class="cta" data-do="${action}">${label} <span>⟶</span></button>`
const quote=(s:string)=>'<blockquote>“'+s+'”</blockquote>'
const sign='<small>Developed By Ali Safaa Hussein</small>'
const names=['The Void','The Portal','Her Name','The Secret Envelope','The Letter','The Constellation','The Hidden Room','Just Your Existence','The New Year','The Final Message','A Little Memory','The Secret Ending']
const points=[[50,85],[18,56],[10,27],[30,12],[50,29],[70,12],[90,27],[82,56]]
function chart(){
 const path=points.slice(0,count).map(([x,y])=>x+','+y).join(' ')+(count===8?' 50,85':'')
 return `<div class="chart"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${path}" stroke="#ffdc9b" stroke-width=".55" fill="none"/></svg>`+
 points.map(([x,y],i)=>`<button style="left:${x}%;top:${y}%" aria-label="Star ${i+1}" class="point ${i<count?'lit':''}" ${i===count?'data-do="star"':'disabled'}>✦</button>`).join('')+'</div>'
}
const target=Date.parse('2027-01-01T00:00:00+03:00')
let base=NaN,busy=false,unlocked=false,scene=-1,page=0,count=0
function loadSet(key:string,max:number){
 const result=new Set<number>()
 try{for(const n of JSON.parse(localStorage.getItem(key)||'[]'))if(Number.isInteger(n)&&n>=0&&n<max)result.add(n)}catch{}
 return result
}
function keep(key:string,set:Set<number>,n:number){
 set.add(n)
 try{localStorage.setItem(key,JSON.stringify([...set]))}catch{}
}
const found=loadSet('semsem2027',20),seen=loadSet('semsem-stars',30),read=loadSet('semsem-jan',31)
const little=(text:string,action:string)=>`<button class="little" lang="ar" dir="rtl" data-do="${action}">${text}</button>`
const titleAr=(text:string)=>`<h3 lang="ar" dir="rtl">${text}</h3>`
const badge=(n:number)=>found.has(n)?'✦':'✧'
const hint=(n:number)=>little(badge(n)+' '+clues[n],'item'+n)
function counter(){
 $('#map').dataset.total=String(found.size)
 $('#map').setAttribute('aria-label','Discoveries '+found.size+' / 20')
}
function remember(n:number){
 if(n<0||n>=20)return
 keep('semsem2027',found,n);counter()
 if(scene===10&&found.size===20){
   const end=main.querySelector<HTMLButtonElement>('.cta')
   if(end){end.dataset.do='next';end.innerHTML='Secret ending ⟶'}
 }
}
function chapter(){
 const [name,...paragraphs]=pages[page]
 const extra=[11,4,16,3,7,10,6,15,13,19,12,14,17,11,3,7,6,10,9,4][page]
 return '<article><small>'+(page+1)+' / '+pages.length+'</small>'+titleAr(name)+paragraphs.map(p=>/^[A-Z]/.test(p)?quote(p):ar(p)).join('')+hint(extra)+'</article>'+
 (page<pages.length-1?button('Turn the page','turn'):button('Follow the stars'))+
 '<nav class="paperNav" aria-label="Letter pages">'+pages.map(([t],j)=>`<button aria-label="${j+1} · ${t}" aria-current="${j===page}" data-do="page${j}">${j+1}</button>`).join('')+'</nav>'
}
const links=(...ids:number[])=>'<div class="links">'+ids.map(hint).join('')+'</div>'
function picture(name:Sketch,n:number){
 return `<button class="picture" data-do="item${n}" aria-label="${clues[n]}">${sketch(name)}</button>`
}
function content(){
 switch(scene){
 case 0:return roomMarkup()
 case 1:return '<button class="portal" data-do="next" aria-label="Enter portal">✧</button>'+ar('لمسي النجمة وادخلي لعالمچ')+links(6,7)
 case 2:return picture('butterfly',3)+'<div class="name" lang="ar">سمسم<button class="hiddenStar" data-do="item0" aria-label="Golden star">✦</button></div>'+quote(letter[0])+button('A letter for you')+links(16,17)
 case 3:return picture('quill',15)+'<button class="envelope" aria-label="Open letter" data-do="open"><span>✧</span></button>'+ar('إلچ وحدچ… افتحي الختم')+links(4)
 case 4:return chapter()
 case 5:return chart()+(count===8?ar('هذا الگلب مفتاح الغرفة… رمزه ٢٠٢٧')+button('Hidden room'):ar('لمسي كل نجمة تلمع حتى يكتمل الرسم'))
 case 6:return found.has(1)?'<button class="key" data-do="item2" aria-label="Moon pendant">'+sketch('moon')+'</button>'+ar('ورا الهلال مخبّي لج كلمة')+hint(18)+button('Keep going'):`<form><div class="lock">◇</div>${ar('اكتبي رقم السنة الجديدة')}
 <input aria-label="New year code" autocomplete="off" inputmode="numeric" maxlength="4" required><div role="status" lang="ar"></div>${button('Unlock','code')}</form>`
 case 7:return sketch('birds')+ar(letter[6])+quote(letter[7])+button('Make a wish')+links(9,10)
 case 8:return picture('flower',5)+'<h2>2027</h2>'+ar('أتمنّى هالسنة كل شي ببالچ يصير، حتى اللي ما حچيتيه لأحد.')+button('One last note')+little('✉ افتحي رسائل يناير','calendar')
 case 9:return picture('rose',14)+quote(letter[8])+button('One more thing')
 case 10:return memory()+sign+button(found.size===20?'Secret ending':'Find the secrets',found.size===20?'next':'map')+links(8,19)+little('إعادة الرحلة','replay')
 case 11:return '<div class="lastPage">'+sketch('heart')+ending.map((s,i)=>i===8?quote(s):ar(s)).join('')+sign+'</div>'+little('✧ افتحي دفتر الرسم، دورچ هسّه','studio')+little('✉ رسائل يناير','calendar')+button('Replay','replay')
 default:return ''
 }
}
function show(i:number){
 if(!unlocked||i<0||i>11||i===11&&found.size<20||i===6&&count<8&&!found.has(1))return
 if(i===4&&scene!==4)page=scene===5?pages.length-1:0
 scene=i;fly(i);soundtrack.finale(i===11)
 document.body.dataset.scene=String(i)
 $('#back').hidden=!i
 $('#date').hidden=!!i
 $('#date').innerHTML='<b>✧</b> 2027'
 $('#map').hidden=$('#calendar').hidden=$('#draw').hidden=false
 const motionButton=$('#motion') as HTMLButtonElement
 motionButton.hidden=i!==0
 motionButton.onclick=()=>{if(scene===0)void enableRoomTilt()}
 counter()
 main.innerHTML='<section>'+(i?'<div class="label">'+names[i]+'</div>':'')+content()+'</section>'
 if(i===0){main.addEventListener('pointermove',roomParallax,{passive:true});initRoomDrag();startAmbience()}
 $('footer').innerHTML=names.map((name,j)=>`<i class="${i===j?'active':''}"></i>`).join('')+'<span class="sr">'+names[i]+'</span>'
 draw(main)
 if(i===10)animateMemory($('.memory'))
 if(i===11&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   main.querySelectorAll<HTMLElement>('.lastPage p,.lastPage blockquote,.lastPage small').forEach((line,j)=>{
     const rtl=line.lang==='ar',delay=1300+j*1450
     line.animate([{clipPath:rtl?'inset(0 0 0 100%)':'inset(0 100% 0 0)',opacity:.1},{clipPath:'inset(0 0 0 0)',opacity:1}],{duration:1350,delay,fill:'both'})
     const nib=document.createElement('span')
     nib.className='nib';nib.setAttribute('aria-hidden','true')
     nib.innerHTML='<svg width="32" height="32" viewBox="0 0 48 48"><path fill="#c49164" stroke="#ffefbb" stroke-width="2" d="M2 45L5 33L35 3Q45 0 45 12L13 42ZM6 33L13 41M29 11L36 19"/></svg>'
     line.append(nib)
     nib.animate([{left:rtl?'96%':'0%',opacity:1},{left:rtl?'0%':'94%',opacity:1}],{delay,duration:1350})
   })
 }
 if(i===4){
   const nav=$('.paperNav')
   nav.scrollLeft=(page+.5)*48-nav.clientWidth/2
 }
 main.scrollTop=0;main.focus({preventScroll:true})
}
let roomDragX=0,roomDragY=0
function roomParallax(e:PointerEvent){if(scene!==0)return;const x=(e.clientX/innerWidth-.5)*10+roomDragX,y=(e.clientY/innerHeight-.5)*7+roomDragY;document.documentElement.style.setProperty('--room-x',x.toFixed(1)+'px');document.documentElement.style.setProperty('--room-y',y.toFixed(1)+'px')}
function initRoomDrag(){const stage=document.querySelector<HTMLElement>('.roomStage');if(!stage)return;let sx=0,sy=0;stage.onpointerdown=e=>{if((e.target as Element).closest('button'))return;sx=e.clientX;sy=e.clientY;stage.setPointerCapture(e.pointerId)};stage.onpointermove=e=>{if(!stage.hasPointerCapture(e.pointerId))return;roomDragX=Math.max(-16,Math.min(16,(e.clientX-sx)/3));roomDragY=Math.max(-11,Math.min(11,(e.clientY-sy)/3));roomParallax(e)};stage.onpointerup=e=>{if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);roomDragX=roomDragY=0}}
function startAmbience(){if(ambience.paused)void ambience.play().catch(()=>{})}
let roomTilt=false
function applyRoomTilt(beta:number,gamma:number){if(scene!==0)return;const x=Math.max(-1,Math.min(1,gamma/28)),y=Math.max(-1,Math.min(1,(beta-45)/28));document.documentElement.style.setProperty('--room-x',(x*16).toFixed(1)+'px');document.documentElement.style.setProperty('--room-y',(y*11).toFixed(1)+'px');document.documentElement.style.setProperty('--room-scale',(1.02+Math.abs(x+y)*.012).toFixed(3))}
async function enableRoomTilt(){
 const api=window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {requestPermission?:()=>Promise<string>}
 try{if(!api)throw Error('missing');if(api?.requestPermission){const result=await api.requestPermission();if(result!=='granted')throw Error('denied')}window.addEventListener('deviceorientation',roomOrientation,{passive:true});window.addEventListener('deviceorientationabsolute',roomOrientation as EventListener,{passive:true});roomTilt=true;document.body.classList.add('roomTiltOn');const b=document.querySelector<HTMLButtonElement>('[data-do="tilt"]');if(b)b.textContent='✓ حركة الغرفة مفعّلة'}catch{document.body.classList.add('roomTiltOn');const b=document.querySelector<HTMLButtonElement>('[data-do="tilt"]');if(b)b.textContent='اسحبي الغرفة بإصبعچ'}
}
function roomOrientation(e:DeviceOrientationEvent){if(e.beta!=null&&e.gamma!=null)applyRoomTilt(e.beta,e.gamma)}
function toggleRain(){rainMode=!rainMode;ambience.src=rainMode?'./rain.mp3':'./birds.mp3';ambience.currentTime=0;startAmbience();document.body.classList.toggle('rainy',rainMode);const b=document.querySelector<HTMLButtonElement>('[data-do="rain"]');if(b)b.setAttribute('aria-label',rainMode?'إيقاف المطر':'المطر')}
function roomPop(title:string,text:string,img=''){pop((img?'<img class="roomDetail" src="'+img+'">':'')+titleAr(title)+ar(text)+little('رجوع للغرفة','room'),'room')}
function pop(s:string,kind=''){
 modal.dataset.kind=kind
 $('dialog section').innerHTML=s
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 draw(modal)
}
const returnMap=()=>little('خريطة الأسرار · '+found.size+' من 20','map')+(found.size===20?button(scene===10?'Secret ending':'One more thing',scene===10?'goto11':'goto10'):'')
function discoveries(){
 pop('<div class="label">Discoveries · '+found.size+' / 20</div>'+titleAr('أسرار سمسم')+
 (found.size===20?button(scene===10?'Secret ending':'One more thing',scene===10?'goto11':'goto10'):ar('اختاري أي سرّ. كل ما تكتشفين واحد، تضيء نجمته.'))+
 '<div class="tiles">'+clues.map((s,n)=>`<button lang="ar" dir="rtl" class="${found.has(n)?'done':''}" data-do="item${n}">${badge(n)} ${s}</button>`).join('')+'</div>'+little('✉ رسائل يناير','calendar'),'map')
}
const items:Sketch[]=['quill','heart','moon','butterfly','book','flower','comet','planet','hand','heart','heart','cat','tree','artist','bouquet','hand','signature','signature','moon','dawn']
function reveal(n:number){
 remember(n)
 const extra=n===18?little('ارجعي للنجوم','stars'):n===8?little('كمّلي رسمتچ','studio'):''
 pop(sketch(items[n],'study'+n)+titleAr(clues[n])+ar(whispers[n])+extra+returnMap(),'note')
 if(n===17)constellation()
 if(n===7)$('dialog section').insertAdjacentHTML('afterbegin','<div class="satellites" aria-hidden="true">✦　 ·　 ✧　　 ✦</div>')
}
function constellation(){
 const svg=$('dialog .study17') as unknown as SVGSVGElement
 const path=svg.querySelector('path')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 for(let j=0;j<58;j++){
   const p=path.getPointAtLength(path.getTotalLength()*j/58)
   const star=document.createElementNS('http://www.w3.org/2000/svg','circle')
   star.setAttribute('cx',String(p.x));star.setAttribute('cy',String(p.y));star.setAttribute('r',j%4?'.85':'1.8')
   star.setAttribute('fill','#fff9dc');svg.append(star)
   if(!reduced)star.animate([{transform:'translate('+Math.sin(j*7)*140+'px,'+Math.cos(j*3)*100+'px)',opacity:0},{transform:'none',opacity:1}],{duration:1800,delay:j*20,fill:'backwards'})
 }
}
function room(index=-1){
 const grid='<div class="skyGrid">'+reasons.map((_,n)=>`<button class="${seen.has(n)?'done':''}" data-do="reason${n}" aria-label="Star ${n+1}" aria-pressed="${seen.has(n)}">✦<small>${n+1}</small></button>`).join('')+'</div>'
 pop(titleAr('٣٠ شغلة أحبّها بيچ')+'<small>'+seen.size+' / 30</small>'+grid+'<div id="reason" aria-live="polite">'+ar(index<0?'المسي كل نجمة حتى تعرفين شنو مخبّي إلچ.':reasons[index])+'</div>'+returnMap(),'stars')
}
function chooseReason(n:number){
 keep('semsem-stars',seen,n)
 if(seen.size===reasons.length)remember(18)
 const b=$('[data-do="reason'+n+'"]')
 b.classList.add('done');b.setAttribute('aria-pressed','true')
 $('dialog section > small').textContent=seen.size+' / 30'
 $('#reason').innerHTML=ar(reasons[n])+(seen.size===30?little('✦ اكتملت السما','reward'):'')
 if(seen.size===30)$('dialog section > .little').textContent='خريطة الأسرار · '+found.size+' من 20'
 $('#reason').scrollIntoView({block:'nearest'})
}
const artOfDay:Sketch[]=['rose','butterfly','moon','birds','heart','flower','quill','cat','tree','planet','artist','bouquet','hand','signature','comet','tea','boat','umbrella','peaks','candle','book','camera','berry','rain','key','shell','kite','home','pair','clock','dawn']
function dayCount(){return Math.min(31,Math.max(0,1+Math.floor((base+performance.now()-target)/86400000)))}
function calendar(){
 const day=dayCount()
 pop(titleAr('٣١ يوم ويا سمسم')+ar('كل نصّ ليل بتوقيت بغداد ينفتح ظرف جديد. ابدئي بأي يوم مفتوح.')+
 '<div class="days">'+january.map((_,i)=>`<button ${i>=day?'disabled':''} class="${read.has(i)?'done':''}" data-do="day${i}" aria-label="January ${i+1}">${i+1}<span>${i>=day?'◇':read.has(i)?'✦':'✉'}</span></button>`).join('')+'</div><small>JAN 2027 · '+read.size+' / 31</small>','calendar')
}
function openDay(i:number){
 if(i<0||i>=dayCount())return
 keep('semsem-jan',read,i)
 pop('<div class="label">'+(i+1)+' January 2027</div>'+sketch(artOfDay[i])+ar(january[i])+little('كلّ الرسائل','calendar'),'day')
}
let petals=new Set<number>()
const words=['إنتِ','أحلى','شي','صار','بسنتي']
function blossom(){
 petals.clear()
 pop(titleAr('بكل بتلة كلمة')+'<div class="petals">'+words.map((_,n)=>`<button data-do="petal${n}" aria-label="Petal ${n+1}" style="--a:${n*72}deg"><span>✧</span></button>`).join('')+'</div><div id="phrase" dir="rtl" lang="ar">لمسي البتلات الخمس</div>'+returnMap(),'rose')
}
function petal(n:number,b:HTMLElement){
 petals.add(n);b.classList.add('done');b.firstElementChild!.textContent=words[n]
 $('#phrase').textContent=words.map((s,i)=>petals.has(i)?s:'…').join(' ')
 if(petals.size===words.length){remember(5);$('#phrase').innerHTML+=' ❤️<br>'+returnMap();$('dialog section > .little').hidden=true}
}
function paintScene(){
 pop(titleAr('كمّلي اللوحة')+'<div id="painting">'+sketch('dawn')+'</div><div id="inks">'+['ضوّ الفجر','البحيرة','النجوم'].map((x,i)=>little(x,'ink'+i)).join('')+'</div><div id="paintResult">'+ar('لمسي الألوان الثلاثة حتى تكتمل اللوحة.')+'</div>','paint')
}
function ink(i:number,b:HTMLButtonElement){
 b.disabled=true;$('#painting').classList.add('layer'+i)
 if(!modal.querySelector('#inks button:enabled')){remember(19);$('#paintResult').innerHTML=ar(whispers[19])+returnMap()}
}
function openStudio(){
 modal.close()
 let fresh=!found.has(8)
 const box=$('#studio') as HTMLDialogElement
 studio(()=>{if(fresh){fresh=false;remember(8);$('#studio > div:last-child').textContent='✦ اكتشفتي رسالة! سكّري الدفتر حتى تقريها.'}})
 box.onclose=()=>{if(found.has(8)&&$('#studio > div:last-child').textContent?.includes('اكتشفتي'))reveal(8)}
}
function item(n:number){
 if(n===1||n===2&&!found.has(1)){
   if(found.has(1)){reveal(1);return}
   modal.close();show(5);return
 }
 if(n===18){room();return}
 if(n===19){paintScene();return}
 if(n===5){blossom();return}
 if(n===8&&!found.has(8)){openStudio();return}
 const action:Record<number,string>={3:'لمسي الفراشة',4:'افتحي الورقة',6:'المسي الشهاب وتمنّي',7:'دوّري الكوكب',9:'المسي رمز اللانهاية',10:'المسي الگلب'}
 if(action[n]){
   const graphic=n===9?'<span class="loop">∞</span>':sketch(items[n])
   pop('<button aria-label="'+action[n]+'" class="touchArt motion'+n+'" data-do="reveal'+n+'">'+graphic+'</button>'+ar(action[n]),'touch')
   return
 }
 reveal(n)
}
$('#draw').onclick=openStudio
$('#close').onclick=()=>modal.close()
$('#map').onclick=discoveries
$('#back').onclick=()=>{if(scene===4&&page>0){page--;show(4)}else show(scene-1)}
document.addEventListener('click',e=>{
 const b=(e.target as Element).closest<HTMLButtonElement>('[data-do]')
 const a=b?.dataset.do
 if(!a||!b)return
 if(a==='listen'){void soundtrack.start();return}
 if(!unlocked)return
 const n=Number(a.match(/\d+$/)?.[0])
 if(a.startsWith('goto')){modal.close();show(n)}
 if(a.startsWith('item'))item(n)
 if(a.startsWith('reveal'))reveal(n)
 if(a.startsWith('reason'))chooseReason(n)
 if(a.startsWith('day'))openDay(n)
 if(a.startsWith('petal'))petal(n,b)
 if(a.startsWith('ink'))ink(n,b)
 if(a.startsWith('page')){page=n;show(4)}
 if(a==='calendar')calendar()
 if(a==='room'){modal.close();show(0)}
 if(a==='letter'){modal.close();show(4)}
 if(a==='memory'){modal.close();show(10)}
 if(a==='garden')roomPop('حديقة سمسم','حتى المكان اللي بيه ورد، صار يشبهچ… هادئ، ملوّن، وبي تفاصيل صغيرة ما ينتبه إلها غيري.','./garden.webp')
 if(a==='house')roomPop('بيت الدمى','لو علاقتنا بيت صغير، كل غرفة بيها نسخة من سوالفنا: ضحكة، عتب، رسمة، وبالأخير مكان نرجع له سوه.','./doll.webp')
 if(a==='mirror')roomPop('من المرآة','أشوفچ بهدوءچ، بعنادچ، وبكل التفاصيل اللي تخليچ زينب/سمسم الوحيدة اللي ما تنعاد. اليوم أريدچ تشوفين نفسچ بعيني.','')
 if(a==='kitten')roomPop('القطة الفضولية','حتى القطة تعرف: كل ما تفتحين باب جديد، أكو شي حلو ينتظرچ. لا تستعجلين… الغرفة كلها إلچ.','')
 if(a==='rain')toggleRain()
 if(a==='birds')startAmbience()
 if(a==='tilt')enableRoomTilt()
 if(a==='stars')room()
 if(a==='reward'&&seen.size===30)reveal(18)
 if(a==='studio')openStudio()
 if(a==='turn'&&page<pages.length-1){page++;show(4)}
 if(a==='next')show(scene+1)
 if(a==='open'){b.classList.add('opening');b.disabled=true;setTimeout(()=>{if(b.isConnected)show(4)},560)}
 if(a==='map')discoveries()
 if(a==='replay'){count=0;show(0)}
 if(a==='star'){
   count++
   $('.chart').outerHTML=chart()
   if(count===8)show(5)
   else $('.point:not(:disabled)').focus({preventScroll:true})
 }
})

main.onsubmit=e=>{
 e.preventDefault()
 const code=($('form input') as HTMLInputElement).value.replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15))
 if(code==='2027'){remember(1);show(6)}
 else $('form [role=status]').textContent='جرّبي ٢٠٢٧'
}
$('#map').hidden=$('#back').hidden=true
const preMotion=$('#motion') as HTMLButtonElement
preMotion.hidden=false
preMotion.onclick=()=>{void enableRoomTilt()}
main.innerHTML='<section>'+title+ar('سمسم، هديّتچ تنفتح بنصّ الليل')+
 '<div id="clock" role="timer">'+['Hours','Minutes','Seconds'].map(u=>'<div><strong>––</strong><small>'+u+'</small></div>').join('<em>:</em>')+'</div><div id="zone">01 JAN 2027 · BAGHDAD</div><button class="listen" data-do="listen">♫ &nbsp; لمسي الشاشة للموسيقى</button></section>'
document.body.insertAdjacentHTML('beforeend',sketch('rose','flora left')+sketch('flower','flora right'))
draw(document)
function tick(){
 if(unlocked||!Number.isFinite(base))return
 const seconds=Math.ceil((target-base-performance.now())/1000)
 if(seconds<=0){
   unlocked=true;clearInterval(clock);document.querySelector<HTMLDialogElement>('#dome')?.close();show(0)
   return
 }
 document.querySelectorAll('strong').forEach((el,k)=>{
   const next=String([Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60][k]).padStart(2,'0')
   if(el.textContent!==next){el.textContent=next;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.45,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],300)}
 })
}
async function sync(){
 if(busy||document.hidden)return
 busy=true
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),6000)
 try{
   const response=await fetch('./?clock='+Math.random(),{method:'HEAD',cache:'no-store',signal:controller.signal})
   const time=Date.parse(response.headers.get('date')||'')
   if(!response.ok||!Number.isFinite(time))throw Error()
   base=time-performance.now()
   if(!unlocked)$('#zone').textContent='01 JAN 2027 · BAGHDAD'
   tick()
 }catch{
   if(!Number.isFinite(base)){$('#zone').textContent='بانتظار الاتصال بالإنترنت';setTimeout(sync,3000)}
 }finally{clearTimeout(timeout);busy=false}
}
const clock=setInterval(tick,100)
let lastDay=-1
setInterval(()=>{
 if(!unlocked||document.hidden)return
 const day=dayCount()
 if(day!==lastDay){
   lastDay=day
   if(modal.open&&modal.dataset.kind==='calendar')calendar()
 }
},1000)
setInterval(sync,60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void sync()})
void sync()
