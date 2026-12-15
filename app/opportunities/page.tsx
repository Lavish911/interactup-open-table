import {connection} from 'next/server'
import {Search} from 'lucide-react'
import {Action,Kicker} from '@/components/Common'
import {Listing} from '@/components/Listing'
import {search,states,status,type Params} from '@/lib/discovery'
import {goals,items} from '@/lib/content'
import {meta} from '@/lib/site'
export const metadata=meta('Opportunities','Search InteractUp programmes, competitions and past stages by goal and availability.','/opportunities')
export default async function Directory({searchParams}:{searchParams:Promise<Params>}){
 await connection()
 const now=Date.now(),{rows,q,goal,filter}=search(await searchParams,now)
 return <div className="wrap band"><Kicker>Discover · InteractUp</Kicker><h1>Opportunities</h1>
 <p>{!items.some(i=>status(i,now)==='open')&&<strong>No openings confirmed. </strong>}Programmes describe ongoing formats. Check intake dates before applying.</p>
 <form action="/opportunities" method="get" className="filters">
 <label>Search<input type="search" placeholder="Try speaking or finance" name="q" maxLength={64} defaultValue={q}/></label>
 <label>Goal<select name="goal" defaultValue={goal}><option value="">All goals</option>{goals.map(g=><option value={g.toLowerCase()} key={g}>{g}</option>)}</select></label>
 <label>Status<select name="status" defaultValue={filter}><option value="">All statuses</option>{Object.entries(states).map(([key,name])=><option value={key} key={key}>{name}</option>)}</select></label>
 <button className="button"><Search size={18}/> Search</button><a className="inline-link" href="/opportunities">Reset</a></form>
 <div className="appear"><h2 className="count">{rows.length} of {items.length} opportunities</h2>
 {rows.length?<Listing items={rows} now={now}/>:<div className="empty"><h3>{filter==='open'?'No confirmed openings match.':'No matching opportunities.'}</h3><p>Try a broader search, remove a filter or explore speaking practice here.</p><div className="actions"><Action href="/opportunities">Show everything</Action><a className="inline-link" href="/switch-sides">Try Switch Sides</a></div></div>}</div></div>
}
