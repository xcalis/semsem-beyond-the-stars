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
import {kitten,playWithCat} from './kitten'
import {turnPaper,writePaper} from './journal'
import {music} from './music'
import {roomMarkup,actions,createRoom,labelList,visit} from './room'
import {notebook,animateBook} from './notebook'
import './room.css'

const $=(q:string)=>document.querySelector<HTMLElement>(q)!
const main=$('main'), modal=$('dialog') as HTMLDialogElement
const switchRoom=createRoom()
const soundtrack=music()
const cue=soundtrack.cue
document.addEventListener('paperturn',e=>{
 if(!(e.target as HTMLElement).closest('dialog:not([open])')&&!document.body.classList.contains('reading')){
   cue('page');cue('pen',.54)
 }
})
let rainMode=false
const title='<h1>مرسم سمسم</h1>'
const ar=(s:string)=>'<p lang="ar" dir="rtl">'+s+'</p>'
const button=(label:string,action='next')=>`<button class="cta" lang="ar" data-do="${action}">${label} <span>←</span></button>`
const quote=(s:string)=>'<blockquote>“'+s+'”</blockquote>'
const sign='<small>Developed By Ali Safaa Hussein</small>'
const names=['مرسم سمسم','على عتبة السنة','اسمچ','الظرف المختوم','رسالتي إلچ','ارسمي الگلب','الدرج السرّي','وجودچ','السنة الجديدة','آخر كلمة','تذكرين؟','الخاتمة']
const points=[[50,85],[18,56],[10,27],[30,12],[50,29],[70,12],[90,27],[82,56]]
function chart(){
 const path=points.slice(0,count).map(([x,y])=>x+','+y).join(' ')+(count===8?' 50,85':'')
 return `<div class="chart"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${path}" stroke="#b45b5e" stroke-width=".55" fill="none"/></svg>`+
 points.map(([x,y],i)=>`<button style="left:${x}%;top:${y}%" aria-label="وردة ${i+1}" class="point ${i<count?'lit':''}" ${i===count?'data-do="star"':'disabled'}>❀</button>`).join('')+'</div>'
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
const badge=(n:number)=>found.has(n)?'✓':'❀'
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
   if(end){end.dataset.do='next';end.innerHTML='النهاية السرّية ←'}
 }
}
function chapter(){
 const [name,...paragraphs]=pages[page]
 const extra=[11,4,16,3,7,10,6,15,13,19,12,14,17,11,3,7,6,10,9,4][page]
 return '<article><small>'+(page+1)+' / '+pages.length+'</small>'+titleAr(name)+paragraphs.map(p=>/^[A-Z]/.test(p)?quote(p):ar(p)).join('')+hint(extra)+'</article>'+
 (page<pages.length-1?button('الورقة الجاية','turn'):button('ارسمي وياي'))+
 '<nav class="paperNav" aria-label="Letter pages">'+pages.map(([t],j)=>`<button aria-label="${j+1} · ${t}" aria-current="${j===page}" data-do="page${j}">${j+1}</button>`).join('')+'</nav>'
}
const links=(...ids:number[])=>'<div class="links">'+ids.map(hint).join('')+'</div>'
function picture(name:Sketch,n:number){
 return `<button class="picture" data-do="item${n}" aria-label="${clues[n]}">${sketch(name)}</button>`
}
function content(){
 switch(scene){
 case 0:return roomMarkup()
 case 1:return '<button class="portal" data-do="next" aria-label="افتحي الدفتر">'+sketch('book')+'</button>'+ar('لمسي الدفتر، نبلّش بأوّل ورقة')+links(6,7)
 case 2:return picture('butterfly',3)+'<div class="name" lang="ar">سمسم<button class="hiddenStar" data-do="item0" aria-label="وردة">❀</button></div>'+quote(letter[0])+button('عندي رسالة إلچ')+links(16,17)
 case 3:return picture('quill',15)+'<button class="envelope" aria-label="Open letter" data-do="open"><span>❀</span></button>'+ar('إلچ وحدچ… افتحي الختم')+links(4)
 case 4:return chapter()
 case 5:return chart()+(count===8?ar('هذا الگلب مفتاح الغرفة… رمزه ٢٠٢٧')+button('افتحي الدرج'):ar('لمسي كل وردة تضوي حتى يكتمل الرسم'))
 case 6:return found.has(1)?'<button class="key" data-do="item2" aria-label="المفتاح">'+sketch('key')+'</button>'+ar('ورا المفتاح مخبّي لج كلمة')+hint(18)+button('نكمّل'):`<form><div class="lock">◇</div>${ar('اكتبي رقم السنة الجديدة')}
 <input aria-label="New year code" autocomplete="off" inputmode="numeric" maxlength="4" required><div role="status" lang="ar"></div>${button('افتحي','code')}</form>`
 case 7:return sketch('birds')+ar(letter[6])+quote(letter[7])+button('تمنّي أمنية')+links(9,10)
 case 8:return picture('flower',5)+'<h2>2027</h2>'+ar('أتمنّى هالسنة كل شي ببالچ يصير، حتى اللي ما حچيتيه لأحد.')+button('آخر ورقة')+little('✉ افتحي رسائل يناير','calendar')
 case 9:return picture('rose',14)+quote(letter[8])+button('بعدني مخبّي شي')
 case 10:return memory()+sign+button(found.size===20?'النهاية السرّية':'اكتشفي الأسرار',found.size===20?'next':'map')+links(8,19)+little('إعادة الرحلة','replay')
 case 11:return '<div class="lastPage">'+sketch('heart')+ending.map((s,i)=>i===8?quote(s):ar(s)).join('')+sign+'</div>'+little('❀ افتحي دفتر الرسم، دورچ هسّه','studio')+little('✉ رسائل يناير','calendar')+button('من البداية','replay')
 default:return ''
 }
}
function show(i:number){
 if(!unlocked||i<0||i>11||i===11&&found.size<20||i===6&&count<8&&!found.has(1))return
 if(i>0&&scene>0&&!(scene===5&&i===5)){
   const oldPage=Number(main.querySelector('article small')?.textContent?.split('/')[0])
   turnPaper(main,cue,i<scene||i===4&&scene===4&&page+1<oldPage)
 }else if(i!==0)cue('page')
 if(i===4&&scene!==4)page=scene===5?pages.length-1:0
 scene=i;soundtrack.finale(i===11)
 document.body.dataset.scene=String(i)
 $('#back').hidden=!i
 $('#date').hidden=!!i
 $('#date').innerHTML='<b>❀</b> 2027'
 $('#map').hidden=$('#calendar').hidden=$('#draw').hidden=false
 switchRoom(i)
 counter()
 main.innerHTML='<section>'+(i?'<div class="label" lang="ar" dir="rtl">'+names[i]+'</div>':'')+content()+'</section>'
 if(!i)weatherButton()
 $('footer').innerHTML=names.map((name,j)=>`<i class="${i===j?'active':''}"></i>`).join('')+'<span class="sr">'+names[i]+'</span>'
 draw(main)
 if(i===10)animateMemory($('.memory'))
 if(i>0){
   const sheet=main.querySelector<HTMLElement>('section')!
   if(i===4){
     sheet.insertAdjacentHTML('beforeend',little('فهرس الدفتر','index'))
     let x=0,y=0
     const article=sheet.querySelector('article')!
     article.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
     article.addEventListener('touchend',e=>{
       const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
       if(Math.abs(dx)<70||Math.abs(dx)<1.6*Math.abs(dy))return
       if(dx>0&&page<pages.length-1){page++;show(4)}
       else if(dx<0&&page>0){page--;show(4)}
     },{passive:true})
   }
   if(i!==10)writePaper(sheet,cue,'article p,article blockquote,.lastPage p,.lastPage blockquote,:scope > p,:scope > blockquote',330)
 }
 if(i===4){
   const nav=$('.paperNav')
   nav.scrollLeft=(page+.5)*48-nav.clientWidth/2
 }
 main.scrollTop=0;main.focus({preventScroll:true})
}
function weatherButton(){
 const b=main.querySelector<HTMLButtonElement>('[data-do="rain"]')
 if(b){b.textContent=rainMode?'☀ الشمس':'☂ المطر';b.setAttribute('aria-pressed',String(rainMode))}
}
function toggleRain(){
 rainMode=!rainMode
 document.body.classList.toggle('rainy',rainMode)
 weatherButton()
 soundtrack.weather(rainMode)
}
function roomPop(title:string,text:string,art:Sketch){
 pop(sketch(art)+titleAr(title)+ar(text)+little('رجوع للغرفة','room'),'room')
}
function zoomBook(){
 pop(titleAr('دفتر سمسم')+'<div class="zoomPaper">'+notebook()+'</div>'+
 little('قلّبي الصفحة','newSketch')+(unlocked?little('فهرس الدفتر','index')+little('هسّه دورچ ترسمين','studio'):'')+
 '<div class="miniCaption" lang="ar" dir="rtl">فراشة، وردة، وبزونة… شنو تتوقّعين أرسم بعد؟</div>','zoom')
 const next=animateBook(modal.querySelector<HTMLElement>('.folio')!)
 modal.querySelector<HTMLButtonElement>('[data-do="newSketch"]')!.onclick=next
}
function indexBook(){
 pop(titleAr('فهرس دفتر سمسم')+
 '<div class="ribbons" lang="ar" dir="rtl">'+
 little('رسالتي إلچ · ٢٠ ورقة','letter')+little('الأسرار العشرين','map')+
 little('٣٠ شغلة أحبّها بيچ','stars')+little('ظروف يناير','calendar')+
 little('الرسمة الزرگة','memory')+little('هسّه دورچ ترسمين','studio')+
 little('لعبي ويا البزونة','kitten')+little('أغراض الغرفة','objects')+'</div>','index')
}
function visitPlace(place:string,part=-1){
 pop(visit(place,part)+little('رجوع للغرفة','room'),'visit')
 modal.querySelectorAll<HTMLButtonElement>('[data-visit]').forEach(pin=>{
   pin.onclick=()=>{
     const n=Number(pin.dataset.part)
     const next=document.createElement('div')
     next.innerHTML=visit(place,n)
     $('.postcard').innerHTML=next.querySelector('.postcard')!.innerHTML
     modal.querySelectorAll<HTMLElement>('.pin').forEach(el=>el.textContent=el===pin?'♥':'❀')
   }
 })
}
function play(){
 pop(kitten(!unlocked),'kitten')
 playWithCat(cue,()=>reveal(11),!unlocked)
}
function pop(s:string,kind=''){
 const sheet=$('dialog section')
 sheet.dispatchEvent(new Event('finish-writing'))
 if(modal.open&&modal.dataset.kind!==kind)turnPaper(modal,cue,kind==='map'||kind==='calendar'||kind==='index')
 else if(!modal.open&&kind!=='kitten')cue('page')
 modal.dataset.kind=kind
 $('dialog section').innerHTML=s
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 draw(modal)
 if(['note','day','room','zoom','map','calendar'].includes(kind)){
   writePaper(sheet,cue,':scope > p,.miniCaption',280)
 }
}
const returnMap=()=>little('خريطة الأسرار · '+found.size+' من 20','map')+(found.size===20?button(scene===10?'النهاية السرّية':'بعدني مخبّي شي',scene===10?'goto11':'goto10'):'')
function discoveries(){
 pop('<div class="label">الأسرار · '+found.size+' / 20</div>'+titleAr('أسرار سمسم')+
 (found.size===20?button(scene===10?'النهاية السرّية':'بعدني مخبّي شي',scene===10?'goto11':'goto10'):ar('اختاري أي سرّ. كل ما تكتشفين واحد، تتفتّح وردته.'))+
 '<div class="tiles">'+clues.map((s,n)=>`<button lang="ar" dir="rtl" class="${found.has(n)?'done':''}" data-do="item${n}">${badge(n)} ${s}</button>`).join('')+'</div>'+little('✉ رسائل يناير','calendar'),'map')
}
const items:Sketch[]=['quill','heart','key','butterfly','book','flower','kite','tea','hand','heart','heart','cat','tree','artist','bouquet','hand','signature','signature','bouquet','dawn']
function reveal(n:number){
 remember(n)
 const extra=n===18?little('ارجعي للوردات','stars'):n===8?little('كمّلي رسمتچ','studio'):''
 pop(sketch(items[n],'study'+n)+titleAr(clues[n])+ar(whispers[n])+extra+returnMap(),'note')
 if(n===17)constellation()
}
function constellation(){
 const svg=$('dialog .study17') as unknown as SVGSVGElement
 const path=svg.querySelector('path')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 for(let j=0;j<58;j++){
   const p=path.getPointAtLength(path.getTotalLength()*j/58)
   const star=document.createElementNS('http://www.w3.org/2000/svg','circle')
   star.setAttribute('cx',String(p.x));star.setAttribute('cy',String(p.y));star.setAttribute('r',j%4?'.85':'1.8')
   star.setAttribute('fill','#943e46');svg.append(star)
   if(!reduced)star.animate([{transform:'translate('+Math.sin(j*7)*140+'px,'+Math.cos(j*3)*100+'px)',opacity:0},{transform:'none',opacity:1}],{duration:1800,delay:j*20,fill:'backwards'})
 }
}
function room(index=-1){
 const grid='<div class="skyGrid">'+reasons.map((_,n)=>`<button class="${seen.has(n)?'done':''}" data-do="reason${n}" aria-label="وردة ${n+1}" aria-pressed="${seen.has(n)}">❀<small>${n+1}</small></button>`).join('')+'</div>'
 pop(titleAr('٣٠ شغلة أحبّها بيچ')+'<small>'+seen.size+' / 30</small>'+grid+'<div id="reason" aria-live="polite">'+ar(index<0?'المسي كل وردة حتى تعرفين شنو مخبّي إلچ.':reasons[index])+'</div>'+returnMap(),'stars')
}
function chooseReason(n:number){
 keep('semsem-stars',seen,n)
 if(seen.size===reasons.length)remember(18)
 const b=$('[data-do="reason'+n+'"]')
 b.classList.add('done');b.setAttribute('aria-pressed','true')
 $('dialog section > small').textContent=seen.size+' / 30'
 $('#reason').innerHTML=ar(reasons[n])+(seen.size===30?little('❀ اكتمل البستان','reward'):'')
 if(seen.size===30)$('dialog section > .little').textContent='خريطة الأسرار · '+found.size+' من 20'
 writePaper($('#reason'),cue,'p',10)
 $('#reason').scrollIntoView({block:'nearest'})
}
const artOfDay:Sketch[]=['rose','butterfly','keyhole','birds','heart','flower','quill','cat','tree','brushes','artist','bouquet','hand','signature','tulip','tea','boat','umbrella','peaks','candle','book','camera','berry','rain','key','shell','kite','home','pair','clock','dawn']
function dayCount(){return Math.min(31,Math.max(0,1+Math.floor((base+performance.now()-target)/86400000)))}
function calendar(){
 const day=dayCount()
 lastDay=day
 pop(titleAr('٣١ يوم ويا سمسم')+ar('كل نصّ ليل بتوقيت بغداد ينفتح ظرف جديد. ابدئي بأي يوم مفتوح.')+
 '<div class="days">'+january.map((_,i)=>`<button ${i>=day?'disabled':''} class="${read.has(i)?'done':''}" data-do="day${i}" aria-label="January ${i+1}">${i+1}<span>${i>=day?'◇':read.has(i)?'❀':'✉'}</span></button>`).join('')+'</div><small>JAN 2027 · '+read.size+' / 31</small>','calendar')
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
 pop(titleAr('بكل بتلة كلمة')+'<div class="petals">'+words.map((_,n)=>`<button data-do="petal${n}" aria-label="Petal ${n+1}" style="--a:${n*72}deg"><span>❀</span></button>`).join('')+'</div><div id="phrase" dir="rtl" lang="ar">لمسي البتلات الخمس</div>'+returnMap(),'rose')
}
function petal(n:number,b:HTMLElement){
 petals.add(n);b.classList.add('done');b.firstElementChild!.textContent=words[n]
 $('#phrase').textContent=words.map((s,i)=>petals.has(i)?s:'…').join(' ')
 if(petals.size===words.length){remember(5);$('#phrase').innerHTML+=' ❤️<br>'+returnMap();$('dialog section > .little').hidden=true}
}
function paintScene(){
 pop(titleAr('كمّلي اللوحة')+'<div id="painting">'+sketch('dawn')+'</div><div id="inks">'+['ضوّ الشمس','البحيرة','الورد'].map((x,i)=>little(x,'ink'+i)).join('')+'</div><div id="paintResult">'+ar('لمسي الألوان الثلاثة حتى تكتمل اللوحة.')+'</div>','paint')
}
function ink(i:number,b:HTMLButtonElement){
 b.disabled=true;$('#painting').classList.add('layer'+i)
 if(!modal.querySelector('#inks button:enabled')){remember(19);$('#paintResult').innerHTML=ar(whispers[19])+returnMap()}
}
function openStudio(){
 modal.close()
 let fresh=!found.has(8)
 const box=$('#studio') as HTMLDialogElement
 studio(()=>{if(fresh){fresh=false;remember(8);$('#studio > div:last-child').textContent='❀ اكتشفتي رسالة! سكّري الدفتر حتى تقريها.'}})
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
 const action:Record<number,string>={3:'لمسي الفراشة',4:'افتحي الورقة',6:'المسي الطيّارة وتمنّي',7:'لمسي الفنجان',9:'المسي رمز اللانهاية',10:'المسي الگلب'}
 if(action[n]){
   const graphic=n===9?'<span class="loop">∞</span>':sketch(items[n])
   pop('<button aria-label="'+action[n]+'" class="touchArt motion'+n+'" data-do="reveal'+n+'">'+graphic+'</button>'+ar(action[n]),'touch')
   return
 }
 reveal(n)
}
$('#draw').onclick=openStudio
$('#close').onclick=()=>modal.close()
modal.addEventListener('close',()=>{$('dialog section').dispatchEvent(new Event('finish-writing'))})
document.addEventListener('pointerdown',e=>{
 if((e.target as Element).closest('#paper canvas'))cue('pen')
},{passive:true})
$('#map').onclick=discoveries
$('#back').onclick=()=>{if(scene===7&&!found.has(1)&&count<8){show(0)}else if(scene===4&&page>0){page--;show(4)}else show(scene-1)}
document.addEventListener('click',e=>{
 const b=(e.target as Element).closest<HTMLButtonElement>('[data-do]')
 const a=b?.dataset.do
 if(!a||!b)return
 if(a==='kitten'){play();return}
 if(a==='zoomBook'){zoomBook();return}
 if(a==='rain'){toggleRain();return}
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

 if(a==='memory'){modal.close();show(10)}
 if(a==='garden'||a==='house')visitPlace(a)
 if(a==='index')indexBook()
 if(a==='letter'){modal.close();show(4)}
 if(a==='objects')pop(titleAr('شنو نفتح هالمرّة؟')+labelList()+little('دفتر الرسم','studio'),'objects')
 if(a==='mirror')roomPop('من المراية','سمسم، شتگولين لو أرسمچ؟ أول شي أبدي بيه ضحكتچ. والباقي أخليچ إنتِ تختارين ألوانه.','artist')
 if(a==='drawer')discoveries()
 if(a==='flowers')blossom()
 if(a==='palette')paintScene()
 if(a==='coffee')roomPop('استراحة صغيرة','الگهوة عليّ، والرسمة عليچ. خلّينا نختار فنجان واحد ونرسمه اثنيناتنا، وآني من هسّه أعرف رسمتي راح تضحّكچ.','tea')
 if(a==='stars')room()
 if(a==='reward'&&seen.size===30)reveal(18)
 if(a==='studio'){cue('page');openStudio()}
 if(a==='turn'&&page<pages.length-1){page++;show(4)}
 if(a==='next')show(scene+1)
 if(a==='open'){cue('page');b.classList.add('opening');b.disabled=true;setTimeout(()=>{if(b.isConnected)show(4)},560)}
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
main.innerHTML='<section><div class="countCard" lang="ar">'+title+
 '<div id="clock" role="timer">'+['ساعة','دقيقة','ثانية'].map(u=>'<div><strong>––</strong><small>'+u+'</small></div>').join('<em>:</em>')+'</div>'+
 '<div id="zone" lang="ar" dir="rtl">هديّتچ تنفتح بنصّ الليل بتوقيت بغداد</div></div>'+actions(true)+'</section>'
function celebrate(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const c=document.createElement('div')
 c.className='celebration';c.setAttribute('aria-hidden','true')
 document.body.append(c)
 for(let i=0;i<60;i++){
   const flake=document.createElement('i')
   const fromLeft=i%2===0,direction=fromLeft?1:-1
   const distance=direction*(15+Math.random()*68)
   flake.style.left=fromLeft?'0':'99%'
   flake.style.background=['#d1766d','#ffd37a','#fcf0df','#eaaaac','#99be9c'][i%5]
   c.append(flake)
   flake.animate([
    {transform:'translateY(0) rotate(0)',opacity:.95},
    {transform:'translate('+distance*.65+'vw,-'+(22+Math.random()*49)+'vh) rotate(256deg)',offset:.42,easing:'ease-in'},
    {transform:'translate('+distance+'vw,40vh) rotate(686deg)',opacity:0}
   ],{duration:1600+Math.random()*1200,delay:Math.random()*520,easing:'ease-out',fill:'both'})
 }
 setTimeout(()=>c.remove(),3600)
}
function tick(){
 if(unlocked||!Number.isFinite(base))return
 const seconds=Math.ceil((target-base-performance.now())/1000)
 if(seconds<=0){
   unlocked=true;clearInterval(clock);modal.close();show(0)
   celebrate()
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
   if(!unlocked)$('#zone').textContent='هديّتچ تنفتح بنصّ الليل بتوقيت بغداد'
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
