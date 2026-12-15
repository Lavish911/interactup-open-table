import Image from 'next/image'
import Link from 'next/link'
import {ArrowDown,ArrowRight,ArrowLeftRight} from 'lucide-react'
import {connection} from 'next/server'
import {Action,Kicker,External} from '@/components/Common'
import HeroStage from '@/components/HeroStage'
import {Listing} from '@/components/Listing'
import Pathways from '@/components/Pathways'
import StoryObserver from '@/components/StoryObserver'
import {meta} from '@/lib/site'
import {sources,paths,type Item} from '@/lib/content'
import {search,lookup,nowMs,status} from '@/lib/discovery'

const intro='InteractUp brings students, young professionals and founders together to practise speaking, test ideas, lead projects and meet people they can learn from.'
const programmeOrder=['startup-launchpad','mind-nutrients','professional-community','fluency-sessions'] as const

export const metadata=meta('Good ideas need company',intro,'/')

export default async function Home(){
 await connection()
 const now=nowMs(),{rows}=search({},now)
 const opening=rows.find(i=>status(i,now)==='open')
 const ordered=programmeOrder
  .map(slug=>lookup(slug))
  .filter((item):item is Item=>item!==undefined&&item.slug!==opening?.slug)
 const picks=[...(opening?[opening]:[]),...ordered].slice(0,3)

 return (
  <>
   <StoryObserver/>
   <div className="wrap hero">
    <div className="hero-copy">
     <Kicker>Youth community · India</Kicker>
     <h1>
      Good ideas<br/>
      need <span>company.<svg viewBox="0 0 340 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14Q136 -8 334 10Q338 11 333 14Q161 4 7 20Z" fill="currentColor"/></svg></span>
     </h1>
     <p className="lead">{intro}</p>
     <div className="hero-actions"><Action href="/opportunities">Explore opportunities</Action><a className="seat-link" href="#open-table">Take a seat <ArrowDown size={18} aria-hidden="true"/></a></div>
     <div className="actions partners">
      <Link href="/colleges">For colleges <ArrowRight size={17} aria-hidden="true"/></Link>
      <Link href="/brands">For brands <ArrowRight size={17} aria-hidden="true"/></Link>
     </div>
    </div>

    <HeroStage>
     <div className="hero-plate">
      <div className="hero-backdrop" aria-hidden="true"/>
      <Image
       className="table-art"
       src="/table.webp"
       alt="Three young collaborators sharing sketches and notes around a green worktable."
       width={1220}
       height={915}
       sizes="(max-width: 720px) 84vw, (max-width: 1080px) 46vw, 570px"
       priority
      />
     </div>
     <p className="hero-caption-slip" aria-hidden="true">Open Table · Speak · Build · Lead · Meet</p>
    </HeroStage>

    <nav className="philosophy-rail" aria-label="Experience principles">
     <Link href="/opportunities"><span className="philosophy-dot" aria-hidden="true"/>Discover opportunities</Link>
     <Link href="/switch-sides"><span className="philosophy-dot" aria-hidden="true"/>Try Switch Sides</Link>
     <Link href="#work-together"><span className="philosophy-dot" aria-hidden="true"/>Partner with us</Link>
    </nav>
   </div>

   <section className="mint" id="open-table" tabIndex={-1} data-story="table">
    <div className="wrap band">
     <Kicker>Find your place</Kicker>
     <h2>What would you like to do?</h2>
     <p className="lead js-only">Choose a seat or tap an object on the table to find your first activity.</p>
     <Pathways
      options={paths.map(p=>{
       const item=lookup(p.slug)!
       return {...p,name:item.title,summary:item.summary,commitment:item.commitment}
      })}
     />
    </div>
   </section>

   <section className="wrap band" data-story="discover">
    <Kicker>Discover</Kicker>
    <h2>Explore opportunities</h2>
    <p>
     {opening
      ?'Explore confirmed openings alongside InteractUp’s continuing programmes and activity archive. Check eligibility and dates directly on each listing.'
      :'Explore InteractUp’s programmes, past activities and opportunities for your next step. Current registration availability is unconfirmed — check directly with InteractUp.'}
    </p>
    <Listing items={picks} now={now}/>
    <Action href="/opportunities">View all opportunities</Action>
   </section>

   <section className="pine pine-stage" data-story="switch">
    <svg className="pine-arc" viewBox="0 0 400 400" aria-hidden="true">
     <circle cx="260" cy="200" r="185" fill="none" stroke="currentColor" strokeWidth="26"/>
     <circle cx="260" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 10"/>
    </svg>
    <div className="wrap band split">
     <div>
      <Kicker>Switch Sides</Kicker>
      <h2>Could you argue the other side?</h2>
      <p>Take a seat across the table in a private exercise inspired by InteractUp’s speaking activities. Choose a view, swap perspectives and spot a practical compromise — no microphone, timer or score.</p>
      <div className="actions">
       <Action variant="sun" href="/switch-sides">Try Switch Sides</Action>
       <Link className="inline-link on-dark" href="/#evidence">See a reported activity</Link>
      </div>
     </div>
     <blockquote>
      <div className="quote-seats" aria-hidden="true">
       <span>Seat A · Reserve one</span>
       <ArrowLeftRight size={28}/>
       <span>Seat B · Keep mixed</span>
      </div>
      Should a campus club reserve one meeting a month for complete beginners?
     </blockquote>
    </div>
   </section>

   <section id="evidence" className="wrap band split evidence-spread" data-story="evidence">
    <div>
     <Kicker>Organiser report</Kicker>
     <h2>Two ways to think on your feet.</h2>
     <p>
      Listings show what was advertised; organiser reports document how formats actually ran. Inspect both before deciding what fits your goals.
     </p>
     <p className="small">
      Source: InteractUp LinkedIn results post · Source checked 15 December 2026 IST (check date is not the event date).
     </p>
    </div>
    <article className="evidence-clipping">
     <div className="clipping-header">
      <span className="badge programme">Reported format evidence</span>
      <span className="clipping-stamp">Source checked 15 Dec 2026</span>
     </div>
     <p>
      In its LinkedIn results post, InteractUp reports on <strong>TurnCoat</strong> and <strong>MockPress</strong> — two speaking formats built around thinking under pressure.
     </p>
     <div className="clipping-formats">
      <div>
       <h3>TurnCoat</h3>
       <p>Speakers defend an initial position, then switch sides cleanly when prompted.</p>
      </div>
      <div>
       <h3>MockPress</h3>
       <p>Participants respond concisely to unscripted questions in a mock press conference.</p>
      </div>
     </div>
     <div className="actions mt-6">
      <External href={sources.speak}>Read InteractUp’s report on LinkedIn</External>
     </div>
     <div className="evidence-archive-note">
      <Link className="inline-link" href="/opportunities/great-debate">Scheduled event · The Great Debate (13 Dec 2026)</Link>
     </div>
    </article>
   </section>

   <section id="work-together" className="wrap band ruled" data-story="connect">
    <Kicker>Work together</Kicker>
    <h2>Bring a brief to the table.</h2>
    <div className="split collab">
     <article>
      <div>
       <p className="eyebrow">For academic institutions</p>
       <h3>For colleges</h3>
       <p>What would your students practise? Compare a campus chapter, the New Delhi immersion and a proposed discussion.</p>
       <ul className="collab-points">
        <li>Compare published chapter &amp; Delhi immersion offers</li>
        <li>Inspect TurnCoat evidence &amp; a printable faculty checklist</li>
        <li>Prepare a local, reviewable faculty enquiry draft</li>
       </ul>
      </div>
      <Action href="/colleges">Explore college collaborations</Action>
     </article>
     <article>
      <div>
       <p className="eyebrow">For brands &amp; employers</p>
       <h3>For brands</h3>
       <p>Turn a real question into a student challenge. Decide what participants will learn and how you’ll give feedback.</p>
       <ul className="collab-points">
        <li>Scope a student case challenge or supervised field project</li>
        <li>Separate published categories from open sponsorship terms</li>
        <li>Define participant benefit &amp; responsible reporting upfront</li>
       </ul>
      </div>
      <Action href="/brands">Explore brand collaborations</Action>
     </article>
    </div>
   </section>

   <section id="about" className="mint" data-story="about">
    <div className="wrap band split">
     <div>
      <Kicker>About InteractUp</Kicker>
      <h2>Discover. Experience. Connect.</h2>
     </div>
     <div>
      <p>InteractUp connects young people through speaking practice, student leadership, competitions and early-stage ventures. Its activities also include community work and international youth discussions.</p>
      <p>Formats and entry terms vary. Independent Nexus hackathon concept — InteractUp and its registration providers handle participation and enquiries.</p>
      <div className="actions">
       <External href={sources.home}>About the organisation</External>
       <External href={sources.youth}>Youth summit listing</External>
      </div>
      <p className="small">Note: The youth summit listing shows conflicting promotional and selection dates; confirm directly with InteractUp.</p>
     </div>
    </div>
   </section>
  </>
 )
}
