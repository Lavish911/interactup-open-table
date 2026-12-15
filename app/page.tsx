import Image from 'next/image'
import Link from 'next/link'
import {ArrowRight,ArrowLeftRight} from 'lucide-react'
import {connection} from 'next/server'
import {Action,Kicker,External} from '@/components/Common'
import {Listing} from '@/components/Listing'
import Pathways from '@/components/Pathways'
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
   <div className="wrap hero">
    <div>
     <Kicker>Youth community · India</Kicker>
     <h1>
      Good ideas<br/>
      need <span>company.<svg viewBox="0 0 340 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14Q136 -8 334 10Q338 11 333 14Q161 4 7 20Z" fill="currentColor"/></svg></span>
     </h1>
     <p className="lead">{intro}</p>
     <Action href="/opportunities">Explore opportunities</Action>
     <div className="actions partners">
      <Link href="/colleges">For colleges <ArrowRight size={17} aria-hidden="true"/></Link>
      <Link href="/brands">For brands <ArrowRight size={17} aria-hidden="true"/></Link>
     </div>
    </div>
    <Image
     className="table-art"
     src="/table.webp"
     alt="Three young collaborators sharing sketches and notes around a green worktable."
     width={1220}
     height={915}
     unoptimized
     priority
    />
   </div>

   <section className="mint">
    <div className="wrap band">
     <Kicker>Find your place</Kicker>
     <h2>What would you like to do?</h2>
     <p className="lead">Pick a starting point. You can change it any time.</p>
     <Pathways options={paths.map(p=>({...p,name:lookup(p.slug)!.title}))}/>
    </div>
   </section>

   <section className="wrap band">
    <Kicker>Discover</Kicker>
    <h2>Explore opportunities</h2>
    <p>{!opening&&'No openings are confirmed right now. '}Explore these programmes and check the next intake with InteractUp.</p>
    <Listing items={picks} now={now}/>
    <Action href="/opportunities">View all opportunities</Action>
   </section>

   <section className="pine">
    <div className="wrap band split">
     <div>
      <Kicker>Switch Sides</Kicker>
      <h2>Could you argue the other side?</h2>
      <p>Try a private exercise inspired by InteractUp’s speaking activities. No microphone, timer or score.</p>
      <div className="actions">
       <Action variant="sun" href="/switch-sides">Try Switch Sides</Action>
       <Link className="inline-link on-dark" href="/#evidence">See a reported activity</Link>
      </div>
     </div>
     <blockquote>
      <ArrowLeftRight size={44} aria-hidden="true"/>
      Should a campus club reserve one meeting a month for complete beginners?
     </blockquote>
    </div>
   </section>

   <section id="evidence" className="wrap band split">
    <div>
     <Kicker>Organiser report · Source checked 15 Dec 2026</Kicker>
     <h2>Two ways to think on your feet.</h2>
    </div>
    <div>
     <p className="lead">In its results post, InteractUp reports on TurnCoat and MockPress. One asks speakers to change sides. The other puts them in a press conference.</p>
     <div className="actions">
      <External href={sources.speak}>Read InteractUp’s report on LinkedIn</External>
      <Link className="inline-link" href="/opportunities/great-debate">Scheduled event · The Great Debate (13 Dec 2026)</Link>
     </div>
    </div>
   </section>

   <section className="wrap band ruled">
    <Kicker>Work together</Kicker>
    <h2>Bring a brief to the table.</h2>
    <div className="split collab">
     <article>
      <h3>For colleges</h3>
      <p>What would your students practise? Compare a campus chapter, a Delhi immersion and a proposed discussion.</p>
      <Action href="/colleges">Explore college collaborations</Action>
     </article>
     <article>
      <h3>For brands</h3>
      <p>Turn a real question into a student challenge. Decide what participants will learn and how you’ll give feedback.</p>
      <Action href="/brands">Explore brand collaborations</Action>
     </article>
    </div>
   </section>

   <section id="about" className="mint">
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
