import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import {connection} from 'next/server'
import {Action,External,Kicker} from '@/components/Common'
import PartnerEnquiry from '@/components/PartnerEnquiry'
import {checked,number,sources} from '@/lib/content'
import {dateText,nowMs,reviewed,type Params} from '@/lib/discovery'
import {buildEnquiryDraft,collegeFormats,resolvePartnerFormat,type CollegeFormat} from '@/lib/partners'
import {meta} from '@/lib/site'

export const metadata=meta(
 'For colleges',
 'Compare a campus chapter, the New Delhi immersion programme and a proposed discussion workshop, then prepare a structured faculty enquiry.',
 '/colleges'
)

const checklist=[
 ['Expected learning outcome','What speaking, collaboration or research habit students should practise.'],
 ['Cohort size and mix','Approximate student count, year group and whether entry is open or nominated.'],
 ['Faculty time and role','Who attends, coordinates room bookings or reviews student submissions.'],
 ['Preferred month and timetable','Exam windows, term dates and preferred session length.'],
 ['Venue and accessibility','On-campus room setup, online backup and step-free / caption access.'],
 ['Safety and inclusion','Safeguarding rules, supervision boundaries and participation without hidden fees.'],
 ['Cost and cancellation','Total fee structure, what InteractUp covers and cancellation notice terms.'],
 ['Ownership of student work','Who retains rights to slides, briefs or projects created during the activity.']
] as const

export default async function CollegesPage({searchParams}:{searchParams:Promise<Params>}){
 await connection()
 const now=nowMs()
 const valid=reviewed(now)
 const params=await searchParams
 const initialFormat=resolvePartnerFormat('college',params.format) as CollegeFormat
 const fallbackDraft=buildEnquiryDraft('college',initialFormat)

 return (
  <>
   <div className="wrap band">
    <Kicker>For colleges and faculty</Kicker>
    <h1>What could your students practise together?</h1>
    <p className="lead">
     Explore a campus chapter, review the New Delhi immersion programme or ask about a discussion built around your students’ goals.
    </p>
    <div className="actions mt-6">
     <Action href="#enquiry">Prepare a college enquiry</Action>
     <External href={sources.immersion}>View the Delhi programme (InteractUp)</External>
    </div>
    <div className="partner-strip" aria-label="College journey overview">
     <span>Campus chapter (published)</span>
     <span>New Delhi immersion (published)</span>
     <span>Discussion pilot (proposed)</span>
     <span>Printable faculty checklist</span>
    </div>
    <p className="small mt-4">
     InteractUp must confirm dates, fees, capacity and institutional terms. Source checked {dateText(checked)}.
    </p>
   </div>

   <section className="mint">
    <div className="wrap band">
     <Kicker>Compare formats</Kicker>
     <h2>Three ways a campus can start</h2>
     <p className="lead">Published InteractUp offers are separated clearly from proposed workshop ideas.</p>
     <div className="compare-grid">
      {collegeFormats.map(item=>(
       <article key={item.key} className="compare-card">
        <div>
         <span className={'badge '+(item.status==='Published offer'?'programme':'check')}>{item.status}</span>
         <h3>{item.label.replace(/\s*\(.*\)$/,'')}</h3>
         <p>{item.summary}</p>
         {item.key==='immersion'&&(
          <div className="mt-3">
           <p className="small">Costs and itinerary are set on InteractUp’s Delhi estimator. Indicative figures are not carried across to other formats.</p>
           <External href={sources.immersion}>InteractUp’s Delhi estimator</External>
          </div>
         )}
         {item.key==='chapter'&&(
          <div className="mt-3">
           <p className="small">Published categories appear on InteractUp’s site; campus availability needs confirmation.</p>
           <External href={sources.home}>Public chapter overview</External>
          </div>
         )}
         {item.key==='discussion'&&(
          <div className="mt-3">
           <p className="small">Proposed pilot inspired by InteractUp’s speaking work.</p>
           <Link className="inline-link" href="/switch-sides">Try the Switch Sides sample</Link>
          </div>
         )}
        </div>
        <div className="mt-4">
         <Link className="inline-link" href={`/colleges?format=${item.key}#enquiry`}>
          Select this format in enquiry
         </Link>
        </div>
       </article>
      ))}
     </div>
    </div>
   </section>

   <section className="wrap band ruled">
    <Kicker>Student activity</Kicker>
    <h2>What students might do</h2>
    <p>These examples illustrate formats InteractUp has listed or inspired — availability depends on current intake and college planning.</p>
    <ul className="rows">
     <li>
      <Link href="/switch-sides">
       <div><span className="badge programme">Proposed sample</span></div>
       <div>
        <h3>Facilitate opposing views</h3>
        <p>Take turns defending a campus proposal and testing its strongest objection in Switch Sides.</p>
       </div>
       <ArrowRight className="row-arrow" aria-hidden="true"/>
      </Link>
     </li>
     <li>
      <Link href="/opportunities/committee-selection">
       <div><span className="badge past">Past stage · Ended 12 Dec 2026</span></div>
       <div>
        <h3>Take a committee responsibility</h3>
        <p>Inspect how National Core Committee selection structured student volunteer pitches and responsibilities.</p>
       </div>
       <ArrowRight className="row-arrow" aria-hidden="true"/>
      </Link>
     </li>
     <li>
      <Link href="/opportunities/startup-launchpad">
       <div><span className="badge programme">Ongoing format</span></div>
       <div>
        <h3>Test an assumption with peers</h3>
        <p>Review Startup Launchpad to see how student founders frame early ideas for peer feedback.</p>
       </div>
       <ArrowRight className="row-arrow" aria-hidden="true"/>
      </Link>
     </li>
    </ul>
   </section>

   <section className="wrap band ruled">
    <Kicker>Evidence and limits · Checked {dateText(checked)}</Kicker>
    <h2>What is verified and what stays open</h2>
    <div className="split">
     <article>
      <h3>Reported speaking activity</h3>
      <p>InteractUp’s results post reports TurnCoat and MockPress formats where participants respond under pressure.</p>
      <External href={sources.speak}>Read the activity report on LinkedIn</External>
     </article>
     <article>
      <h3>Delhi immersion structure</h3>
      <p>The published immersion page outlines intended learning modules, stakeholders and starting assumptions for New Delhi visits.</p>
      <External href={sources.immersion}>Check programme details and costs</External>
     </article>
    </div>
    <p className="small mt-6">
     Neither source establishes an existing college partnership, verified campus count or guaranteed academic outcome.
    </p>
   </section>

   <section className="mint">
    <div className="wrap band">
     <Kicker>Faculty preparation</Kicker>
     <h2>Questions to settle before confirming</h2>
     <p className="lead">Print this page directly from your browser (<kbd>Ctrl</kbd>+<kbd>P</kbd> / <kbd>Cmd</kbd>+<kbd>P</kbd>) to share questions with an academic committee.</p>
     <dl className="checklist-grid">
      {checklist.map(([term,desc],idx)=>(
       <div key={term}>
        <dt><span className="checklist-num">0{idx+1}</span>{term}</dt>
        <dd>{desc}</dd>
       </div>
      ))}
     </dl>
    </div>
   </section>

   <section id="enquiry" className="wrap band">
    <Kicker>Campus memo desk</Kicker>
    <h2>Draft a faculty note for InteractUp</h2>
    <p className="lead">
     Select a format and add optional context below. Your note stays on this device until you copy and paste it yourself.
    </p>
    <div className="js-only mt-6">
     <PartnerEnquiry key={initialFormat} audience="college" initialFormat={initialFormat} valid={valid}/>
    </div>
    <noscript>
     <div className="panel mt-6">
      <p className="eyebrow">Base enquiry text (script disabled)</p>
      <pre className="draft-static">{fallbackDraft}</pre>
      <p className="small mt-4">Copy this text and send it via {valid?`WhatsApp (${number}) at ${sources.wa}`:`InteractUp’s official site (${sources.home})`}. Nothing is sent from this page.</p>
     </div>
    </noscript>
   </section>
  </>
 )
}
