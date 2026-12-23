"use client";
import {motion,useScroll,useTransform,useReducedMotion} from "framer-motion";
import {useEffect,useRef} from "react";
import {Buttons,photo} from "./ui";
export default function Hero(){const ref=useRef<HTMLCanvasElement>(null),still=useReducedMotion(),{scrollY}=useScroll(),y=useTransform(scrollY,[0,800],[0,still?0:160]);
useEffect(()=>{const c=ref.current;if(!c||still)return;const x=c.getContext("2d")!;let id=0;let p:number[][]=[];
const size=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight};size();addEventListener("resize",size);
const draw=()=>{id=requestAnimationFrame(draw);if(window.scrollY>c.height)return;x.clearRect(0,0,c.width,c.height);
for(let i=0;i<4;i++)p.push([c.width*.75,c.height*.62,(Math.random()-.65)*11,-Math.random()*9,1]);
p=p.filter(s=>s[4]>0);for(const s of p){x.strokeStyle=`rgba(255,${150+s[4]*100},80,${s[4]})`;x.beginPath();x.moveTo(s[0],s[1]);s[0]+=s[2];s[1]+=s[3];s[3]+=.22;s[4]-=.014;x.lineTo(s[0],s[1]);x.stroke()}};draw();
return()=>{cancelAnimationFrame(id);removeEventListener("resize",size)}},[still]);
return <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-char text-white"><motion.div style={{y,...photo("hero")}} className="absolute inset-0"/><canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full"/>
<div className="wrap relative w-full pb-28"><h1 className="max-w-5xl text-5xl leading-[.95] md:text-8xl">Precision Metal Fabrication Built to Last.</h1><p className="mt-6 max-w-xl text-lg text-neutral-200">Serving Fort Lauderdale, Miami, Palm Beach, and all of South Florida.</p><Buttons/></div></section>}
