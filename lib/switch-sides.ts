export type TopicId='beginners'|'prototype'

export interface ConcernOption{
 id:string
 label:string
 revision:string
 reflectionFollowUp:string
}

export interface PositionOption{
 id:string
 shortLabel:string
 title:string
 caseText:string
 promptQuestion:string
 concerns:readonly [ConcernOption,ConcernOption]
}

export interface SwitchSidesTopic{
 id:TopicId
 priority:'P0'|'P1'
 title:string
 teaser:string
 motion:string
 positions:readonly [PositionOption,PositionOption]
 nextSteps:{
  primary:{href:string;label:string;note:string}
  secondary:{href:string;label:string;note:string}
  tertiary?:{href:string;label:string;note:string}
  historical?:{href:string;label:string;note:string}
 }
}

export const switchSidesTopics:readonly SwitchSidesTopic[]=[
 {
  id:'beginners',
  priority:'P0',
  title:'Making room for beginners',
  teaser:'Compare a dedicated monthly beginner session with keeping every club meeting mixed.',
  motion:'Should a campus club reserve one meeting a month for complete beginners?',
  positions:[
   {
    id:'dedicated',
    shortLabel:'Reserve one meeting',
    title:'Reserve one meeting a month for beginners',
    caseText:'A predictable first session gives newcomers time to ask basic questions without feeling they are holding up regular members.',
    promptQuestion:'What would help a first-time visitor take part?',
    concerns:[
     {
      id:'separated',
      label:'Beginners might feel separated.',
      revision:'Keep the beginner session and end it with a short paired activity led by a returning member.',
      reflectionFollowUp:'Would that preserve the welcome you wanted?'
     },
     {
      id:'lost-practice',
      label:'Regular members lose practice time.',
      revision:'Reserve the first part of one meeting for orientation, then bring everyone together for the main exercise.',
      reflectionFollowUp:'Would splitting one meeting keep both groups moving?'
     }
    ]
   },
   {
    id:'mixed',
    shortLabel:'Keep every meeting mixed',
    title:'Keep every meeting open and mixed',
    caseText:'Beginners can learn by watching experienced members, and regulars gain practice explaining how they work.',
    promptQuestion:'How would you keep experienced voices from taking over?',
    concerns:[
     {
      id:'never-speak',
      label:'A newcomer might never speak.',
      revision:'Start mixed meetings in pairs and offer each newcomer the first turn, with a clear option to pass.',
      reflectionFollowUp:'Would a paired first turn lower the barrier without isolating anyone?'
     },
     {
      id:'assumed-pace',
      label:'The pace may assume too much.',
      revision:'Send a short primer beforehand and set aside a question break before the group discussion.',
      reflectionFollowUp:'Would a short primer give newcomers enough context to join in?'
     }
    ]
   }
  ],
  nextSteps:{
   primary:{
    href:'/opportunities/fluency-sessions',
    label:'Explore Fluency Sessions',
    note:'Separate weekly speaking programme with selective invitation — not an automatic follow-on from this exercise.'
   },
   secondary:{
    href:'/colleges?format=discussion#enquiry',
    label:'Discuss this on campus',
    note:'Prepare a faculty enquiry about a proposed student discussion workshop.'
   },
   historical:{
    href:'/opportunities/great-debate',
    label:'See The Great Debate (past stage)',
    note:'Historical reference from 13 Dec 2026 showing how assigned positions were structured.'
   }
  }
 },
 {
  id:'prototype',
  priority:'P1',
  title:'The first product test',
  teaser:'Weigh testing an early rough sketch against running open problem interviews first.',
  motion:'Should a student team show a rough prototype before interviewing potential users?',
  positions:[
   {
    id:'prototype-first',
    shortLabel:'Show the prototype first',
    title:'Show a rough prototype early',
    caseText:'Seeing a concrete example can uncover confusion that an abstract conversation misses.',
    promptQuestion:'What would you watch someone try to do?',
    concerns:[
     {
      id:'leads-answer',
      label:'The prototype may lead the answer.',
      revision:'Ask about the last real incident before revealing the sketch, then compare the two accounts.',
      reflectionFollowUp:'Would separating memory from reaction give you cleaner evidence?'
     },
     {
      id:'consumes-week',
      label:'Building could consume the week.',
      revision:'Limit the first version to a paper sketch of one task and list the assumption it tests.',
      reflectionFollowUp:'Would a single-task paper sketch test the risk without delaying feedback?'
     }
    ]
   },
   {
    id:'interview-first',
    shortLabel:'Interview people first',
    title:'Interview potential users before sketching',
    caseText:'Hearing about an everyday problem before revealing a solution can uncover a need the team overlooked.',
    promptQuestion:'What would you ask about the last time the problem occurred?',
    concerns:[
     {
      id:'hard-to-imagine',
      label:'People may struggle to imagine it.',
      revision:'After the interview, draw one suggested solution together and ask what would still be difficult.',
      reflectionFollowUp:'Would sketching together keep the conversation grounded in their real habit?'
     },
     {
      id:'delays-action',
      label:'Interviews might delay action.',
      revision:'Pick one uncertainty and a stopping point for interviews, then test a rough draft against what you heard.',
      reflectionFollowUp:'Would a fixed stopping point keep discovery moving toward a test?'
     }
    ]
   }
  ],
  nextSteps:{
   primary:{
    href:'/opportunities/startup-launchpad',
    label:'Explore Startup Launchpad',
    note:'Peer discussion for early ideas — no venture funding, selection or mentor match is guaranteed.'
   },
   secondary:{
    href:'/colleges?format=discussion#enquiry',
    label:'Discuss a campus workshop',
    note:'Prepare a college enquiry around structured student workshops.'
   },
   tertiary:{
    href:'/brands?format=challenge#enquiry',
    label:'Explore a student challenge',
    note:'See how an organisation can scope a learning brief with clear student benefit.'
   }
  }
 }
]

export type ExerciseStage='topic'|'choose'|'explain'|'switch'|'reflect'

export interface ExerciseState{
 stage:ExerciseStage
 topicId:TopicId
 positionId:string|null
 concernId:string|null
 skipped:boolean
 error:string|null
}

export const initialExerciseState:ExerciseState={
 stage:'topic',
 topicId:'beginners',
 positionId:null,
 concernId:null,
 skipped:false,
 error:null
}

export function getTopic(id:TopicId):SwitchSidesTopic{
 return switchSidesTopics.find(t=>t.id===id)||switchSidesTopics[0]
}

export function getPositions(topic:SwitchSidesTopic,positionId:string|null){
 const chosen=topic.positions.find(p=>p.id===positionId)||null
 const opposing=chosen?topic.positions.find(p=>p.id!==chosen.id)||null:null
 return {chosen,opposing}
}

export function getConcern(position:PositionOption|null,concernId:string|null):ConcernOption|null{
 if(!position||!concernId)return null
 return position.concerns.find(c=>c.id===concernId)||null
}

export function stepNumber(stage:ExerciseStage):1|2|3|4{
 if(stage==='topic')return 1
 if(stage==='choose'||stage==='explain')return 2
 if(stage==='switch')return 3
 return 4
}

export function selectTopic(state:ExerciseState,topicId:TopicId):ExerciseState{
 if(state.topicId===topicId)return {...state,error:null}
 return {...state,topicId,positionId:null,concernId:null,skipped:false,error:null}
}

export function selectPosition(state:ExerciseState,positionId:string):ExerciseState{
 if(state.positionId===positionId)return {...state,error:null}
 return {...state,positionId,concernId:null,skipped:false,error:null}
}

export function selectConcern(state:ExerciseState,concernId:string):ExerciseState{
 return {...state,concernId,skipped:false,error:null}
}

export function advanceExercise(state:ExerciseState):ExerciseState{
 const topic=getTopic(state.topicId)
 if(state.stage==='topic'){
  return {...state,stage:'choose',error:null}
 }
 if(state.stage==='choose'){
  const {chosen}=getPositions(topic,state.positionId)
  if(!chosen){
   return {...state,error:'Choose one of the two proposals to continue'}
  }
  return {...state,stage:'explain',error:null}
 }
 if(state.stage==='explain'){
  const {chosen}=getPositions(topic,state.positionId)
  if(!chosen)return {...state,stage:'choose',error:'Choose one of the two proposals to continue'}
  return {...state,stage:'switch',error:null}
 }
 if(state.stage==='switch'){
  const {chosen}=getPositions(topic,state.positionId)
  const concern=getConcern(chosen,state.concernId)
  if(!concern){
   return {...state,error:'Choose a concern or skip reflection'}
  }
  return {...state,stage:'reflect',skipped:false,error:null}
 }
 return state
}

export function skipReflection(state:ExerciseState):ExerciseState{
 const topic=getTopic(state.topicId)
 const {chosen}=getPositions(topic,state.positionId)
 if(!chosen)return {...state,stage:'choose',error:'Choose one of the two proposals to continue'}
 return {...state,stage:'reflect',concernId:null,skipped:true,error:null}
}

export function goBackExercise(state:ExerciseState):ExerciseState{
 if(state.stage==='choose')return {...state,stage:'topic',error:null}
 if(state.stage==='explain')return {...state,stage:'choose',error:null}
 if(state.stage==='switch')return {...state,stage:'explain',error:null}
 if(state.stage==='reflect')return {...state,stage:'switch',error:null}
 return state
}

export function resetExercise():ExerciseState{
 return {...initialExerciseState}
}
