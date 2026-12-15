'use client'
import {useEffect,useRef,useState} from 'react'

export default function HeroStage({children}:{children:React.ReactNode}){
 const stageRef=useRef<HTMLDivElement>(null)
 const [tilt,setTilt]=useState({x:0,y:0})
 const [interactive,setInteractive]=useState(false)

 useEffect(()=>{
  const mq=window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const update=()=>setInteractive(mq.matches)
  update()
  mq.addEventListener('change',update)
  return ()=>mq.removeEventListener('change',update)
 },[])

 function onMove(e:React.MouseEvent<HTMLDivElement>){
  if(!interactive||!stageRef.current)return
  const r=stageRef.current.getBoundingClientRect()
  const nx=((e.clientX-r.left)/r.width-0.5)*2
  const ny=((e.clientY-r.top)/r.height-0.5)*2
  setTilt({
   x:Math.max(-1,Math.min(1,Number(nx.toFixed(2)))),
   y:Math.max(-1,Math.min(1,Number(ny.toFixed(2))))
  })
 }

 function onLeave(){
  if(interactive)setTilt({x:0,y:0})
 }

 return (
  <div
   ref={stageRef}
   className={'hero-stage'+(interactive?' is-pointer-ready':'')}
   data-pointer={interactive?'enabled':'static'}
   style={{
    ['--px' as string]:tilt.x,
    ['--py' as string]:tilt.y
   }}
   onMouseMove={onMove}
   onMouseLeave={onLeave}
  >
   {children}
  </div>
 )
}
