// Semsem's version is a warm room. Keep a tiny paper-dust animation only;
// the interactive space dome belongs to Zainab's separate experience.
export function universe(){
 const c=document.querySelector<HTMLCanvasElement>('canvas')!,g=c.getContext('2d')!
 let w=0,h=0,scene=-1,last=0
 const motes=Array.from({length:42},(_,i)=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.4,s:.8+Math.random()*1.4,p:i*.7}))
 function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio,2);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)}
 resize();addEventListener('resize',resize)
 function frame(ms:number){requestAnimationFrame(frame);if(document.hidden||ms-last<32)return;last=ms;g.clearRect(0,0,w,h);if(scene!==0)return;for(const m of motes){m.y=(m.y+(ms/1000)*.001*m.s)%1;const x=m.x*w+Math.sin(ms*.0005+m.p)*8,y=m.y*h;g.globalAlpha=.18+.12*Math.sin(ms*.001+m.p);g.fillStyle='#fff4d6';g.beginPath();g.arc(x,y,m.r,0,Math.PI*2);g.fill()}}
 requestAnimationFrame(frame)
 return (s:number)=>{scene=s}
}
