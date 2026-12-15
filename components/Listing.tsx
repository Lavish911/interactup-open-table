import Link from 'next/link'
import {AlertCircle,ArrowRight,CalendarClock,CheckCircle2,Clock3} from 'lucide-react'
import {type Item} from '@/lib/content'
import {status,states,dateText,detail} from '@/lib/discovery'

export function Badge({item,now}:{item:Item;now:number}){
 const s=status(item,now)
 return (
  <span className={'badge '+s}>
   {s==='open'||s==='programme'
    ?<CheckCircle2 size={14} aria-hidden="true"/>
    :s==='check'
     ?<AlertCircle size={14} aria-hidden="true"/>
     :<Clock3 size={14} aria-hidden="true"/>}
   {s==='programme'?'Programme':s==='past'?item.past:states[s]}
  </span>
 )
}

function Rows({items,now}:{items:Item[];now:number}){
 return (
  <ul className="rows">
   {items.map(i=>(
    <li key={i.slug}>
     <Link href={detail(i)}>
      <div>
       <Badge item={i} now={now}/>
       <p className="small">{i.goal} · {i.kind==='Programme'?'Ongoing format':i.kind}</p>
      </div>
      <div>
       <h3>{i.title}</h3>
       <p>{i.summary}</p>
       {i.cutoff&&(
        <p className="small tabular inline-flex items-center gap-1.5">
         <CalendarClock size={14} aria-hidden="true"/>
         {i.when} · {dateText(i.cutoff)}
        </p>
       )}
      </div>
      <ArrowRight className="row-arrow" aria-hidden="true"/>
     </Link>
    </li>
   ))}
  </ul>
 )
}

export function Listing({items,now}:{items:Item[];now:number}){
 const active=items.filter(i=>status(i,now)!=='past')
 const past=items.filter(i=>status(i,now)==='past')
 return (
  <>
   {active.length>0&&<Rows items={active} now={now}/>}
   {past.length>0&&(
    <div className="past-group">
     <p className="eyebrow past-divider">Past stages · Archived for reference</p>
     <Rows items={past} now={now}/>
    </div>
   )}
  </>
 )
}
