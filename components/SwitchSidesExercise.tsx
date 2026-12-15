'use client'
import {useEffect,useId,useRef,useState} from 'react'
import Link from 'next/link'
import {ArrowLeft,ArrowLeftRight,ArrowRight,ArrowUpRight,Check,RotateCcw,Sparkles} from 'lucide-react'
import {
 advanceExercise,
 getConcern,
 getPositions,
 getTopic,
 goBackExercise,
 initialExerciseState,
 resetExercise,
 selectConcern,
 selectPosition,
 selectTopic,
 skipReflection,
 stepNumber,
 switchSidesTopics,
 type ExerciseStage,
 type ExerciseState,
 type TopicId
} from '@/lib/switch-sides'

const stepLabels=['Choose topic','Take position','Switch sides','Reflect'] as const

type FocusTarget='heading'|'position'|'concern'|null

export default function SwitchSidesExercise({speakSource}:{speakSource:string}){
 const [state,setState]=useState<ExerciseState>(initialExerciseState)
 const focusTargetRef=useRef<FocusTarget>(null)

 const headingRef=useRef<HTMLHeadingElement>(null)
 const positionRadioRef=useRef<HTMLInputElement>(null)
 const concernRadioRef=useRef<HTMLInputElement>(null)
 const errorId=useId()

 const topic=getTopic(state.topicId)
 const {chosen,opposing}=getPositions(topic,state.positionId)
 const concern=getConcern(chosen,state.concernId)

 const effectiveStage:ExerciseStage=
  state.stage!=='topic'&&state.stage!=='choose'&&!chosen
   ?'choose'
   :state.stage==='reflect'&&!state.skipped&&!concern
    ?'switch'
    :state.stage

 const currentStep=stepNumber(effectiveStage)

 useEffect(()=>{
  const target=focusTargetRef.current
  if(!target)return
  focusTargetRef.current=null
  if(target==='heading'){
   headingRef.current?.focus()
  }else if(target==='position'){
   positionRadioRef.current?.focus()
  }else if(target==='concern'){
   concernRadioRef.current?.focus()
  }
 },[effectiveStage,state.error])

 function handleNext(){
  const next=advanceExercise(state)
  focusTargetRef.current=next.error
   ?(effectiveStage==='choose'?'position':'concern')
   :'heading'
  setState(next)
 }

 function handleSkip(){
  const next=skipReflection(state)
  focusTargetRef.current=next.error?'position':'heading'
  setState(next)
 }

 function handleBack(){
  const next=goBackExercise(state)
  focusTargetRef.current='heading'
  setState(next)
 }

 function handleRestart(){
  focusTargetRef.current='heading'
  setState(resetExercise())
 }

 return (
  <>
   {effectiveStage==='topic'?(
    <div className="exercise-header">
     <p className="kicker">
      <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
       <path d="M12 0v24M0 12h24M3.5 3.5l17 17m-17 0 17-17" stroke="currentColor" strokeWidth="3.4"/>
      </svg>
      Practice exercise · Inspired by InteractUp
     </p>
     <h1>Switch Sides</h1>
     <p className="lead">Choose a position. Give the other side a fair hearing. See what you would change.</p>
     <p className="disclosure-note">
      Original practice exercise inspired by InteractUp’s speaking activities (such as TurnCoat and The Great Debate). Your choices stay on this page. No sign-up, recording or score.
     </p>
     <div className="actions mt-4">
      <Link className="inline-link" href="/opportunities">Browse opportunities</Link>
      <a className="inline-link" data-reviewed="" href={speakSource}>
       Read the TurnCoat report <ArrowUpRight size={17} aria-hidden="true"/>
      </a>
     </div>
    </div>
   ):(
    <div className="exercise-compact-bar">
     <div>
      <h1 className="compact-title">Switch Sides</h1>
      <p className="small compact-sub">Private practice. Nothing saved or scored.</p>
     </div>
     <div className="compact-meta-links">
      <Link className="inline-link" href="/opportunities">Browse opportunities</Link>
      <details className="source-disclosure">
       <summary>About &amp; source</summary>
       <p className="small">
        Proposed activity inspired by InteractUp’s speaking formats (TurnCoat &amp; The Great Debate).{' '}
        <a className="inline-link" data-reviewed="" href={speakSource}>
         Read the TurnCoat report <ArrowUpRight size={15} aria-hidden="true"/>
        </a>
       </p>
      </details>
     </div>
    </div>
   )}

   <div className="exercise-shell">
    <div className="exercise-progress" aria-label="Exercise progress">
     <p className="eyebrow step-counter">Step {currentStep} of 4</p>
     <ol className="step-rail">
      {stepLabels.map((label,idx)=>{
       const num=idx+1
       const statusClass=num<currentStep?'done':num===currentStep?'current':'upcoming'
       return (
        <li key={label} className={'step-pill '+statusClass} aria-current={num===currentStep?'step':undefined}>
         <span className="step-num" aria-hidden="true">{num<currentStep?<Check size={14}/>:num}</span>
         <span>{label}</span>
        </li>
       )
      })}
     </ol>
    </div>

    {effectiveStage!=='topic'&&(
     <div className="motion-banner">
      <div className="motion-meta">
       <p className="eyebrow">Question on the table · {topic.title}</p>
       <span className="motion-badge" aria-hidden="true">Two seats</span>
      </div>
      <p className="motion-text">{topic.motion}</p>
     </div>
    )}

    {effectiveStage==='topic'&&(
     <section aria-labelledby="step-heading" className="exercise-stage appear">
      <h2 id="step-heading" ref={headingRef} tabIndex={-1}>Which decision would you like to explore?</h2>
      <p className="lead">Pick a dilemma to test how an argument holds up when you take the opposite seat.</p>
      <fieldset className="choice-group">
       <legend>Choose a topic</legend>
       <div className="choice-grid">
        {switchSidesTopics.map(t=>{
         const selected=state.topicId===t.id
         return (
          <label key={t.id} className={'choice-card topic-card'+(selected?' selected':'')}>
           <input
            type="radio"
            name="topic"
            value={t.id}
            checked={selected}
            onChange={()=>setState(prev=>selectTopic(prev,t.id as TopicId))}
           />
           <span className="choice-body">
            <span className="choice-head-row">
             <span className="choice-title">{t.title}</span>
             {selected&&<span className="choice-picked"><Check size={13} aria-hidden="true"/> Selected</span>}
            </span>
            <span className="choice-motion">{t.motion}</span>
            <span className="choice-desc">{t.teaser}</span>
            <span className="seat-preview" aria-hidden="true">
             <span>{t.positions[0].shortLabel}</span>
             <ArrowLeftRight size={14}/>
             <span>{t.positions[1].shortLabel}</span>
            </span>
           </span>
          </label>
         )
        })}
       </div>
      </fieldset>
      <div className="actions stage-actions">
       <button type="button" className="button" onClick={handleNext}>
        Start practice <ArrowRight size={19} aria-hidden="true"/>
       </button>
      </div>
     </section>
    )}

    {effectiveStage==='choose'&&(
     <section aria-labelledby="step-heading" className="exercise-stage appear">
      <h2 id="step-heading" ref={headingRef} tabIndex={-1}>Which proposal would you try first?</h2>
      <p>Take a seat on one side of the question. You will explain it briefly before sitting across the table.</p>
      {state.error&&(
       <p id={errorId} className="inline-error" role="alert">{state.error}</p>
      )}
      <fieldset className="choice-group" aria-describedby={state.error?errorId:undefined}>
       <legend>Starting proposals</legend>
       <div className="choice-grid">
        {topic.positions.map((pos,idx)=>{
         const selected=state.positionId===pos.id
         return (
          <label key={pos.id} className={'choice-card'+(selected?' selected':'')}>
           <input
            ref={idx===0?positionRadioRef:undefined}
            type="radio"
            name="proposal"
            value={pos.id}
            checked={selected}
            onChange={()=>setState(prev=>selectPosition(prev,pos.id))}
           />
           <span className="choice-body">
            <span className="choice-head-row">
             <span className="seat-tag">Seat 0{idx+1}</span>
             {selected&&<span className="choice-picked"><Check size={13} aria-hidden="true"/> Selected</span>}
            </span>
            <span className="choice-title">{pos.shortLabel}</span>
            <span className="choice-desc">{pos.title}</span>
           </span>
          </label>
         )
        })}
       </div>
      </fieldset>
      <div className="actions stage-actions">
       <button type="button" className="button" onClick={handleNext}>
        Consider my choice <ArrowRight size={19} aria-hidden="true"/>
       </button>
       <button type="button" className="button outline" onClick={handleBack}>
        <ArrowLeft size={18} aria-hidden="true"/> Back
       </button>
       <button type="button" className="inline-link" onClick={handleRestart}>
        <RotateCcw size={16} aria-hidden="true"/> Start over
       </button>
      </div>
     </section>
    )}

    {effectiveStage==='explain'&&chosen&&opposing&&(
     <section aria-labelledby="step-heading" className="exercise-stage appear">
      <h2 id="step-heading" ref={headingRef} tabIndex={-1}>Make your case in one sentence, silently or aloud.</h2>
      <p className="small">No recording or text entry needed. Frame your opening reason from this seat before crossing the table.</p>
      <div className="table-mat" data-stage="explain">
       <div className="seat-track" aria-hidden="true">
        <span className="seat-node is-current">1 · {chosen.shortLabel}</span>
        <span className="seat-rail">
         <span className="seat-marker"/>
        </span>
        <span className="seat-node">2 · {opposing.shortLabel}</span>
       </div>
       <div className="table-arena">
        <article className="perspective-box first-choice-box">
         <p className="eyebrow">Your seat · {chosen.shortLabel}</p>
         <h3>{chosen.title}</h3>
         <p className="lead">{chosen.caseText}</p>
         <p className="reflection-prompt"><strong>Consider:</strong> {chosen.promptQuestion}</p>
        </article>
        <div className="table-fulcrum" aria-hidden="true">
         <span className="fulcrum-badge"><ArrowLeftRight size={18}/></span>
        </div>
        <aside className="perspective-box waiting-seat" aria-label="Opposite seat waiting">
         <p className="eyebrow">Across the table</p>
         <h3>{opposing.shortLabel}</h3>
         <p className="small">Next you will switch seats and defend the strongest case for this position.</p>
        </aside>
       </div>
      </div>
      <div className="actions stage-actions">
       <button type="button" className="button" onClick={handleNext}>
        <ArrowLeftRight size={19} aria-hidden="true"/> Switch sides
       </button>
       <button type="button" className="button outline" onClick={handleBack}>
        <ArrowLeft size={18} aria-hidden="true"/> Change my choice
       </button>
       <button type="button" className="inline-link" onClick={handleRestart}>
        <RotateCcw size={16} aria-hidden="true"/> Start over
       </button>
      </div>
     </section>
    )}

    {effectiveStage==='switch'&&chosen&&opposing&&(
     <section aria-labelledby="step-heading" className="exercise-stage">
      <h2 id="step-heading" ref={headingRef} tabIndex={-1}>Now argue for the other side.</h2>
      <p className="small">You have moved across the table. Read the opposing case at full weight, then pick what concern challenges your original view most.</p>

      <div className="table-mat is-switched-mat" data-stage="switch">
       <div className="seat-track is-switched" aria-hidden="true">
        <span className="seat-node is-paused">1 · {chosen.shortLabel}</span>
        <span className="seat-rail">
         <span className="seat-marker"/>
        </span>
        <span className="seat-node is-current">2 · {opposing.shortLabel}</span>
       </div>
       <div className="table-arena is-switched">
        <article className="perspective-box side-original is-receding">
         <div className="seat-status-row">
          <p className="eyebrow">Your first choice</p>
          <span className="seat-muted-pill">Paused</span>
         </div>
         <h3>{chosen.shortLabel}</h3>
         <p className="side-original-case">{chosen.caseText}</p>
        </article>

        <div className="table-fulcrum switched" aria-hidden="true">
         <span className="fulcrum-badge"><ArrowLeftRight size={18}/></span>
        </div>

        <article className="perspective-box side-opposing is-spotlight appear-switch">
         <div className="seat-status-row">
          <p className="eyebrow"><ArrowLeftRight size={15} aria-hidden="true"/> The other side</p>
          <span className="seat-active-pill">Now arguing</span>
         </div>
         <h3>{opposing.shortLabel}</h3>
         <p className="lead">{opposing.caseText}</p>
        </article>
       </div>
      </div>

      <div className="concern-section appear-notes">
       <h3>What is the strongest concern about your first choice?</h3>
       {state.error&&(
        <p id={errorId} className="inline-error" role="alert">{state.error}</p>
       )}
       <fieldset className="choice-group" aria-describedby={state.error?errorId:undefined}>
        <legend>Concerns raised against {chosen.shortLabel.toLowerCase()}</legend>
        <div className="choice-grid">
         {chosen.concerns.map((c,idx)=>{
          const selected=state.concernId===c.id
          return (
           <label key={c.id} className={'choice-card objection-card'+(selected?' selected':'')}>
            <input
             ref={idx===0?concernRadioRef:undefined}
             type="radio"
             name="concern"
             value={c.id}
             checked={selected}
             onChange={()=>setState(prev=>selectConcern(prev,c.id))}
            />
            <span className="choice-body">
             <span className="choice-head-row">
              <span className="seat-tag">Objection 0{idx+1}</span>
              {selected&&<span className="choice-picked"><Check size={13} aria-hidden="true"/> Selected</span>}
             </span>
             <span className="choice-title">{c.label}</span>
            </span>
           </label>
          )
         })}
        </div>
       </fieldset>
       <div className="actions stage-actions">
        <button type="button" className="button" onClick={handleNext}>
         See a possible revision <ArrowRight size={19} aria-hidden="true"/>
        </button>
        <button type="button" className="button outline" onClick={handleSkip}>
         Skip reflection
        </button>
        <button type="button" className="inline-link" onClick={handleBack}>
         <ArrowLeft size={16} aria-hidden="true"/> Back
        </button>
        <button type="button" className="inline-link" onClick={handleRestart}>
         <RotateCcw size={16} aria-hidden="true"/> Start over
        </button>
       </div>
      </div>
     </section>
    )}

    {effectiveStage==='reflect'&&chosen&&opposing&&(
     <section aria-labelledby="step-heading" className="exercise-stage appear">
      <span className="badge programme"><Check size={14} aria-hidden="true"/> Practice complete</span>
      <h2 id="step-heading" ref={headingRef} tabIndex={-1} className="mt-4">What would you keep or change?</h2>
      <p className="small">Nothing was scored, recorded or saved. Your answers stay on this page.</p>

      <div className="sides-comparison">
       <article className="perspective-box side-original">
        <p className="eyebrow">Your first choice</p>
        <h3>{chosen.shortLabel}</h3>
        <p>{chosen.caseText}</p>
       </article>
       <article className="perspective-box side-balanced">
        <p className="eyebrow">The other side</p>
        <h3>{opposing.shortLabel}</h3>
        <p>{opposing.caseText}</p>
       </article>
      </div>

      <div className="bridge-marker" aria-hidden="true">
       <span>Finding common ground</span>
      </div>

      {concern?(
       <div className="task revision-slip appear-slip">
        <p className="eyebrow"><Sparkles size={14} aria-hidden="true"/> Concern noted · {concern.label}</p>
        <h3>One practical revision</h3>
        <p className="lead">{concern.revision}</p>
        <p className="reflection-prompt"><strong>Reflect:</strong> {concern.reflectionFollowUp} Would this change your original decision? Why?</p>
       </div>
      ):(
       <div className="task revision-slip appear-slip">
        <p className="eyebrow">Reflection skipped</p>
        <h3>Which risk would you check before deciding?</h3>
        <p>Look at both positions above and decide what small safeguard you would test first if you tried your proposal.</p>
       </div>
      )}

      <div className="next-paths ruled">
       <h3>Where to take this next</h3>
       <ul className="rows">
        <li>
         <Link href={topic.nextSteps.primary.href}>
          <div>
           <span className="badge programme">Recommended pathway</span>
          </div>
          <div>
           <h4 className="row-title">{topic.nextSteps.primary.label}</h4>
           <p>{topic.nextSteps.primary.note}</p>
          </div>
          <ArrowRight className="row-arrow" aria-hidden="true"/>
         </Link>
        </li>
        <li>
         <Link href={topic.nextSteps.secondary.href}>
          <div>
           <span className="badge">Campus format</span>
          </div>
          <div>
           <h4 className="row-title">{topic.nextSteps.secondary.label}</h4>
           <p>{topic.nextSteps.secondary.note}</p>
          </div>
          <ArrowRight className="row-arrow" aria-hidden="true"/>
         </Link>
        </li>
        {topic.nextSteps.tertiary&&(
         <li>
          <Link href={topic.nextSteps.tertiary.href}>
           <div>
            <span className="badge">Partner brief</span>
           </div>
           <div>
            <h4 className="row-title">{topic.nextSteps.tertiary.label}</h4>
            <p>{topic.nextSteps.tertiary.note}</p>
           </div>
           <ArrowRight className="row-arrow" aria-hidden="true"/>
          </Link>
         </li>
        )}
        {topic.nextSteps.historical&&(
         <li>
          <Link href={topic.nextSteps.historical.href}>
           <div>
            <span className="badge past">Past stage</span>
           </div>
           <div>
            <h4 className="row-title">{topic.nextSteps.historical.label}</h4>
            <p>{topic.nextSteps.historical.note}</p>
           </div>
           <ArrowRight className="row-arrow" aria-hidden="true"/>
          </Link>
         </li>
        )}
       </ul>
      </div>

      <div className="actions stage-actions">
       <button type="button" className="button" onClick={handleRestart}>
        <RotateCcw size={18} aria-hidden="true"/> Try again
       </button>
       <button type="button" className="button outline" onClick={handleBack}>
        <ArrowLeft size={18} aria-hidden="true"/> Back
       </button>
       <Link className="inline-link" href="/opportunities">Browse all opportunities</Link>
      </div>
     </section>
    )}
   </div>
  </>
 )
}
