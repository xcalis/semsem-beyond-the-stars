import {sketch,draw} from './illustrations'
import {studio} from './studio'
import {letter} from './letter'
import '@fontsource/cinzel/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/amiri/arabic-400.css'
import './style.css'
import './art.css'
import {music} from './music'
import {universe} from './universe'

const $=(q:string)=>document.querySelector<HTMLElement>(q)!
const main=$('main'), modal=$('dialog') as HTMLDialogElement
const fly=universe()
const play=music()
const moon=`<svg class="moon" aria-hidden="true" viewBox="-90 -67 180 134">
<defs><linearGradient id="gold" x2=".6" y2="1"><stop stop-color="#fff8dd"/><stop offset=".55" stop-color="#efbd70"/><stop offset="1" stop-color="#ffeab9"/></linearGradient></defs>
<g fill="none" stroke="url(#gold)" stroke-width=".7">
<circle r="47" stroke-dasharray="1 4"/><ellipse rx="77" ry="20" transform="rotate(-21)"/>
<circle r="39" opacity=".42"/></g>
<g fill="url(#gold)"><path d="M4-32a33 33 0 1 0 25 49A29 29 0 0 1 4-32"/>
<path d="M14-26Q15-10 27-9Q15-8 14 7Q13-8 1-9Q13-10 14-26M-52-29l1 6 5 1-5 1-1 6-1-6-5-1 5-1M55 9l1 6 5 1-5 1-1 6-1-6-5-1 5-1"/>
<circle cx="62" cy="-31" r="2.8"/><circle cy="-47" r="2"/><circle cx="-39" cy="31" r="2"/></g></svg>`
const title=moon+'<h1>SEMSEM</h1><div class="subtitle">Beyond the Stars</div>'
const ar=(s:string)=>'<p lang="ar" dir="rtl">'+s+'</p>'
const button=(label:string,action='next')=>`<button class="cta" data-do="${action}">${label} <span>⟶</span></button>`
const quote=(s:string)=>'<blockquote>“'+s+'”</blockquote>'
const sign='<small>Developed By Ali Safaa Hussein</small>'
const names=['The Void','The Portal','Her Name','The Secret Envelope','The Letter','The Constellation','The Hidden Room','Just Your Existence','The New Year','The Final Message','The Secret Ending']
const points=[[50,85],[18,56],[10,27],[30,12],[50,29],[70,12],[90,27],[82,56]]
let page=0
let scene=-1, count=0, unlocked=false
const found=new Set<number>()
try{for(const n of JSON.parse(localStorage.getItem('semsem2027')||'[]'))if([0,1,2].includes(n))found.add(n)}catch{}
function remember(n:number){
 found.add(n)
 try{localStorage.setItem('semsem2027',JSON.stringify([...found]))}catch{}
 $('#map').dataset.total=String(found.size)
}
function chart(){
 const path=points.slice(0,count).map(([x,y])=>x+','+y).join(' ')+(count===8?' 50,85':'')
 return `<div class="chart"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${path}" stroke="#ffdc9b" stroke-width=".55" fill="none"/></svg>`+
 points.map(([x,y],i)=>`<button style="left:${x}%;top:${y}%" aria-label="Star ${i+1}" class="point ${i<count?'lit':''}" ${i===count?'data-do="star"':'disabled'}>✦</button>`).join('')+'</div>'
}
function content(){
 switch(scene){
 case 0:return title+ar('كل عام وإنتِ بخير يا سمسم')+button('Begin journey')
 case 1:return '<button class="portal" data-do="next" aria-label="Enter portal">✧</button>'+ar('لمسي النجمة وادخلي لعالمچ')
 case 2:return sketch('butterfly')+'<div class="name" lang="ar">سمسم<button class="hiddenStar" data-do="find" aria-label="Golden star">✦</button></div>'+quote(letter[0])+button('A letter for you')
 case 3:return sketch('quill')+'<button class="envelope" aria-label="Open letter" data-do="open"><span>✧</span></button>'+ar('إلچ وحدچ… افتحي الختم')
 case 4:return '<article><small>'+(page+1)+' / 3</small>'+(page===0?ar(letter[1])+ar(letter[2]):page===1?ar(letter[3])+quote(letter[4]):ar(letter[5]))+'</article>'+(page<2?button('Turn the page','turn'):button('Follow the stars'))
 case 5:return chart()+(count===8?ar('هذا الگلب مفتاح الغرفة… رمزه ٢٠٢٧')+button('Hidden room'):ar('لمسي كل نجمة تلمع حتى يكتمل الرسم'))
 case 6:return found.has(1)?'<button class="key" data-do="key" aria-label="Moon pendant">'+sketch('moon')+'</button>'+ar('ورا الهلال مخبّي لج كلمة')+button('Keep going'):`<form><div class="lock">◇</div>${ar('اكتبي رقم السنة الجديدة')}
<input aria-label="New year code" autocomplete="off" inputmode="numeric" maxlength="4" required><div role="status" lang="ar"></div>${button('Unlock','code')}</form>`
 case 7:return sketch('birds')+ar(letter[6])+quote(letter[7])+button('Make a wish')
 case 8:return sketch('flower')+'<h2>2027</h2>'+ar('أتمنّى هالسنة كل شي ببالچ يصير، حتى اللي ما حچيتيه لأحد.')+button('One last note')
 case 9:return sketch('rose')+quote(letter[8])+sign+button(found.size===3?'Secret ending':'Find the secrets',found.size===3?'next':'map')+ '<button data-do="replay">Replay</button>'
 case 10:return sketch('heart')+'<div class="infinity">∞</div>'+ar('سمسم، عادةً من أخلّص شغلي أسدّ اللابتوب وأنام. بس هالليلة، خلّصت كلشي وبقيت أنتظر تصير الـ١٢… أريد أعرف، ابتسمتي؟ ❤️')+sign+'<button data-do="studio" lang="ar">✧ افتحي دفتر الرسم، دورچ هسّه</button>'+button('Replay','replay')
 default:return ''
 }
}
function show(i:number){
 if(!unlocked||i<0||i>10||i===10&&found.size<3||i===6&&count<8&&!found.has(1))return
 if(i===4&&scene!==4)page=scene===5?2:0
 scene=i;fly(i)
 document.body.dataset.scene=String(i)
 $('#back').hidden=!i
 $('#date').hidden=!!i
 $('#date').innerHTML='<b>✧</b> 01 JAN 2027'
 $('#map').hidden=false
 $('#map').dataset.total=String(found.size)
 main.innerHTML='<section>'+(i?'<div class="label">'+names[i]+'</div>':'')+content()+'</section>'
 $('footer').innerHTML=names.map((name,j)=>`<i class="${i===j?'active':''}"></i>`).join('')+'<span class="sr">'+names[i]+'</span>'
 $('#draw').hidden=false
 draw(main)
 main.scrollTop=0
 main.focus({preventScroll:true})
}
function pop(s:string){
 $('dialog section').innerHTML=s
 modal.showModal()
}
function discoveries(){
 pop('<div class="label">Discoveries · '+found.size+' / 3</div>'+['النجمة يم اسمچ','ارسمي الگلب وافتحي الغرفة','المسي هلال الغرفة'].map((s,i)=>`<button class="hint" lang="ar" dir="rtl" data-do="goto${[2,5,found.has(1)?6:5][i]}">${found.has(i)?'✦':'✧'} &nbsp; ${s}</button>`).join('')+(found.size===3?button('Secret ending','goto10'):''))
}
$('#draw').onclick=studio
$('#close').onclick=()=>modal.close()
$('#map').onclick=discoveries
$('#back').onclick=()=>{if(scene===4&&page>0){page--;show(4)}else show(scene-1)}
document.addEventListener('click',e=>{
 const b=(e.target as Element).closest<HTMLElement>('[data-do]')
 const a=b?.dataset.do
 if(!a||!b)return
 if(a.startsWith('goto')){modal.close();show(+a.slice(4))}
 if(a==='studio')studio()
 if(a==='listen')void play()
 if(a==='turn'){page++;show(4)}
 if(a==='next')show(scene+1)
 if(a==='open'){b.classList.add('opening');b.setAttribute('disabled','');setTimeout(()=>{if(b.isConnected)show(4)},560)}
 if(a==='find'){remember(0);pop(moon+ar('من شفت اسمچ يضوي عالشاشة، نسيت شچنت أريد أكتب.'))}
 if(a==='key'){remember(2);pop(ar('تدرين شنو أحلى من هالنجوم؟ لمعة عيونچ من تضحكين.')+button('Back to the sky','goto7'))}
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
main.innerHTML='<section>'+title+ar('سمسم، هديّتچ تنفتح بنصّ الليل')+
 '<div id="clock" role="timer">'+['Hours','Minutes','Seconds'].map(u=>'<div><strong>––</strong><small>'+u+'</small></div>').join('<em>:</em>')+'</div><div id="zone">01 JAN 2027 · BAGHDAD</div><button class="listen" data-do="listen">♫ &nbsp; لمسي الشاشة للموسيقى</button></section>'
document.body.insertAdjacentHTML('beforeend',sketch('rose','flora left')+sketch('flower','flora right'))
draw(document)
const target=Date.parse('2027-01-01T00:00:00+03:00')
let base=NaN,busy=false
function tick(){
 if(unlocked||!Number.isFinite(base))return
 const seconds=Math.ceil((target-base-performance.now())/1000)
 if(seconds<=0){
   unlocked=true;clearInterval(clock);clearInterval(syncTimer);show(0)
   return
 }
 document.querySelectorAll('strong').forEach((el,k)=>{
   const next=String([Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60][k]).padStart(2,'0')
   if(el.textContent!==next){el.textContent=next;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.45,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],300)}
 })
}
async function sync(){
 if(busy||unlocked)return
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
const clock=setInterval(tick,100),syncTimer=setInterval(sync,30000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void sync()})
void sync()
