'use client'
import {useRef,useState} from 'react'
import Link from 'next/link'
import {ArrowRight,Check,Compass,Flag,Lightbulb,Mic,Users} from 'lucide-react'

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
 {area:'speak',angle:'0deg',tiltX:'21deg',tiltY:'0deg',label:'North seat'},
 {area:'build',angle:'90deg',tiltX:'17deg',tiltY:'5deg',label:'East seat'},
 {area:'lead',angle:'180deg',tiltX:'13deg',tiltY:'0deg',label:'South seat'},
 {area:'meet',angle:'270deg',tiltX:'17deg',tiltY:'-5deg',label:'West seat'}
] as const

export default function Pathways({options}:{options:Path[]}){
 const [selected,select]=useState(0)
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
      ['--seat-angle' as string]:meta.angle,
      ['--table-tilt-x' as string]:meta.tiltX,
      ['--table-tilt-y' as string]:meta.tiltY
     }}
    >
     <div className="table-centerpiece" aria-hidden="true">
      <div className="table-3d-plinth">
       <div className="table-surface">
        <svg className="table-svg" viewBox="0 0 220 220">
         {/* Outer architectural inlay & dashed seat guide */}
         <circle cx="110" cy="110" r="98" fill="#f3ead6" stroke="#00594f" strokeWidth="2.5"/>
         <circle cx="110" cy="110" r="82" fill="none" stroke="#00594f4d" strokeWidth="1.5" strokeDasharray="6 6"/>

         {/* Cardinal connector rails to N/E/S/W seats */}
         <line x1="110" y1="12" x2="110" y2="38" stroke={selected===0?'#b93220':'#14262938'} strokeWidth={selected===0?'3':'1.5'}/>
         <line x1="182" y1="110" x2="208" y2="110" stroke={selected===1?'#b93220':'#14262938'} strokeWidth={selected===1?'3':'1.5'}/>
         <line x1="110" y1="182" x2="110" y2="208" stroke={selected===2?'#b93220':'#14262938'} strokeWidth={selected===2?'3':'1.5'}/>
         <line x1="12" y1="110" x2="38" y2="110" stroke={selected===3?'#b93220':'#14262938'} strokeWidth={selected===3?'3':'1.5'}/>

         {/* Tactile editorial objects resting on tabletop per quadrant */}
         {/* North (Speak): open speech prompt card + pen */}
         <g className={selected===0?'table-object is-lit':'table-object'} transform="translate(88 30)">
          <rect width="44" height="28" rx="3" fill={selected===0?'#ffd265':'#fff'} stroke="#142629" strokeWidth="1.4"/>
          <line x1="8" y1="10" x2="34" y2="10" stroke="#b93220" strokeWidth="2"/>
          <line x1="8" y1="17" x2="28" y2="17" stroke="#14262988" strokeWidth="1.5"/>
         </g>
         {/* East (Build): triangular drafting square & prototype sketch */}
         <g className={selected===1?'table-object is-lit':'table-object'} transform="translate(154 88)">
          <polygon points="0,34 34,34 34,0" fill={selected===1?'#ffd265':'#ddede5'} stroke="#142629" strokeWidth="1.4"/>
          <polygon points="15,27 27,27 27,15" fill="#f3ead6" stroke="#142629" strokeWidth="1"/>
         </g>
         {/* South (Lead): layered agenda sheet & bookmark flag */}
         <g className={selected===2?'table-object is-lit':'table-object'} transform="translate(90 156)">
          <rect x="4" y="4" width="38" height="26" rx="2" fill="#ddede5" stroke="#142629" strokeWidth="1.2"/>
          <rect width="38" height="26" rx="2" fill={selected===2?'#ffd265':'#fff'} stroke="#142629" strokeWidth="1.4"/>
          <line x1="7" y1="9" x2="30" y2="9" stroke="#00594f" strokeWidth="2"/>
          <line x1="7" y1="16" x2="25" y2="16" stroke="#14262988" strokeWidth="1.5"/>
         </g>
         {/* West (Meet): paired note badges */}
         <g className={selected===3?'table-object is-lit':'table-object'} transform="translate(30 92)">
          <circle cx="14" cy="14" r="11" fill={selected===3?'#ffd265':'#fff'} stroke="#142629" strokeWidth="1.4"/>
          <circle cx="26" cy="22" r="10" fill={selected===3?'#ffe9a8':'#eae2ce'} stroke="#142629" strokeWidth="1.4"/>
         </g>

         {/* Central Open Table hub */}
         <circle cx="110" cy="110" r="34" fill="#00594f"/>
         <circle cx="110" cy="110" r="28" fill="none" stroke="#ffd26555" strokeWidth="1"/>
        </svg>

        {/* Rotating directional table needle */}
        <div className="table-needle">
         <span className="table-needle-tip"/>
         <span className="table-needle-core">
          <Compass size={17} strokeWidth={2.2}/>
         </span>
        </div>
       </div>
      </div>
      <span className="table-label-chip">Seat 0{selected+1} · {current.goal}</span>
     </div>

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
      <p className="eyebrow">Seat 0{selected+1} ({meta.label}) · {current.goal}</p>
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
