export function music(){
 const get=(s:string)=>document.querySelector<HTMLElement>(s)!
 const panel=get('#mixer'),sound=get('#sound'),play=get('#play'),mute=get('#mute'),slider=get('input') as HTMLInputElement
 const ctx=new AudioContext(),gain=ctx.createGain()
 gain.gain.value=0
 gain.connect(ctx.destination)
 let source:AudioBufferSourceNode|undefined,muted=false,wanted=true,loading=false
 let timer=0
 function update(){
   const on=!!source&&wanted&&ctx.state==='running'
   play.textContent=on?'Pause':'Play'
   mute.textContent=muted?'Unmute':'Mute'
   sound.classList.toggle('on',on&&!muted)
   get('#sound span').textContent=on&&!muted?'Sound on':'Sound off'
   gain.gain.setTargetAtTime(on&&!muted?Number(slider.value)/100:0,ctx.currentTime,.12)
   document.body.classList.toggle('silent',!on)
 }
 async function start(){
   clearTimeout(timer)
   wanted=true
   void ctx.resume().catch(update)
   if(!source&&!loading){
     loading=true
     try{
       const buffer=await ctx.decodeAudioData(await (await fetch('./stars.mp3')).arrayBuffer())
       source=ctx.createBufferSource()
       source.buffer=buffer
       source.loop=true
       source.connect(gain)
       source.start()
       get('#mixer small').textContent=''
     }catch{get('#mixer small').textContent='Tap Play to retry'}
     finally{loading=false}
   }
   update()
 }
 ctx.onstatechange=update
 document.addEventListener('touchend',e=>{
   if(wanted&&ctx.state!=='running'&&!(e.target as Element).closest('#mixer,#sound'))void start()
 },{passive:true})
 document.addEventListener('click',e=>{
   const t=e.target as Element
   if(!t.closest('#mixer,#sound')){
     panel.hidden=true
     sound.setAttribute('aria-expanded','false')
     if(wanted&&(!source||ctx.state!=='running'))void start()
   }
 })
 sound.onclick=()=>{
   panel.hidden=!panel.hidden
   sound.setAttribute('aria-expanded',String(!panel.hidden))
   if(wanted&&ctx.state!=='running')void start()
 }
 play.onclick=()=>{
   if(play.textContent==='Play'){muted=false;void start()}
   else{wanted=false;update();timer=window.setTimeout(()=>{void ctx.suspend()},430)}
 }
 slider.oninput=()=>{muted=+slider.value===0;update()}
 mute.onclick=()=>{muted=!muted;if(!muted&&!+slider.value)slider.value='55';update()}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.hidden=true;sound.setAttribute('aria-expanded','false')}})
 void start()
 return {start, finale(active:boolean){source?.playbackRate.setTargetAtTime(active ? .84 : 1,ctx.currentTime,.8)}}
}
