import Link from 'next/link'
import {connection} from 'next/server'
import {Action,External,Kicker} from '@/components/Common'
import PartnerEnquiry from '@/components/PartnerEnquiry'
import {checked,number,sources} from '@/lib/content'
import {dateText,nowMs,reviewed,type Params} from '@/lib/discovery'
import {brandFormats,buildEnquiryDraft,resolvePartnerFormat,type BrandFormat} from '@/lib/partners'
import {meta} from '@/lib/site'

export const metadata=meta(
 'For brands',
 'Explore a student case challenge, supervised field project or access sponsorship conversation with clear participant benefit and honest limits.',
 '/brands'
)

export default async function BrandsPage({searchParams}:{searchParams:Promise<Params>}){
 await connection()
 const now=nowMs()
 const valid=reviewed(now)
 const params=await searchParams
 const initialFormat=resolvePartnerFormat('brand',params.format) as BrandFormat
 const fallbackDraft=buildEnquiryDraft('brand',initialFormat)

 return (
  <>
   <div className="wrap band">
    <Kicker>For brands, employers and sponsors</Kicker>
    <h1>What problem could students help you explore?</h1>
    <p className="lead">
     InteractUp describes work with student groups on challenges, campus activities and research. Start with the learning opportunity and the question your team wants to investigate.
    </p>
    <div className="actions mt-6">
     <Action href="#enquiry">Prepare a brand enquiry</Action>
     <Link className="inline-link" href="/opportunities/valuation-vanguard">
      See an example brief (Valuation Vanguard)
     </Link>
    </div>
    <div className="partner-strip" aria-label="Brand collaboration overview">
     <span>Clear student learning benefit</span>
     <span>Scoped challenge or field project</span>
     <span>Direct terms agreed with InteractUp</span>
     <span>Transparent output &amp; reporting</span>
    </div>
    <p className="small mt-4">
     Valuation Vanguard is linked solely as a company-analysis learning example — it implies no commercial sponsor relationship. No fixed sponsorship tiers or participant data sales apply. Source checked {dateText(checked)}.
    </p>
   </div>

   <section className="mint">
    <div className="wrap band">
     <Kicker>Collaboration scope</Kicker>
     <h2>Compare collaboration formats</h2>
     <p className="lead">
      InteractUp’s public site advertises challenge and field-project categories. Specific briefs, sponsorship terms and deliverables require direct agreement.
     </p>

     <div className="scope-ledger">
      {brandFormats.map(item=>(
       <article key={item.key} className={'ledger-row'+(item.status==='Proposed conversation'?' is-proposed':'')}>
        <div>
         <span className={'badge '+(item.status==='Published category'?'programme':'check')}>{item.status}</span>
         <h3>{item.label.replace(/\s*\(.*\)$/,'')}</h3>
         <Link className="inline-link" href={`/brands?format=${item.key}#enquiry`}>
          Select this format in enquiry
         </Link>
        </div>
        <div>
         <p className="ledger-col-label">Published basis</p>
         <p>
          {item.key==='challenge'
           ?'InteractUp lists managed competitions and structured case challenges on its public site.'
           :item.key==='project'
            ?'InteractUp lists market research, campus awareness and past audit categories.'
            :'The Nexus hackathon brief invites partner-relevant ideas; no verified sponsorship tiers or fixed fees were published.'}
         </p>
        </div>
        <div>
         <p className="ledger-col-label">Proposed conversation</p>
         <p>{item.summary}</p>
        </div>
       </article>
      ))}
     </div>
    </div>
   </section>

   <section className="wrap band ruled">
    <Kicker>Proposed output &amp; safeguards</Kicker>
    <h2>Responsible reporting and clear limits</h2>
    <div className="split">
     <article className="deliverable-mockup">
      <p className="eyebrow">Proposed output example</p>
      <h3>Structured presentation with mentor review</h3>
      <p>
       For a scoped challenge, a partner team and InteractUp might structure the student experience into three clear stages:
      </p>
      <div className="deliverable-steps">
       <div className="deliverable-step">
        <strong>01 · Brief</strong>
        <span>One bounded question and evaluation rubric</span>
       </div>
       <div className="deliverable-step">
        <strong>02 · Work</strong>
        <span>Short student presentation or decision memo</span>
       </div>
       <div className="deliverable-step">
        <strong>03 · Review</strong>
        <span>Written mentor notes students can cite</span>
       </div>
      </div>
      <p className="small">Illustrative proposal only. No client endorsement, guaranteed participant count or commercial outcome is implied.</p>
     </article>
     <article>
      <h3>What remains open before any agreement</h3>
      <dl>
       <div>
        <dt>Evidence and prior clients</dt>
        <dd>No authorised client case study, partner logo or outcome dataset was published for independent verification.</dd>
       </div>
       <div>
        <dt>Measurement and reporting</dt>
        <dd>Agree upfront on what can be shared, such as completed briefs or voluntary feedback, and who owns the outputs.</dd>
       </div>
       <div>
        <dt>Data and privacy boundary</dt>
        <dd>Do not expect personal participant data, contact lists or lead generation. Scope consent requirements before any campus activity.</dd>
       </div>
      </dl>
      <External href={sources.home}>Inspect InteractUp’s published activity categories</External>
     </article>
    </div>
   </section>

   <section id="enquiry" className="mint">
    <div className="wrap band">
     <Kicker>Prepare an enquiry</Kicker>
     <h2>Draft a brand or sponsor note for InteractUp</h2>
     <p className="lead">
      Choose a focus area and optionally specify your objective, participant benefit and timeframe. Copy the draft manually — nothing is sent automatically.
     </p>
     <div className="js-only mt-6">
      <PartnerEnquiry key={initialFormat} audience="brand" initialFormat={initialFormat} valid={valid}/>
     </div>
     <noscript>
      <div className="panel mt-6">
       <p className="eyebrow">Base enquiry text (script disabled)</p>
       <pre className="draft-static">{fallbackDraft}</pre>
       <p className="small mt-4">Copy this text and send it via {valid?`WhatsApp (${number}) at ${sources.wa}`:`InteractUp’s official site (${sources.home})`}. Nothing is sent from this page.</p>
      </div>
     </noscript>
    </div>
   </section>
  </>
 )
}
