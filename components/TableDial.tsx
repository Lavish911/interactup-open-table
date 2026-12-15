import {useRef,useState} from 'react'

// Small screen-printed illustrations. Each sits on an independent depth plane.
const pieces=[
 <g key="mic" transform="rotate(22 50 50)">
  <path fill="#fece58" d="M41 44h18l-3 43H44Z"/>
  <circle cx="50" cy="34" r="22" fill="#ff815b"/>
  <path d="M32 23h36M29 33h42M31 43h38M50 13v41M42 16q-8 18 0 36M58 16q8 18 0 36M43 66h14M44 72h12M13 34h8m-4-16 7 5m62 11h-7m4-16-7 5"/>
 </g>,
 <g key="rocket" transform="rotate(37 50 50)">
  <path fill="#ff7950" d="M34 45Q15 55 21 83l15-12h28l15 12Q85 55 66 45M40 75l10 20 10-20"/>
  <path fill="#fff7dc" d="M34 71Q24 33 50 6q26 27 16 65Z"/>
  <path fill="#f7603d" d="M37 25Q42 14 50 6q8 8 13 19Z"/>
  <circle cx="50" cy="43" r="9" fill="#72d5c1"/><path d="M50 61v15M11 52v11m77-10v16" />
 </g>,
 <g key="flag">
  <path fill="#a8e1cb" d="m4 86 25-33 12 11 10-15 16 19 7-7 22 25Z"/>
  <path fill="#fff7dc" d="m23 86 28-37 30 37Z"/>
  <path fill="#f56942" d="M50 52V10c17 11 24-3 40 4L79 27l10 11c-17-6-26 8-39-3Z"/>
  <path d="m41 63 8 6 6-6 7 3M18 24h12m-6-6v12"/>
 </g>,
 <g key="chat">
  <path fill="#ff815b" d="M37 42h43q11 0 11 12v13q0 10-11 10h-2l2 12-18-12H37q-9 0-9-10V54Z"/>
  <path fill="#fffbec" d="M19 16h41q10 0 10 10v21q0 10-10 10H39L20 70l3-13h-4Q8 57 8 47V26q0-10 11-10Z"/>
  <path d="M23 33h32m-32 9h19m10 25h22"/>
 </g>
]

function quadrantFromPoint(box:DOMRect,clientX:number,clientY:number){
 const dx=clientX-(box.left+box.width/2),dy=clientY-(box.top+box.height/2)
 const distance=Math.hypot(dx,dy)/box.width
 if(distance>.58)return null
 if(distance<.15)return 'center' as const
 return (Math.round(Math.atan2(dx,-dy)*2/Math.PI)+4)%4
}

export default function TableDial({selected,turn,choose}:{selected:number;turn:number;choose:(index:number)=>void}){
 const origin=useRef<{x:number;y:number}|null>(null)
 const [hovered,setHovered]=useState<number|null>(null)

 return <div className="table-centerpiece" aria-hidden="true" data-hovered-seat={hovered??undefined}>
  <div className="table-3d-plinth"
   onPointerDown={e=>{
    if(!e.isPrimary||e.button!==0)return
    const box=e.currentTarget.getBoundingClientRect()
    origin.current={x:box.left+box.width/2,y:box.top+box.height/2}
    e.currentTarget.setPointerCapture(e.pointerId)
   }}
   onPointerMove={e=>{
    if(e.pointerType!=='mouse')return
    const q=quadrantFromPoint(e.currentTarget.getBoundingClientRect(),e.clientX,e.clientY)
    setHovered(typeof q==='number'?q:(selected+1)%4)
   }}
   onPointerLeave={()=>setHovered(null)}
   onPointerCancel={()=>origin.current=null}
   onPointerUp={e=>{
    if(!e.isPrimary||!origin.current)return
    const dx=e.clientX-origin.current.x,dy=e.clientY-origin.current.y
    origin.current=null
    const distance=Math.hypot(dx,dy)/e.currentTarget.offsetWidth
    if(distance>.58)return
    choose(distance<.15?(selected+1)%4:(Math.round(Math.atan2(dx,-dy)*2/Math.PI)+4)%4)
   }}>
   <div className="table-surface">
    <svg viewBox="0 0 400 400" className="felt">
     <circle cx="200" cy="200" r="186" fill="none" stroke="#ffdfa5" strokeWidth="2"/>
     <circle cx="200" cy="200" r="177" fill="none" stroke="#ffe6a7" strokeDasharray="2 7"/>
     {[0,90,180,270].map((angle,i)=>{
      const active=i===selected
      const isHover=hovered===i&&!active
      return <g key={angle} transform={'rotate('+angle+' 200 200)'}>
       <path d="M82 81A168 168 0 0 1 318 81L246 154A65 65 0 0 0 154 154Z" fill={active?'#2a8877':isHover?'#146b5c':'transparent'} className="quadrant"/>
       <path d="M148 148 81 81" stroke="#ffefc680" strokeDasharray="4 5"/>
       <path d="m200 19 6 9-6 9-6-9Z" fill={active?'#ffd265':'#ffda77aa'}/>
      </g>
     })}
    </svg>
    {pieces.map((piece,i)=><svg key={i} viewBox="0 0 100 100" className={'token token-'+i+(selected===i?' raised':hovered===i?' peek':'')} stroke="#122b2a" strokeWidth="3.7" strokeLinejoin="round" strokeLinecap="round" fill="none">{piece}</svg>)}
    <div className="bearing">
     <svg className="needle" viewBox="0 0 100 100" style={{transform:'rotate('+turn*90+'deg)'}}>
      <path d="M50 1 63 50H37Z" fill="#dc4327"/><path d="M50 1V50H37Z" fill="#ff815b"/>
      <path d="M50 99 63 50H37Z" fill="#123532"/><path d="M50 99V50H37Z" fill="#277968"/>
      <circle cx="50" cy="50" r="10" fill="#ffd265" stroke="#122b2a" strokeWidth="3"/>
     </svg>
    </div>
   </div>
  </div>
 </div>
}
