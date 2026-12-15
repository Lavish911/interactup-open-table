import Link from 'next/link'
import {Action,External,Kicker} from '@/components/Common'
import SwitchSidesExercise from '@/components/SwitchSidesExercise'
import {sources} from '@/lib/content'
import {meta} from '@/lib/site'
import {switchSidesTopics} from '@/lib/switch-sides'

export const metadata=meta(
 'Switch Sides',
 'Choose a position, give the other side a fair hearing and test what you would change — a private practice exercise inspired by InteractUp.',
 '/switch-sides'
)

export default function SwitchSidesPage(){
 const topicA=switchSidesTopics[0]
 return (
  <div className="wrap band">
   <div className="exercise-header">
    <Kicker>Practice exercise · Inspired by InteractUp</Kicker>
    <h1>Switch Sides</h1>
    <p className="lead">Choose a position. Give the other side a fair hearing. See what you would change.</p>
    <p className="disclosure-note">
     Original practice exercise inspired by InteractUp’s speaking activities (such as TurnCoat and The Great Debate). Your choices stay on this page. No sign-up, recording or score.
    </p>
    <div className="actions">
     <Link className="inline-link" href="/opportunities">Browse opportunities</Link>
     <External href={sources.speak}>Read InteractUp’s TurnCoat report on LinkedIn</External>
    </div>
   </div>

   <div className="js-only">
    <SwitchSidesExercise/>
   </div>

   <noscript>
    <section className="panel mt-8" aria-label="Static practice version">
     <p className="eyebrow">Interactive script unavailable · Readable exercise</p>
     <h2>{topicA.title}: {topicA.motion}</h2>
     <div className="split mt-6">
      {topicA.positions.map(pos=>(
       <article key={pos.id}>
        <h3>{pos.title}</h3>
        <p>{pos.caseText}</p>
        <p className="small"><strong>Consider:</strong> {pos.promptQuestion}</p>
        <ul className="static-concerns">
         {pos.concerns.map(c=>(
          <li key={c.id}><strong>Concern:</strong> {c.label} <strong>Possible revision:</strong> {c.revision}</li>
         ))}
        </ul>
       </article>
      ))}
     </div>
     <p className="mt-6"><strong>Reflect:</strong> Would this change your original decision? Why?</p>
     <div className="actions mt-6">
      <Action href="/opportunities/fluency-sessions">Explore Fluency Sessions</Action>
      <Link className="inline-link" href="/colleges?format=discussion#enquiry">Discuss this on campus</Link>
      <Link className="inline-link" href="/opportunities">Browse opportunities</Link>
     </div>
    </section>
   </noscript>
  </div>
 )
}
