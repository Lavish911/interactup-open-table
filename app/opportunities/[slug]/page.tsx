import {notFound} from 'next/navigation'
import Link from 'next/link'
import {connection} from 'next/server'
import {ArrowLeft} from 'lucide-react'
import {Action,Kicker,Contact,External} from '@/components/Common'
import {Badge} from '@/components/Listing'
import {lookup,nowMs,reviewed,dateText,status,detail} from '@/lib/discovery'
import {sources,checked} from '@/lib/content'
import {meta} from '@/lib/site'

type Props={params:Promise<{slug:string}>}

export async function generateMetadata({params}:Props){
 const i=lookup((await params).slug)
 if(!i)notFound()
 return meta(i.title,i.summary,detail(i))
}

export default async function Opportunity({params}:Props){
 await connection()
 const i=lookup((await params).slug)
 if(!i)notFound()
 const now=nowMs()
 const valid=reviewed(now)
 const itemStatus=status(i,now)
 const past=itemStatus==='past'

 return (
  <div className="wrap band detail">
   <nav aria-label="Breadcrumb" className="breadcrumb">
    <Link className="inline-link" href="/">Home</Link>
    <span aria-hidden="true"> / </span>
    <Link className="inline-link" href="/opportunities">Opportunities</Link>
    <span aria-hidden="true"> / </span>
    <span aria-current="page">{i.title}</span>
   </nav>
   <Link className="inline-link mb-6" href="/opportunities"><ArrowLeft size={17} aria-hidden="true"/> All opportunities</Link>
   <Kicker>{i.goal} · {i.kind}</Kicker>
   <h1>{i.title}</h1>
   <p className="lead">{i.summary}</p>
   <div className="split">
    <section>
     <h2>What to expect</h2>
     <dl>
      {Object.entries({
       'Who it’s for':i.audience,
       Commitment:i.commitment,
       Cost:i.cost,
       ...(i.when&&i.cutoff?{[i.when]:dateText(i.cutoff)}:{})
      }).map(([label,text])=>(
       <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
      ))}
     </dl>
     <p className="small">Source checked · {dateText(checked)}</p>
     <External href={i.source}>
      {past&&i.cutoff
       ?'View historical Unstop listing (reference only)'
       :i.cutoff
        ?'View the Unstop listing'
        :'Read the InteractUp source'}
     </External>
     {i.conflict&&(
      <p className="small conflict-note">
       Note: The Unstop registration banner showed a later date than the scheduled session window; treat the listing as historical context only.
      </p>
     )}
    </section>

    <section className={'panel'+(past?' is-past':'')}>
     <div className="panel-head">
      <Badge item={i} now={now}/>
      <span className="eyebrow">
       {past?'Archived reference':itemStatus==='check'?'Provider confirmation needed':'Ongoing programme'}
      </span>
     </div>
     <h2>{past?'Looking ahead':'Before you start'}</h2>
     <p>{i.note}</p>

     {i.form&&valid&&!past&&(
      <>
       <p className="small">Google Forms · Confirm availability and review the information requested before sharing your details. Source checked {dateText(checked)}.</p>
       <External button href={sources[i.form]}>
        {i.form==='pro'?'View general professional form':i.form==='mind'?'View peer-learning form':'View fluency application on Google Forms'}
       </External>
       {i.form==='pro'&&(
        <div className="mt-4">
         <External href={sources.mba}>MBA / PGDM graduates only (specialist form)</External>
        </div>
       )}
      </>
     )}

     {i.form&&!valid&&(
      <div className="mt-4">
       <External href={sources.home}>Check current forms with InteractUp</External>
      </div>
     )}

     {itemStatus==='check'&&!i.form&&!i.chat&&(
      <>
       <p className="small">Unstop · Confirm active eligibility and intake status on the provider page. Source checked {dateText(checked)}.</p>
       <External button href={i.source}>Check details on Unstop</External>
      </>
     )}

     {i.chat&&<div className="mt-4"><Contact valid={valid} label={i.chat}/></div>}

     <div className="mt-6 actions">
      <Action variant="outline" href={i.related}>{i.relatedText}</Action>
     </div>
    </section>
   </div>
  </div>
 )
}
