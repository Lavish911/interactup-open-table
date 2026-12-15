'use client'
import {useState} from 'react'
import Link from 'next/link'
import {ArrowRight,Mic,Lightbulb,Flag,Users} from 'lucide-react'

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
     return (
      <button type="button" key={goal} aria-pressed={selected===i} onClick={()=>select(i)}>
       <span className="symbol"><Icon aria-hidden="true"/></span>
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
