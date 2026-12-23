import "./globals.css";
import type {Metadata} from "next";
import {Archivo} from "next/font/google";
import Link from "next/link";
import Chrome from "../components/chrome";
import {SITE,NAV,AREAS,SERVICES} from "../lib/site";
const font=Archivo({subsets:["latin"],axes:["wdth"],variable:"--font"});
export const metadata:Metadata={metadataBase:new URL(SITE.url),title:{default:"Fort Lauderdale Metal Fabrication | US Metal Fabricators",template:"%s | US Metal Fabricators"},description:"Custom metal fabrication in Fort Lauderdale: steel fabrication, welding and industrial metalwork across South Florida.",openGraph:{siteName:SITE.name,type:"website"}};
const ld={"@context":"https://schema.org","@type":"LocalBusiness",name:SITE.name,url:SITE.url,telephone:SITE.tel,email:SITE.email,address:{"@type":"PostalAddress",addressLocality:SITE.city,addressRegion:"FL",addressCountry:"US"},areaServed:AREAS,makesOffer:SERVICES.map(([name])=>({"@type":"Offer",itemOffered:{"@type":"Service",name}}))};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={font.variable}><body>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/><Chrome>{children}</Chrome>
<footer className="border-t border-white/10 bg-char pb-28 pt-16 text-steel"><div className="wrap grid gap-10 md:grid-cols-4"><address className="not-italic"><b className="text-white">{SITE.name}</b><br/>{SITE.city}, Florida<br/><a href={`tel:${SITE.tel}`}>{SITE.phone}</a><br/><a href={`mailto:${SITE.email}`}>{SITE.email}</a></address>
<ul>{NAV.map(([t,h])=><li key={h}><Link href={h}>{t}</Link></li>)}{SITE.social.map(([t,h])=><li key={t}><a href={h}>{t}</a></li>)}</ul>
<div><b className="text-white">Service areas</b><ul>{AREAS.map(a=><li key={a}>{a}</li>)}</ul></div>
<iframe title="Map of Dania Beach, Florida" loading="lazy" className="h-48 w-full grayscale" src="https://www.google.com/maps?q=Dania+Beach,+FL&output=embed"/></div></footer></body></html>}
