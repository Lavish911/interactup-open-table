'use client'
import {useState} from 'react'
import Link from 'next/link'
import {ArrowRight,Check,Mic,Lightbulb,Flag,Users} from 'lucide-react'

type Path={goal:string;slug:string;task:string;title:string;name:string}
const icons=[Mic,Lightbulb,Flag,Users]

export default function Pathways({options}:{options:Path[]}){
 const [selected,select]=useState(0)
 const current=options[selected]
 return (
  <div className="paths">
   <div className="options js-only">
    {options.map(({goal,title},i)=>{
     const Icon=icons[i]
     const active=selected===i
     return (
      <button type="button" key={goal} aria-pressed={active} onClick={()=>select(i)}>
       <div className="options-head">
        <span className="symbol"><Icon size={21} aria-hidden="true"/></span>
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
   <div className="task js-only" aria-live="polite">
    <div key={current.goal} className="appear">
     <p className="eyebrow">Try this · {current.goal}</p>
     <h3>{current.task}</h3>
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
