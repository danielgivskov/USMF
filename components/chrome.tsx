"use client";
import Link from "next/link";
import {useEffect,useState,ReactNode} from "react";
import {MotionConfig} from "framer-motion";
import {Menu,X,ArrowUp} from "lucide-react";
import {NAV,SITE} from "../lib/site";
export default function Chrome({children}:{children:ReactNode}){const [open,set]=useState(false),[down,setDown]=useState(false);
useEffect(()=>{const f=()=>setDown(scrollY>600);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
return <MotionConfig reducedMotion="user"><a href="#main" className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:fixed">Skip to content</a>
<header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-char/70 text-white backdrop-blur-xl"><nav aria-label="Main" className="wrap flex flex-wrap items-center justify-between py-4"><Link href="/" className="text-lg font-bold">{SITE.name}</Link>
<button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button>
<ul className={`${open?"block":"hidden"} w-full lg:flex lg:w-auto lg:gap-8`}>{NAV.map(([t,h])=><li key={h}><Link className="block py-2 hover:text-arc" href={h} onClick={()=>set(false)}>{t}</Link></li>)}</ul></nav></header>
<main id="main">{children}</main>
<div className="fixed bottom-4 right-4 z-30 flex gap-2">{down&&<button aria-label="Back to top" onClick={()=>scrollTo({top:0})} className="border border-steel bg-char p-4 text-white"><ArrowUp/></button>}<Link href="/contact" className="btn bg-blue text-white shadow-xl">Request a quote</Link></div></MotionConfig>}
