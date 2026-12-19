"use client"
import {useEffect,useRef} from "react"

function paint(c:CanvasRenderingContext2D, room:string,t:number,period:string){
 const {sin,cos,PI}=Math
 function glow(x:number,y:number,r:number,alpha:number,color="255,182,94"){
  if((period==="mor"||period==="day")&&color==="255,182,94")return
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,"rgba("+color+","+alpha+")")
  g.addColorStop(1,"rgba("+color+",0)")
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function steam(x:number,y:number,k:number){
  for(let i=0;i<3;i++){
   c.beginPath()
   for(let j=0;j<=30;j++){
    const u=j/30
    c.lineTo(x+k*((i-1)*12+u*(17*sin(t*1.3-u*6+i)+11*cos(t*.9+i)+9*sin(u*12-t))),y-u*120*k)
   }
   const g=c.createLinearGradient(x,y,x,y-120*k)
   g.addColorStop(0,"#fff2d900");g.addColorStop(.27,"#fff2d924");g.addColorStop(1,"#ffecd000")
   c.strokeStyle=g;c.lineWidth=k*(4+i*2);c.stroke()
  }
 }
 function rain(x:number,y:number,w:number,h:number){
  if(period!=="night")return
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
  c.lineWidth=1.15
  for(let i=1;i<95;i++){
   const a=(i*.6180339)%1,b=(i*.3817+i*i*.0923)%1
   const d=(i*i*.157)%1
   const v=(b*(h+48)+t*(i%4?260+d*210:14+d*34))%(h+48)
   const px=x+w*a-v*.06,py=y+v-24
   c.strokeStyle="rgba(202,226,255,"+(.09+d*.23)+")"
   c.beginPath();c.moveTo(px,py);c.lineTo(px+1,py-(i%4?11+d*13:4));c.stroke()
  }
  c.restore()
 }
 function wave(x:number,y:number,width:number,amp:number,rgb:string){
  for(let i=0;i<85;i++){
   const u=i/85,p=t*.23+u*4
   const a=sin(PI*u)*(.4+.5*sin(p*4))
   glow(x+width*u,y+amp*(sin(u*6.28-.7)*.6+a*sin(p*3)),2.8,.25+.24*cos(p*7),rgb)
  }
 }
 if(room==="home"){
  rain(833,0,557,414);rain(703,0,62,500)
  steam(982,626,1)
  wave(1208,542,245,39,"150,242,255")
  for(const [i,[x,y]] of [[733,252],[750,432],[879,465],[1139,412],[1280,323],[1050,363],[1360,357],[910,492],[1072,480]].entries()){
   glow(x,y,14,.24+.21*sin(i*4+t*(.45+i*.08)))
  }
  glow(1484,153,5,.5+.45*sin(t*2.2),"255,84,51")
  glow(1510,387,126,.12+.045*sin(t*1.7))
 }else if(room==="portfolio"){
  rain(300,0,455,423);glow(212,374,65,.26+.1*sin(t*1.1))
 }else if(["about","experience"].includes(room)){
  rain(300,0,164,195)
  c.save();c.translate(288,337);c.scale(1,.21)
  for(let i=0;i<16;i++){
   c.beginPath();c.arc(0,0,42+i*4,t*3.49+i*.04,t*3.49+.61+i*.04)
   c.strokeStyle="rgba(255,217,160,.27)";c.lineWidth=2.5;c.stroke()
  }
  c.restore();glow(525,165,70,.15+.06*sin(t))
 }else if(["tech","ai-lab"].includes(room)){
  const x=399+(t*62)%79
  glow(x,240+17*sin((x-397)*.22),10,.7,"69,223,255")
  glow(245,475,50,.3+.23*sin(t*2.4));glow(274,132,82,.18+.07*sin(t))
 }else if(["projects","github"].includes(room)){
  rain(160,0,405,189);steam(203,458,.77);wave(81,287,414,48,"255,203,103")
  glow(265,265,92,.12+.07*sin(t*1.4))
 }else{
  rain(250,0,374,246);steam(548,334,.66);glow(145,237,84,.25+.1*sin(t))
 }
}

export function Atmosphere({room,paused,period}:{room:string;paused:boolean;period:string}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const canvas=ref.current!,el=canvas.parentElement!,ctx=canvas.getContext("2d")
  if(!ctx||paused)return
  const media=matchMedia("(prefers-reduced-motion:reduce)")
  const photo=el.querySelector("img")
  let frame=0,last=0,scale=1,left=0,top=0
  function resize(){
   const w=el.clientWidth,h=el.clientHeight
   if(!w||!h)return
   const ratio=Math.min(devicePixelRatio,1.35,1550/w)
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
   if(photo){
    const menu=room==="portfolio"
    const [x,y]=getComputedStyle(photo).objectPosition.split(" ").map(v=>parseFloat(v)/100)
    const iw=menu?1536:1672,ih=menu?1024:941
    const box=photo.clientWidth
    scale=Math.max(box/iw,h/ih)
    left=(w-box)+(box-iw*scale)*x+(menu?768*scale:0)
    top=(h-ih*scale)*y
   }else{
    const style=getComputedStyle(el)
    const dim=parseFloat(style.backgroundSize)
    if(!Number.isFinite(dim))return
    scale=dim/1254
    left=style.backgroundPositionX==="100%"?w-dim/2:0
    top=style.backgroundPositionY==="100%"?h-dim/2:0
   }
   ctx!.setTransform(ratio*scale,0,0,ratio*scale,left*ratio,top*ratio)
  }
  function draw(now:number){
   if(now-last>=40){
    last=now
    ctx!.save();ctx!.resetTransform();ctx!.clearRect(0,0,canvas.width,canvas.height);ctx!.restore()
    if(!photo||photo.naturalWidth)paint(ctx!,room,now/1000,period)
   }
   frame=requestAnimationFrame(draw)
  }
  function sync(){
   cancelAnimationFrame(frame);resize()
   if(!document.hidden&&!media.matches)frame=requestAnimationFrame(draw)
  }
  const observer=new ResizeObserver(resize)
  observer.observe(el);media.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);sync()
  return ()=>{cancelAnimationFrame(frame);observer.disconnect();media.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync)}
 },[room,paused,period])
 return <canvas aria-hidden="true" ref={ref} style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}/>
}