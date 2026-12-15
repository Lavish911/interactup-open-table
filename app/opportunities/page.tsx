import {connection} from 'next/server'
import Link from 'next/link'
import {Search} from 'lucide-react'
import {Action,Kicker} from '@/components/Common'
import {Listing} from '@/components/Listing'
import {nowMs,search,states,status,type Params} from '@/lib/discovery'
import {goals,items} from '@/lib/content'
import {meta} from '@/lib/site'

export const metadata=meta('Explore opportunities','Search InteractUp programmes, competitions and past stages by goal and availability.','/opportunities')

export default async function Directory({searchParams}:{searchParams:Promise<Params>}){
 await connection()
 const now=nowMs()
 const {rows,q,goal,filter}=search(await searchParams,now)
 const hasOpen=items.some(i=>status(i,now)==='open')
 const applied=[
  q?`Search: “${q}”`:'',
  goal?`Goal: ${goal}`:'',
  filter!==''?`Status: ${states[filter]}`:'',
 ].filter(Boolean)

 if(items.length===0){
  return (
   <div className="wrap band">
    <Kicker>Discover · InteractUp</Kicker>
    <h1>Explore opportunities</h1>
    <div className="empty">
     <h2>We can’t confirm any listings right now.</h2>
     <p>Try a short speaking exercise or verify current programmes directly with InteractUp.</p>
     <div className="actions">
      <Action href="/switch-sides">Try Switch Sides</Action>
      <Link className="inline-link" href="/#contact">Get in touch</Link>
     </div>
    </div>
   </div>
  )
 }

 return (
  <div className="wrap band">
   <Kicker>Discover · InteractUp</Kicker>
   <h1>Explore opportunities</h1>
   <p className="lead">Explore InteractUp’s ongoing programmes, check listings and past activity stages.</p>
   <p>
    {hasOpen
     ?'Confirmed openings appear alongside ongoing programmes below — check eligibility and dates directly on each listing.'
     :'Current registration availability is unconfirmed — verify intake dates directly with InteractUp before applying.'}
   </p>

   <nav aria-label="Quick goal filters" className="goal-tabs">
    <Link
     href="/opportunities"
     className={'goal-tab'+(!goal&&!q&&!filter?' active':'')}
     aria-current={!goal&&!q&&!filter?'page':undefined}
    >
     All ({items.length})
    </Link>
    {goals.map(g=>{
     const active=goal===g
     return (
      <Link
       key={g}
       href={'/opportunities?goal='+g.toLowerCase()}
       className={'goal-tab'+(active?' active':'')}
       aria-current={active?'page':undefined}
      >
       {g}
      </Link>
     )
    })}
   </nav>

   <form key={`${q}|${goal}|${filter}`} action="/opportunities" method="get" className="filters">
    <div>
     <label htmlFor="q">Search opportunities</label>
     <input id="q" type="search" placeholder="Try speaking or finance" name="q" maxLength={64} defaultValue={q} aria-describedby="q-hint"/>
    </div>
    <div>
     <label htmlFor="goal">Goal</label>
     <select id="goal" name="goal" defaultValue={goal.toLowerCase()}>
      <option value="">All goals</option>
      {goals.map(g=><option value={g.toLowerCase()} key={g}>{g}</option>)}
     </select>
    </div>
    <div>
     <label htmlFor="status">Status</label>
     <select id="status" name="status" defaultValue={filter}>
      <option value="">All statuses</option>
      {Object.entries(states).map(([key,name])=><option value={key} key={key}>{name}</option>)}
     </select>
    </div>
    <div className="filter-actions">
     <button type="submit" className="button"><Search size={18} aria-hidden="true"/> Apply filters</button>
     <Link className="inline-link" href="/opportunities">Clear all</Link>
    </div>
    <p id="q-hint" className="small filter-hint">Search titles and topics. Avoid entering personal details.</p>
   </form>

   <div className="appear" id="results" aria-live="polite">
    <h2 className="count">{rows.length} of {items.length} opportunities</h2>
    {applied.length>0&&<p className="small criteria">Showing {applied.join(' · ')}</p>}
    {rows.length?(
     <Listing items={rows} now={now}/>
    ):(
     <div className="empty">
      <h3>{filter==='open'?'No openings are confirmed right now.':'No matches for these filters.'}</h3>
      <p>{filter==='open'?'Explore ongoing programmes or try an untimed speaking exercise.':'Try a broader goal or clear the search.'}</p>
      <div className="actions">
       {filter==='open'&&<Action href="/opportunities?status=programme">Explore programmes</Action>}
       <Link className={filter==='open'?'inline-link':'button'} href="/opportunities">Clear all</Link>
       <Link className="inline-link" href="/switch-sides">Try Switch Sides</Link>
      </div>
     </div>
    )}
   </div>
  </div>
 )
}
