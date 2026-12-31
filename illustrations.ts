import {drawings} from './gallery'
// Pen studies in a 240 × 180 sketchbook.
const botanical=[
 'M118 174 C129 129 101 109 119 75',
 'M119 147 Q112 119 67 112 Q80 147 119 147 Q93 123 73 116',
 'M119 128 Q142 94 186 90 Q169 125 119 128 Q145 109 174 96',
 'M118 86 Q88 79 84 53 Q69 34 91 37 C88 12 108 19 119 16 C148 4 161 24 157 36 Q180 34 158 62 Q144 84 118 86',
 'M95 39 C85 24 120 19 138 31 Q155 40 132 50 C115 59 95 43 109 34 C120 27 137 40 124 43 Q111 45 118 38',
 'M85 39 C107 36 99 54 129 57 Q146 60 151 72 M156 35 C145 53 109 45 103 80',
 'M82 48 Q117 61 116 85 Q125 65 162 52 M118 86 Q144 80 145 66',
 'M118 88 Q93 92 86 74 Q103 86 117 84 Q134 88 157 74 Q147 92 118 88',
 'M119 113 Q99 96 82 101 M138 123 Q147 115 155 113 M152 119 L164 105 M88 134 L96 133 L93 123',
 'M70 87 L70 64 M60 75 H80 M178 44 V20 M168 32 H188'
]
const wing=[
 'M119 73 C78 12 13 1 23 38 C34 79 55 96 89 93 C44 101 52 156 78 145 C98 137 113 118 119 92',
 'M117 80 C86 49 60 39 32 28 Q70 89 117 88 Q90 96 68 131 Q109 121 117 91',
 'M113 83 Q75 76 57 52 M103 86 Q79 85 64 72 M93 99 Q77 108 70 122',
 'M62 39 C51 32 59 26 68 34 C78 43 70 44 62 39 M80 55 Q72 39 88 50 Q96 62 80 55',
 'M81 127 C72 135 83 140 89 131 C95 121 88 121 81 127'
]
const butterfly=['M120 127 Q112 95 119 70 Q125 61 121 80 Q126 102 120 127 M119 71 Q110 46 93 43 M121 71 Q133 45 147 44',...wing,...wing]
const moon=[
 'M132 21 C57 43 93 147 171 112 A62 62 0 1 1 132 21',
 'M141 30 Q143 66 169 68 Q145 71 141 99 Q138 70 113 68 Q139 66 141 30',
 'M89 74 C-32 133 66 140 162 95 C233 62 211 36 162 54',
 'M65 34 L69 45 L78 48 L69 50 L65 62 L62 51 L51 48 L62 45 Z',
 'M178 115 L180 125 L189 128 L180 130 L178 141 L175 130 L166 128 L175 125 Z'
]
const birds=[
 'M118 124 Q88 100 60 99 Q39 95 18 68 Q53 83 67 78 C49 64 36 44 33 20 Q51 48 85 52 Q114 59 118 88',
 'M118 88 C128 57 146 74 151 80 L162 85 L150 88 C143 122 121 127 105 131 L51 157 L71 136 L43 141 L96 113',
 'M111 89 Q85 74 59 66 M117 101 Q93 86 80 87 M130 98 Q123 106 116 104',
 'M155 82 Q191 93 212 64 M183 81 Q169 60 195 52 Q192 67 183 81 M195 78 Q219 89 227 73 Q211 71 195 78',
 'M140 83 a2 2 0 1 0 .1 0'
]
const heart=[
 'M120 151 C95 132 22 82 52 41 C77 6 112 38 120 59 C137 17 180 15 193 56 C207 98 133 142 120 151',
 'M60 69 Q52 34 85 34 M126 143 Q172 110 184 82',
 'M19 112 C86 121 165 40 218 54 M201 42 L219 54 L204 68 M30 111 L15 99 M40 111 L27 123',
 'M119 10 V33 M108 21 H130 M185 122 V147 M175 134 H196'
]
const flower=[
 'M121 165 Q92 128 114 76 M110 139 Q79 140 57 114 Q95 115 110 139 M107 116 Q137 94 170 108 Q130 131 107 116',
 'M105 59 C79 14 124 5 117 52 C139 7 165 39 126 59 C182 43 174 84 128 70 C169 103 132 119 118 78 C117 120 76 105 106 76 C65 99 54 54 100 63 C50 48 89 19 105 59',
 'M102 64 A12 12 0 1 1 126 64 A12 12 0 1 1 102 64 M110 64 Q118 56 119 65 Q115 73 110 64'
]
const quill=[
 'M48 164 Q84 101 183 22',
 'M68 133 C92 65 128 21 202 12 Q196 50 165 70 L146 74 L159 78 Q127 114 74 123',
 'M86 99 L101 68 M97 92 L116 48 M114 70 L129 39 M130 59 L146 30 M101 97 L135 83 M122 76 L166 51 M153 51 L184 33',
 'M46 165 Q128 137 114 157 Q107 171 159 150 Q181 143 207 149'
]
export const art={...drawings,rose:botanical,moon,birds,butterfly,heart,flower,quill}
export type Sketch=keyof typeof art
export function sketch(name:Sketch,extra=''){
 return `<svg data-art="${name}" class="sketch ${extra}" aria-hidden="true" viewBox="0 0 240 180" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">`+
 art[name].map((d,i)=>`<path d="${d}" ${name==='butterfly'&&i>5?'transform="translate(240 0) scale(-1 1)"':''}/>`).join('')+
 '<g class="pen"><circle r="3" fill="#fff6d4"/><path d="M0 0 L3 -11 L38 -46 Q44 -49 46 -39 L11 -4 Z" fill="#462d50"/><path d="M0 0 L3 -11 L11 -4 Z M5 -13 L13 -6 M8 -16 L16 -9 M35 -42 L43 -35 M13 -13 L38 -38" fill="#ffdc9f"/></g></svg>'
}
export function draw(parent:ParentNode){
 parent.querySelectorAll<SVGSVGElement>('svg[data-art]').forEach(svg=>{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const pen=svg.querySelector<SVGGElement>('.pen')!
   const lines=[...svg.querySelectorAll<SVGPathElement>(':scope > path')]
   const lengths=lines.map(l=>l.getTotalLength())
   const total=lengths.reduce((a,b)=>a+b,0)
   const start=performance.now()+350
   const duration=Math.min(5100,1800+total*1.24)
   let i=0,done=0
   lines.forEach((p,j)=>{p.style.strokeDasharray=String(lengths[j]+1);p.style.strokeDashoffset=String(lengths[j]+1)})
   function step(now:number){
     if(!svg.isConnected)return
     if(now<start){requestAnimationFrame(step);return}
     const elapsed=(now-start)/duration
     const distance=total*(elapsed-.03*Math.sin(elapsed*Math.PI*4))
     while(i<lines.length&&distance>=done+lengths[i]){
       lines[i].style.strokeDashoffset='0'
       done+=lengths[i++]
     }
     if(i>=lines.length){pen.style.opacity='0';svg.classList.add('finished');return}
     const p=lines[i],point=p.getPointAtLength(distance-done)
     p.style.strokeDashoffset=String(lengths[i]-distance+done)
     pen.setAttribute('transform',`translate(${p.hasAttribute('transform')?240-point.x:point.x} ${point.y})`)
     pen.style.opacity='1'
     requestAnimationFrame(step)
   }
   requestAnimationFrame(step)
 })
}
