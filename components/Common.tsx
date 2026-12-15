import Link from 'next/link'
import {ArrowRight,ArrowUpRight} from 'lucide-react'
import {sources,number} from '@/lib/content'

export function Mark(){
 return (
  <Link className="wordmark" aria-label="InteractUp home" href="/">
   <svg viewBox="0 0 46 46" width="43" height="43" aria-hidden="true">
    {Array.from({length:8},(_,i)=>(
     <ellipse key={i} cx="23" cy="12" rx="5.5" ry="11" transform={'rotate('+i*45+' 23 23)'} fill="currentColor"/>
    ))}
    <circle cx="23" cy="23" r="6" fill="#FFD265"/>
   </svg>
   InteractUp
  </Link>
 )
}

export function External({href,children,button=false}:{href:string;children:React.ReactNode;button?:boolean}){
 return (
  <a className={button?'button':'inline-link'} data-reviewed="" href={href}>
   {children}
   <ArrowUpRight size={17} aria-hidden="true"/>
  </a>
 )
}

export function Contact({valid,label='Open InteractUp on WhatsApp'}:{valid:boolean;label?:string}){
 return valid?(
  <div className="actions">
   <External href={sources.wa} button>{label}</External>
   <span className="selectable-number">{number}</span>
  </div>
 ):(
  <External href={sources.home}>Check InteractUp’s current contact details</External>
 )
}

export function Action({href,children,variant=''}:{href:string;children:React.ReactNode;variant?:string}){
 return (
  <Link href={href} className={'button '+variant}>
   {children}
   <ArrowRight size={19} aria-hidden="true"/>
  </Link>
 )
}

export function Kicker({children}:{children:React.ReactNode}){
 return (
  <p className="kicker">
   <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0v24M0 12h24M3.5 3.5l17 17m-17 0 17-17" stroke="currentColor" strokeWidth="3.4"/>
   </svg>
   {children}
  </p>
 )
}
