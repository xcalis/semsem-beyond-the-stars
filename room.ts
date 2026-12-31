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
${locked?'':'<button data-do="objects">أغراض الغرفة</button>'}
<button data-do="rain" aria-pressed="false">المطر</button>
${locked?'<button class="listen" data-do="listen">♫ شغّلي الصوت</button>':''}
</div>`

export const roomMarkup=()=>`<div class="greeting" lang="ar" dir="rtl"><h1>كل عام وإنتِ بخير يا سمسم</h1><p>لمسي الوردات، بكل زاوية مخبّي لج شي</p></div>${actions(false)}`

export function createRoom(){
 const stage=document.querySelector<HTMLElement>('#stage')!
 stage.innerHTML=`
 <div class="breeze" aria-hidden="true"></div>
 <div class="weatherPane" aria-hidden="true"></div>
 <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
 <div class="shimmer" aria-hidden="true"></div>
 <div class="calSheet" aria-hidden="true"></div>
 <div class="seal" aria-hidden="true"><i>♥</i></div>
 <div class="pencils" aria-hidden="true"><i></i><i></i></div>
 <div class="purr" aria-hidden="true"><i>♡</i><i>♡</i></div>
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
export function kitten(){
 return `<div class="playMat"><svg class="kitty" viewBox="0 0 200 180" aria-hidden="true">
 <g stroke="#814527" stroke-width="3" fill="#efaa60" stroke-linecap="round" stroke-linejoin="round">
 <path class="tail" d="M123 150Q190 177 174 111Q168 95 161 113Q173 146 126 132Z"/>
 <ellipse cx="96" cy="120" rx="49" ry="41"/><ellipse cx="96" cy="128" rx="31" ry="32" fill="#fff4dd"/>
 <path d="M40 64L38 12Q44 7 76 33Q103 26 122 34Q147 13 158 14L151 65C179 132 16 134 40 64Z"/>
 <path fill="#f5998e" d="M47 47L46 23L65 37M131 38L149 23L145 47"/>
 <path fill="#fff7e9" stroke="none" d="M96 45Q97 70 68 84Q55 108 97 112Q140 103 124 86Q104 72 96 45"/>
 <g class="blinking" fill="#4e3b2c"><ellipse cx="70" cy="69" rx="8" ry="10"/><ellipse cx="124" cy="69" rx="8" ry="10"/><path stroke="white" stroke-width="5" d="M68 65h1M122 65h1"/></g>
 <path d="M91 83h10l-5 5Z" fill="#ed8c87"/><path d="M96 88q-5 10-11 3m11-3q5 10 11 3M56 82L21 77M55 89L25 94M137 82L173 77M137 90L170 95" fill="none"/>
 <ellipse cx="67" cy="154" rx="18" ry="11" fill="#fff6df"/><ellipse class="paw" cx="128" cy="149" rx="18" ry="12" fill="#fff6df"/>
 </g></svg><button id="yarn" aria-label="كرة الخيط" data-do="yarn">🧶</button></div><div id="gameHint" dir="rtl" lang="ar">لمسي كرة الخيط ٣ مرّات حتى تلگى البزونة السرّ</div>`
}
