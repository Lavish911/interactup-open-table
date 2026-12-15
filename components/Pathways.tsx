'use client'
import {useState} from 'react'
import {ArrowRight,Mic,Lightbulb,Flag,Users} from 'lucide-react'
type Path={goal:string;slug:string;task:string;title:string;name:string}
const icons=[Mic,Lightbulb,Flag,Users]
export default function Pathways({options}:{options:Path[]}){
 const [selected,select]=useState(0)
 const current=options[selected]
 return <div className="paths"><div className="options js-only">{options.map(({goal,title},i)=>{
 const Icon=icons[i]
 return <button key={goal} aria-pressed={selected===i} onClick={()=>select(i)}><span className="symbol"><Icon/></span><strong>{goal}</strong><span>{title}</span></button>
 })}</div>
 <div className="task js-only" aria-live="polite"><div key={current.goal} className="appear"><p className="eyebrow">Try this · {current.goal}</p><h3>{current.task}</h3><a className="inline-link" href={'/opportunities/'+current.slug}>{current.name}<ArrowRight/></a></div></div>
 <noscript>{options.map(p=><p key={p.slug}><a className="inline-link" href={'/opportunities/'+p.slug}>{p.goal} · {p.name}</a></p>)}</noscript></div>
}
