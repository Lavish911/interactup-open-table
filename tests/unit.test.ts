import assert from 'node:assert/strict'
import {describe,it} from 'node:test'
import {checked,goals,items,sources,type Item} from '../lib/content'
import {boundary,day,lookup,reviewed,search,states,status} from '../lib/discovery'
import {
 buildEnquiryDraft,
 hasSensitivePattern,
 resolvePartnerFormat,
 validateContextValues
} from '../lib/partners'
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
 switchSidesTopics
} from '../lib/switch-sides'

const DEC_15_NOON=Date.parse('2026-12-15T12:00:00+05:30')

describe('catalogue integrity and editorial boundaries',()=>{
 it('contains seven unique valid records with approved HTTPS sources and no forbidden links',()=>{
  assert.equal(items.length,7)
  const slugs=new Set(items.map(i=>i.slug))
  assert.equal(slugs.size,7)

  const forbidden=[
   'EJ5njy2RpcLyCZdo7',
   'u7ybJGzvtaaZyimN9',
   'HYiU5XBBmQqhFTzx6',
   'chat.whatsapp.com'
  ]
  for(const url of Object.values(sources)){
   assert.ok(url.startsWith('https://'),`Expected HTTPS URL: ${url}`)
   for(const bad of forbidden){
    assert.ok(!url.includes(bad),`Forbidden URL leaked: ${url}`)
   }
  }

  for(const item of items){
   assert.ok(goals.includes(item.goal))
   assert.ok(item.source.startsWith('https://'))
   assert.ok(item.related.startsWith('/'))
   if(item.cutoff){
    assert.ok(item.cutoff.endsWith('+05:30'),`${item.slug} cutoff must use +05:30 IST offset`)
    assert.ok(Number.isFinite(Date.parse(item.cutoff)))
   }
  }
 })
})

describe('date and availability status rules',()=>{
 it('derives 4 programmes, 1 check, 2 past and 0 open on 15 Dec 2026 noon IST',()=>{
  const counts=items.reduce<Record<string,number>>((acc,item)=>{
   const s=status(item,DEC_15_NOON)
   acc[s]=(acc[s]||0)+1
   return acc
  },{})
  assert.deepEqual(counts,{programme:4,check:1,past:2})
 })

 it('treats Great Debate and Committee Selection as past on 15 Dec 2026 despite later host dates',()=>{
  assert.equal(status(lookup('great-debate')!,DEC_15_NOON),'past')
  assert.equal(status(lookup('committee-selection')!,DEC_15_NOON),'past')
 })

 it('demotes a confirmed dated listing after 24 hours and marks past at exact cutoff',()=>{
  const base=lookup('valuation-vanguard')!
  assert.equal(status(base,DEC_15_NOON),'check')

  const confirmedItem:Item={...base,confirmed:'2026-12-15T10:00:00+05:30'}
  assert.equal(status(confirmedItem,Date.parse('2026-12-15T10:01:00+05:30')),'open')
  assert.equal(status(confirmedItem,Date.parse('2026-12-16T10:00:00+05:30')),'check')

  const lateConfirm:Item={...base,confirmed:'2027-01-31T00:00:00+05:30'}
  assert.equal(status(lateConfirm,Date.parse('2027-01-31T06:47:59+05:30')),'open')
  assert.equal(status(lateConfirm,Date.parse('2027-01-31T06:48:00+05:30')),'past')

  const conflicted:Item={...confirmedItem,conflict:true}
  assert.equal(status(conflicted,Date.parse('2026-12-15T10:01:00+05:30')),'check')
 })

 it('expires contact verification strictly after 7 days and computes next boundary',()=>{
  const start=Date.parse(checked)
  assert.equal(reviewed(start-1),false)
  assert.equal(reviewed(start),true)
  assert.equal(reviewed(start+7*day-1),true)
  assert.equal(reviewed(start+7*day),false)

  const next=boundary(DEC_15_NOON)
  assert.equal(next,start+7*day)
 })
})

describe('opportunity search, filtering and ordering',()=>{
 it('matches multi-token whitespace/case queries and handles empty states',()=>{
  const mind=search({q:'PEER   teaching'},DEC_15_NOON)
  assert.deepEqual(mind.rows.map(r=>r.slug),['mind-nutrients'])

  const none=search({q:'zebra'},DEC_15_NOON)
  assert.equal(none.rows.length,0)

  const markup=search({q:'<script>alert(1)</script>'},DEC_15_NOON)
  assert.equal(markup.rows.length,0)
 })

 it('filters by goal and status and ignores unknown or repeated extra values',()=>{
  const meet=search({goal:'Meet'},DEC_15_NOON)
  assert.deepEqual(meet.rows.map(r=>r.slug),['professional-community'])

  const debate=search({goal:'speak',status:'past'},DEC_15_NOON)
  assert.deepEqual(debate.rows.map(r=>r.slug),['great-debate'])

  const repeated=search({goal:['build','speak']},DEC_15_NOON)
  assert.equal(repeated.goal,'Build')

  const unknown=search({goal:'invalid',status:'bogus'},DEC_15_NOON)
  assert.equal(unknown.rows.length,7)
  assert.equal(unknown.goal,'')
  assert.equal(unknown.filter,'')

  const open=search({status:'open'},DEC_15_NOON)
  assert.equal(open.rows.length,0)
  assert.deepEqual(Object.keys(states),['open','programme','check','past'])
 })

 it('orders programmes alphabetically, then check details, then past newest first',()=>{
  const all=search({},DEC_15_NOON)
  assert.deepEqual(all.rows.map(r=>r.slug),[
   'fluency-sessions',
   'mind-nutrients',
   'professional-community',
   'startup-launchpad',
   'valuation-vanguard',
   'great-debate',
   'committee-selection'
  ])
 })
})

describe('Switch Sides state progression and recovery',()=>{
 it('completes all 4 paths on Topic A and Topic B with opposing positions and matching revisions',()=>{
  for(const topic of switchSidesTopics){
   assert.equal(topic.positions.length,2)
   for(const pos of topic.positions){
    assert.equal(pos.concerns.length,2)
    for(const concern of pos.concerns){
     let s=selectTopic(initialExerciseState,topic.id)
     assert.equal(stepNumber(s.stage),1)
     s=advanceExercise(s)
     assert.equal(s.stage,'choose')
     assert.equal(stepNumber(s.stage),2)

     s=selectPosition(s,pos.id)
     s=advanceExercise(s)
     assert.equal(s.stage,'explain')
     assert.equal(stepNumber(s.stage),2)

     s=advanceExercise(s)
     assert.equal(s.stage,'switch')
     assert.equal(stepNumber(s.stage),3)

     const {chosen,opposing}=getPositions(getTopic(s.topicId),s.positionId)
     assert.equal(chosen?.id,pos.id)
     assert.ok(opposing&&opposing.id!==pos.id)

     s=selectConcern(s,concern.id)
     s=advanceExercise(s)
     assert.equal(s.stage,'reflect')
     assert.equal(stepNumber(s.stage),4)
     assert.equal(getConcern(chosen,s.concernId)?.revision,concern.revision)
    }
   }
  }
 })

 it('validates missing selections, supports skip, back navigation, topic change clearing and reset',()=>{
  let s=advanceExercise(initialExerciseState)
  const errPos=advanceExercise(s)
  assert.equal(errPos.stage,'choose')
  assert.equal(errPos.error,'Choose one of the two proposals to continue')

  s=selectPosition(errPos,'dedicated')
  s=advanceExercise(s) // explain
  s=advanceExercise(s) // switch
  const errCon=advanceExercise(s)
  assert.equal(errCon.stage,'switch')
  assert.equal(errCon.error,'Choose a concern or skip reflection')

  const skipped=skipReflection(errCon)
  assert.equal(skipped.stage,'reflect')
  assert.equal(skipped.skipped,true)
  assert.equal(skipped.concernId,null)

  const backToSwitch=goBackExercise(skipped)
  assert.equal(backToSwitch.stage,'switch')
  const backToExplain=goBackExercise(backToSwitch)
  assert.equal(backToExplain.stage,'explain')
  const backToChoose=goBackExercise(backToExplain)
  assert.equal(backToChoose.stage,'choose')
  assert.equal(backToChoose.positionId,'dedicated')
  const backToTopic=goBackExercise(backToChoose)
  assert.equal(backToTopic.stage,'topic')

  const switchedTopic=selectTopic(backToChoose,'prototype')
  assert.equal(switchedTopic.positionId,null)
  assert.equal(switchedTopic.concernId,null)

  assert.deepEqual(resetExercise(),initialExerciseState)
 })
})

describe('partner format resolution, validation and draft assembly',()=>{
 it('resolves allowlisted formats and falls back safely on invalid values',()=>{
  assert.equal(resolvePartnerFormat('college','discussion'),'discussion')
  assert.equal(resolvePartnerFormat('college','IMMERSION'),'immersion')
  assert.equal(resolvePartnerFormat('college','challenge'),'chapter')
  assert.equal(resolvePartnerFormat('college',['immersion','chapter']),'immersion')

  assert.equal(resolvePartnerFormat('brand','sponsorship'),'sponsorship')
  assert.equal(resolvePartnerFormat('brand','chapter'),'challenge')
 })

 it('composes clean college and brand drafts without mixing copy or blank lines',()=>{
  const collegeDraft=buildEnquiryDraft('college','discussion',{
   learningObjective:'  Practise structured debate ',
   cohort:'   ',
   month:'February 2027'
  })
  assert.match(collegeDraft,/^Hello InteractUp,/)
  assert.match(collegeDraft,/arguing both sides of a question\?/)
  assert.match(collegeDraft,/Learning objective: Practise structured debate/)
  assert.doesNotMatch(collegeDraft,/Approximate cohort:/)
  assert.match(collegeDraft,/Preferred month: February 2027/)
  assert.match(collegeDraft,/faculty consider\?/)
  assert.doesNotMatch(collegeDraft,/participant benefit/i)

  const brandDraft=buildEnquiryDraft('brand','challenge',{
   objective:'Test student fintech UX',
   benefit:'Mentor review',
   output:'10-minute presentation',
   timeframe:'Q1 2027'
  })
  assert.match(brandDraft,/student case challenge/)
  assert.match(brandDraft,/Objective: Test student fintech UX/)
  assert.match(brandDraft,/Participant benefit: Mentor review/)
  assert.match(brandDraft,/Proposed output: 10-minute presentation/)
  assert.match(brandDraft,/Timeframe: Q1 2027/)
  assert.match(brandDraft,/appropriate reporting\?/)
  assert.doesNotMatch(brandDraft,/faculty/i)
 })

 it('validates character limits and flags accidental personal emails or phone numbers',()=>{
  const over='x'.repeat(101)
  const errs=validateContextValues('college',{learningObjective:over})
  assert.ok(errs.learningObjective?.includes('100 characters'))

  const ok=validateContextValues('college',{learningObjective:'x'.repeat(100)})
  assert.deepEqual(ok,{})

  assert.equal(hasSensitivePattern({objective:'40-60 students in Feb 2027'}),false)
  assert.equal(hasSensitivePattern({objective:'reach out at user@college.edu'}),true)
  assert.equal(hasSensitivePattern({objective:'call 9876543210'}),true)
 })
})
