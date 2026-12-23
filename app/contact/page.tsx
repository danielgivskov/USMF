import {PageHero} from "../../components/ui";
import {SITE} from "../../lib/site";
export const metadata={title:"Quote for Custom Welding Fort Lauderdale",description:"Request a metal fabrication or custom welding quote in Fort Lauderdale.",alternates:{canonical:"/contact"}};
export default function Page(){return <><PageHero title="Request a quote" text={`Or call ${SITE.phone}.`} img="panels"/>
<form action={`https://formsubmit.co/${SITE.email}`} method="POST" encType="multipart/form-data" className="wrap sec grid gap-5 md:grid-cols-2">
<input type="hidden" name="_subject" value="New quote request"/><input name="_honey" className="hidden" tabIndex={-1}/>
{[["Name","text",true],["Company","text",false],["Phone","tel",true],["Email","email",true]].map(([l,t,r])=><label key={String(l)}>{l}{r?" (required)":""}<input className="field" name={String(l).toLowerCase()} type={String(t)} required={Boolean(r)}/></label>)}
<label className="md:col-span-2">Project type<select name="project_type" className="field">{["Commercial","Industrial","Marine","Structural","Residential","Repair","Other"].map(o=><option key={o}>{o}</option>)}</select></label>
<label className="md:col-span-2">Project description (required)<textarea name="description" rows={6} required className="field"/></label>
<label className="md:col-span-2">Drawings or photos (up to 10 MB)<input type="file" name="attachment" accept=".pdf,.jpg,.jpeg,.png,.dwg,.dxf" className="field"/></label>
<button className="btn bg-blue text-white md:col-span-2">Request a quote</button></form></>}
