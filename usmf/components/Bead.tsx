"use client";
import {useScroll,useMotionValueEvent,useReducedMotion} from "framer-motion";
import {useCallback,useEffect,useRef} from "react";
const tint=["#c9a24b","#b5652e","#8a3f7a","#3f5fae","#4b9bb0"];
export default function Bead(){const wrap=useRef<HTMLElement>(null),cv=useRef<HTMLCanvasElement>(null),still=useReducedMotion();
const {scrollYProgress}=useScroll({target:wrap,offset:["start start","end end"]});
const draw=useCallback((p:number)=>{const c=cv.current;if(!c)return;const x=c.getContext("2d")!,w=c.offsetWidth,h=c.offsetHeight,d=Math.min(devicePixelRatio,2);c.width=w*d;c.height=h*d;x.scale(d,d);
x.fillStyle="#2e3338";x.fillRect(0,0,w,h);x.fillStyle="#08090a";x.fillRect(0,h/2-1,w,2);
const r=Math.min(h*.11,34),s=w*.07,end=s+w*.86*p,y=h/2;
const g=x.createLinearGradient(0,y-r*2.6,0,y+r*2.6);["#3f5fae00","#3f5fae","#8a3f7a","#c9a24b","#e8dcc0","#c9a24b","#8a3f7a","#3f5fae","#3f5fae00"].forEach((k,i)=>g.addColorStop(i/8,k));
x.globalAlpha=.55;x.fillStyle=g;x.fillRect(s,y-r*2.6,end-s,r*5.2);x.globalAlpha=1;
for(let i=0,cx=s;cx<end;i++,cx+=r*.5){const f=x.createRadialGradient(cx+r*.3,y-r*.3,1,cx,y,r);f.addColorStop(0,"#e9edf0");f.addColorStop(.6,tint[Math.floor(i/5)%5]);f.addColorStop(1,"#3a3836");x.fillStyle=f;x.beginPath();x.arc(cx,y,r,0,7);x.fill();x.strokeStyle="#ffffff70";x.stroke()}
if(p>0&&p<.99){const a=x.createRadialGradient(end,y,0,end,y,r*4);a.addColorStop(0,"#fff");a.addColorStop(.15,"#bfe0ffdd");a.addColorStop(1,"#2563a800");x.fillStyle=a;x.fillRect(end-r*4,y-r*4,r*8,r*8)}},[]);
useMotionValueEvent(scrollYProgress,"change",v=>{if(!still)draw(v)});
useEffect(()=>{const f=()=>draw(still?1:scrollYProgress.get());f();addEventListener("resize",f);return()=>removeEventListener("resize",f)},[still,draw,scrollYProgress]);
return <section ref={wrap} className={`bg-char text-white ${still?"":"h-[240vh]"}`}><div className="sticky top-0 flex h-screen flex-col justify-center"><div className="wrap"><h2 className="h2">Watch a TIG bead go down</h2></div><canvas ref={cv} role="img" aria-label="Animation of a TIG weld bead forming along a joint" className="h-64 w-full md:h-80"/><p className="wrap mt-8 text-steel">Scroll to run the torch.</p></div></section>}
