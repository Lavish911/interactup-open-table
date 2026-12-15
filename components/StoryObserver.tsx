'use client'
import {useEffect,useState} from 'react'

export default function StoryObserver(){
 const [progress,setProgress]=useState(0)

 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const els=[...document.querySelectorAll<HTMLElement>('[data-story]')]

  if(reduced){
   els.forEach(el=>el.setAttribute('data-in','true'))
   return
  }

  const io=new IntersectionObserver(
   entries=>{
    for(const entry of entries){
     if(entry.isIntersecting){
      entry.target.setAttribute('data-in','true')
      io.unobserve(entry.target)
     }
    }
   },
   {rootMargin:'0px 0px -8% 0px',threshold:0.08}
  )

  els.forEach(el=>{
   const rect=el.getBoundingClientRect()
   if(rect.top<window.innerHeight*0.92){
    el.setAttribute('data-in','true')
   }else{
    io.observe(el)
   }
  })

  function onScroll(){
   const max=document.documentElement.scrollHeight-window.innerHeight
   if(max<=0)return
   const ratio=Math.max(0,Math.min(1,window.scrollY/max))
   setProgress(Number(ratio.toFixed(3)))
  }

  onScroll()
  window.addEventListener('scroll',onScroll,{passive:true})
  return ()=>{
   io.disconnect()
   window.removeEventListener('scroll',onScroll)
  }
 },[])

 return (
  <div className="story-progress-bar js-only" aria-hidden="true">
   <span style={{transform:`scaleX(${progress})`}}/>
  </div>
 )
}
