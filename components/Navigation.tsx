'use client'
import {useEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {ArrowRight,Menu,X} from 'lucide-react'
import {navigation} from '@/lib/site'

export function Navigation(){
 const path=usePathname()
 const [show,setShow]=useState(false)
 const trigger=useRef<HTMLButtonElement>(null)
 return (
  <nav
   aria-label="Main"
   onKeyDown={e=>{
    if(e.key==='Escape'&&show){
     setShow(false)
     trigger.current?.focus()
    }
   }}
  >
   <button
    type="button"
    className="menu"
    ref={trigger}
    aria-expanded={show}
    aria-controls="links"
    onClick={()=>setShow(prev=>!prev)}
   >
    {show?<X size={18} aria-hidden="true"/>:<Menu size={18} aria-hidden="true"/>} Menu
   </button>
   <div id="links" className={show?'expanded':''}>
    {navigation.map(([name,url])=>(
     <Link
      key={url}
      href={url}
      aria-current={path===url?'page':url!=='/#about'&&path.startsWith(url+'/')?'location':undefined}
      onClick={()=>setShow(false)}
     >
      {name}
     </Link>
    ))}
    <Link className="button compact" href="/#contact" onClick={()=>setShow(false)}>
     Get in touch <ArrowRight size={17} aria-hidden="true"/>
    </Link>
   </div>
  </nav>
 )
}

// A suspended tab must not carry old registration actions past their review date.
export function Expiry({remaining}:{remaining:number}){
 useEffect(()=>{
  if(remaining<=0)return
  const start=Date.now()
  let timer:number
  function refresh(){
   window.clearTimeout(timer)
   const left=remaining-(Date.now()-start)
   if(left<=0){
    document.querySelectorAll('a[data-reviewed]').forEach(a=>a.removeAttribute('href'))
    location.reload()
    return
   }
   timer=window.setTimeout(refresh,Math.min(left,86400000))
  }
  refresh()
  window.addEventListener('pageshow',refresh)
  document.addEventListener('visibilitychange',refresh)
  return ()=>{
   window.clearTimeout(timer)
   window.removeEventListener('pageshow',refresh)
   document.removeEventListener('visibilitychange',refresh)
  }
 },[remaining])
 return null
}
