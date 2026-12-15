'use client'
import {useRef,useState} from 'react'
import Link from 'next/link'
import {ArrowRight,Check,Flag,Lightbulb,Mic,Users} from 'lucide-react'

import TableDial from './TableDial'

type Path={
 goal:string
 slug:string
 task:string
 title:string
 name:string
 summary:string
 commitment:string
}

const icons=[Mic,Lightbulb,Flag,Users]
const seatMeta=[
 {area:'speak',tiltX:'21deg',tiltY:'0deg'},
 {area:'build',tiltX:'17deg',tiltY:'5deg'},
 {area:'lead',tiltX:'13deg',tiltY:'0deg'},
 {area:'meet',tiltX:'17deg',tiltY:'-5deg'}
] as const

export default function Pathways({options}:{options:Path[]}){
 const [turn,setTurn]=useState(0)
 const selected=(turn%4+4)%4
 function select(index:number){
  // Cross north without winding back three seats.
  setTurn(previous=>previous+((index-previous)%4+5)%4-1)
 }
 const btnRefs=useRef<Array<HTMLButtonElement|null>>([])
 const current=options[selected]
 const meta=seatMeta[selected]

 function handleKey(e:React.KeyboardEvent,index:number){
  let next:number|null=null
  if(e.key==='ArrowRight'||e.key==='ArrowDown'){
   next=(index+1)%options.length
  }else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){
   next=(index-1+options.length)%options.length
  }
  if(next!==null){
   e.preventDefault()
   select(next)
   btnRefs.current[next]?.focus()
  }
 }

 return (
  <div className="paths living-table-wrap" data-active-seat={current.goal.toLowerCase()}>
   <div className="living-table-stage js-only" role="group" aria-label="Choose a seat at The Open Table">
    <div
     className="living-table-arena"
     style={{
      ['--table-tilt-x' as string]:meta.tiltX,
      ['--table-tilt-y' as string]:meta.tiltY
     }}
    >
     <TableDial selected={selected} turn={turn} choose={select}/>
     <div className="options spatial-seats">
      {options.map(({goal,title},i)=>{
       const Icon=icons[i]
       const active=selected===i
       const area=seatMeta[i].area
       return (
        <button
         ref={el=>{btnRefs.current[i]=el}}
         type="button"
         key={goal}
         className={'seat-btn seat-'+area}
         aria-pressed={active}
         onClick={()=>select(i)}
         onKeyDown={e=>handleKey(e,i)}
        >
         <div className="options-head">
          <span className="symbol"><Icon size={20} aria-hidden="true"/></span>
          <span className="options-num">
           {active&&<Check size={13} aria-hidden="true"/>} 0{i+1}
          </span>
         </div>
         <strong>{goal}</strong>
         <span>{title}</span>
        </button>
       )
      })}
     </div>
    </div>
   </div>

   <div className="task invitation-card js-only" aria-live="polite">
    <div key={current.goal} className="appear">
     <div className="invitation-top">
      <p className="eyebrow">Seat 0{selected+1} · {current.goal}</p>
     </div>
     <h3>{current.task}</h3>
     <p className="invitation-detail">{current.summary}</p>
     <p className="invitation-cadence">{current.commitment}</p>
     <Link className="inline-link" href={'/opportunities/'+current.slug}>
      Explore {current.name} <ArrowRight size={17} aria-hidden="true"/>
     </Link>
    </div>
   </div>

   <noscript>
    <ul className="noscript-paths">
     {options.map(p=>(
      <li key={p.slug}>
       <Link className="inline-link" href={'/opportunities/'+p.slug}>{p.goal} · Explore {p.name}</Link>
      </li>
     ))}
    </ul>
   </noscript>
  </div>
 )
}
