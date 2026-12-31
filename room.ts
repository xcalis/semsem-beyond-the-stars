import {floorToy} from './kitten'
import {animateBook,notebook} from './notebook'
import {roomMotion} from './motion'

const props:[string,string,number,number,number,number][]=[
 ['calendar','تقويم يناير',15,17,29,23],
 ['mirror','المراية',89,14,74,18],
 ['garden','الحديقة',54,31,53,39],
 ['house','بيت الدمى',15,35,32,42],
 ['flowers','التوليب',85,32,70,37],
 ['coffee','القهوة',13,53,34,59],
 ['palette','الألوان',88,50,68,60],
 ['memory','الرسمة الزرگة',17,64,36,69],
 ['drawer','أسرار الدرج',42,74.5,50,77],
 ['kitten','البزونة',78,76,72,76]
]
export const labelList=()=>'<div class="tiles">'+props.map(([key,label])=>`<button lang="ar" data-do="${key}">${label}</button>`).join('')+'</div>'
export const actions=(locked:boolean)=>`<div class="roomActions" lang="ar" dir="rtl">
${locked?'':'<button data-do="next" class="cta">افتحي رسالتي ♡</button>'}
<button data-do="zoomBook">كبّري الدفتر</button>
${locked?'':'<button data-do="index">فهرس الدفتر</button>'}
<button data-do="rain" aria-pressed="false">المطر</button>
${locked?'<button class="listen" data-do="listen">♫ شغّلي الصوت</button>':''}
</div>`

export const roomMarkup=()=>`<div class="greeting" lang="ar" dir="rtl"><h1>كل عام وإنتِ بخير يا سمسم</h1><p>لمسي الوردات، بكل زاوية مخبّي لج شي</p></div>${actions(false)}`

export function createRoom(){
 const stage=document.querySelector<HTMLElement>('#stage')!
 // Warm the other aspect ratio once the first view is loaded.
 const alternate=new Image()
 alternate.fetchPriority='low'
 alternate.src=matchMedia('(min-aspect-ratio:4/5)').matches?'./room.webp':'./wide.webp'
 stage.innerHTML=`
 <div class="breeze" aria-hidden="true"></div>
 <div class="weatherPane" aria-hidden="true"></div>
 <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
 <div class="shimmer" aria-hidden="true"></div>
 <div class="calSheet" aria-hidden="true"></div>
 <div class="seal" aria-hidden="true"><i>♥</i></div>
 <div class="pencils" aria-hidden="true"><i></i><i></i></div>
 ${floorToy}<div class="purr" aria-hidden="true"><i>♡</i><i>♡</i></div>
 <div class="flutter" aria-hidden="true"><i></i><i></i></div>
 <button class="deskBook" data-do="zoomBook" aria-label="كبّري الدفتر وشوفي الرسم">${notebook()}</button>
 <div class="petalFall" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="left:${(i*37+9)%97}%;animation-duration:${4+i%6*.69}s;animation-delay:-${i*.73}s"></i>`).join('')}</div>
 <div class="pins" hidden>${props.map(([key,label,x,y,a,b])=>`<button type="button" aria-label="${label}" class="spot" style="--x:${x}%;--y:${y}%;--a:${a}%;--b:${b}%" data-do="${key}"><i aria-hidden="true">❀</i></button>`).join('')}</div>`
 animateBook(stage.querySelector<HTMLElement>('.folio')!)
 const reset=roomMotion(stage)
 return (scene:number)=>{
   reset()
   const lobby=scene===0
   document.body.classList.toggle('reading',!lobby)
   document.querySelector<HTMLElement>('#atelier')!.inert=!lobby
   document.querySelector<HTMLElement>('.pins')!.hidden=!lobby
   document.querySelector<HTMLElement>('#motion')!.hidden=!lobby
   document.querySelector<HTMLElement>('#home')!.hidden=lobby
 }
}

export const special:Record<string,[string,string,string][]> = {
 house:[
 ['الدبدوب','من حقچ ترتاحين','خلّيت لج مخدّة وردية ودبدوب يحفظ كل حچيچ. اليوم إذا تعبتي، غمّضي عيونچ وخلّي باچر لباچر.'],
 ['المرسم','أصغر مرسم بالدنيا','إلچ وحدچ، بيه كل الألوان اللي تحبّيها. إذا خلصت الورقة، آني أجيب لج دفتر ثاني.'],
 ['البيانو','غرفة الموسيقى','اخترت البيانو لأنّي أتخيّل صوت القلم عالورق يصير أحلى وياه. يلا، نسمعها وإنتِ ترسمين؟'],
 ['المطبخ','استراحة فراولة','آني أسوّي الچاي وإنتِ اختاري أحلى فراولة بالصحن. وهاي المرّة حتى غسل الاستكانات عليّ.']
 ],
 garden:[
 ['شجرة الساكورا','ورد إلچ','لو بيدي أخبّي الربيع بدرج، چان خليت لج من هالورد بتلة لكل يوم تتمنّين بيه شي حلو.'],
 ['الجسر','خطوتين وبس','تعالي نوقف هنانا شويّة. آني أعدّ السمچات، وإنتِ ورّيني شلون أرسم انعكاس الشجرة بالماي.'],
 ['السمچة','سمچة أمنيات','اختاري أمنية صغيرة وخليها تسبح وياها. يوم تتحقّق، تعالي لهنا ودزّي للسمچة بوسة من بعيد.'],
 ['البزونة','سرّ البزونة','هاي طلعت من الغرفة حتى تغفّي بالشمس. گالتلي لا تنسين تفتّشين الدرج اللي جوّه الدفتر.']
 ]
}
const spots:Record<string,number[][]>={house:[[29,44],[69,42],[26,78],[68,77]],garden:[[25,13],[42,41],[34,85],[87,63]]}
export function visit(place:string,part=-1){
 const heading=place==='house'?'بيت الدمى':'حديقة سمسم'
 const cards=special[place]
 return `<h3 lang="ar">${heading}</h3><div class="visit ${place}">${cards.map(([name],i)=>`<button class="pin" type="button" aria-label="${name}" data-visit="${place}" data-part="${i}" style="left:${spots[place][i][0]}%;top:${spots[place][i][1]}%">${part===i?'♥':'❀'}</button>`).join('')}</div>
 <div class="postcard" dir="rtl" lang="ar">${part<0?'لمسي العلامات، بكل زاوية شي إلچ':`<h3>${cards[part][1]}</h3>${cards[part][2]}`}</div>`
}
