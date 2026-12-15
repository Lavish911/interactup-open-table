'use client'
import {useEffect,useId,useRef,useState} from 'react'
import Link from 'next/link'
import {ArrowLeft,ArrowLeftRight,ArrowRight,Check,RotateCcw} from 'lucide-react'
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

export default function SwitchSidesExercise(){
 const [state,setState]=useState<ExerciseState>(initialExerciseState)
 const focusTargetRef=useRef<FocusTarget>(null)

 const headingRef=useRef<HTMLHeadingElement>(null)
 const positionRadioRef=useRef<HTMLInputElement>(null)
 const concernRadioRef=useRef<HTMLInputElement>(null)
 const errorId=useId()

 const topic=getTopic(state.topicId)
 const {chosen,opposing}=getPositions(topic,state.positionId)
 const concern=getConcern(chosen,state.concernId)

 // Repair invalid state defensively by jumping to first incomplete stage.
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
     <p className="eyebrow">Question on the table</p>
     <p className="motion-text">{topic.motion}</p>
    </div>
   )}

   {effectiveStage==='topic'&&(
    <section aria-labelledby="step-heading" className="exercise-stage appear">
     <h2 id="step-heading" ref={headingRef} tabIndex={-1}>Which decision would you like to explore?</h2>
     <p className="lead">Pick one prompt to test how an argument holds up when you swap sides.</p>
     <fieldset className="choice-group">
      <legend>Choose a topic</legend>
      <div className="choice-grid">
       {switchSidesTopics.map(t=>(
        <label key={t.id} className={'choice-card'+(state.topicId===t.id?' selected':'')}>
         <input
          type="radio"
          name="topic"
          value={t.id}
          checked={state.topicId===t.id}
          onChange={()=>setState(prev=>selectTopic(prev,t.id as TopicId))}
         />
         <span className="choice-body">
          <span className="choice-title">{t.title}</span>
          <span className="choice-motion">{t.motion}</span>
          <span className="choice-desc">{t.teaser}</span>
         </span>
        </label>
       ))}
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
     <p>Select one starting proposal. Next you will consider the strongest reason for it before switching sides.</p>
     {state.error&&(
      <p id={errorId} className="inline-error" role="alert">{state.error}</p>
     )}
     <fieldset className="choice-group" aria-describedby={state.error?errorId:undefined}>
      <legend>Starting proposals</legend>
      <div className="choice-grid">
       {topic.positions.map((pos,idx)=>(
        <label key={pos.id} className={'choice-card'+(state.positionId===pos.id?' selected':'')}>
         <input
          ref={idx===0?positionRadioRef:undefined}
          type="radio"
          name="proposal"
          value={pos.id}
          checked={state.positionId===pos.id}
          onChange={()=>setState(prev=>selectPosition(prev,pos.id))}
         />
         <span className="choice-body">
          <span className="choice-title">{pos.shortLabel}</span>
          <span className="choice-desc">{pos.title}</span>
         </span>
        </label>
       ))}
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

   {effectiveStage==='explain'&&chosen&&(
    <section aria-labelledby="step-heading" className="exercise-stage appear">
     <h2 id="step-heading" ref={headingRef} tabIndex={-1}>Make your case in one sentence, silently or aloud.</h2>
     <p className="small">No recording or text entry needed. Take a moment to frame your opening reason before testing the opposite view.</p>
     <article className="perspective-box first-choice-box">
      <p className="eyebrow">Your first choice · {chosen.shortLabel}</p>
      <h3>{chosen.title}</h3>
      <p className="lead">{chosen.caseText}</p>
      <p className="reflection-prompt"><strong>Consider:</strong> {chosen.promptQuestion}</p>
     </article>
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
     <div className="sides-comparison">
      <article className="perspective-box side-original">
       <p className="eyebrow">Your first choice</p>
       <h3>{chosen.shortLabel}</h3>
       <p className="side-original-case">{chosen.caseText}</p>
      </article>
      <article className="perspective-box side-opposing appear-switch">
       <p className="eyebrow"><ArrowLeftRight size={15} aria-hidden="true"/> The other side</p>
       <h3>{opposing.shortLabel}</h3>
       <p className="lead">{opposing.caseText}</p>
      </article>
     </div>

     <div className="concern-section">
      <h3>What is the strongest concern about your first choice?</h3>
      {state.error&&(
       <p id={errorId} className="inline-error" role="alert">{state.error}</p>
      )}
      <fieldset className="choice-group" aria-describedby={state.error?errorId:undefined}>
       <legend>Concerns raised against {chosen.shortLabel.toLowerCase()}</legend>
       <div className="choice-grid">
        {chosen.concerns.map((c,idx)=>(
         <label key={c.id} className={'choice-card'+(state.concernId===c.id?' selected':'')}>
          <input
           ref={idx===0?concernRadioRef:undefined}
           type="radio"
           name="concern"
           value={c.id}
           checked={state.concernId===c.id}
           onChange={()=>setState(prev=>selectConcern(prev,c.id))}
          />
          <span className="choice-body">
           <span className="choice-title">{c.label}</span>
          </span>
         </label>
        ))}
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
      <article className="perspective-box side-opposing">
       <p className="eyebrow">The other side</p>
       <h3>{opposing.shortLabel}</h3>
       <p>{opposing.caseText}</p>
      </article>
     </div>

     {concern?(
      <div className="task revision-slip">
       <p className="eyebrow">Concern noted · {concern.label}</p>
       <h3>One practical revision</h3>
       <p className="lead">{concern.revision}</p>
       <p className="reflection-prompt"><strong>Reflect:</strong> {concern.reflectionFollowUp} Would this change your original decision? Why?</p>
      </div>
     ):(
      <div className="task revision-slip">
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
           <span className="badge">Past stage</span>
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
 )
}
