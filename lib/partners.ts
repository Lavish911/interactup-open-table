export type PartnerAudience='college'|'brand'

export type CollegeFormat='chapter'|'immersion'|'discussion'
export type BrandFormat='challenge'|'project'|'sponsorship'
export type PartnerFormat=CollegeFormat|BrandFormat

export interface FormatOption<T extends string=string>{
 key:T
 label:string
 status:'Published offer'|'Published category'|'Proposed conversation'
 opener:string
 summary:string
}

export interface ContextFieldConfig{
 key:string
 label:string
 placeholder:string
 draftPrefix:string
}

export const MAX_CONTEXT_LENGTH=100

export const collegeFormats:readonly FormatOption<CollegeFormat>[]=[
 {
  key:'chapter',
  label:'Campus chapter (published format)',
  status:'Published offer',
  opener:'We are exploring an InteractUp campus chapter and would like to understand faculty and student responsibilities.',
  summary:'Competitions, student projects and leadership activities organised around campus participation. Dates and scope require confirmation.'
 },
 {
  key:'immersion',
  label:'New Delhi immersion (published programme)',
  status:'Published offer',
  opener:'We are considering the New Delhi immersion and would like a current itinerary, inclusions and indicative quote.',
  summary:'Outlines a New Delhi visit, institutional exposure and starting estimates on InteractUp’s official immersion page.'
 },
 {
  key:'discussion',
  label:'Campus discussion workshop (proposed format)',
  status:'Proposed conversation',
  opener:'Could we discuss a student workshop where participants practise arguing both sides of a question?',
  summary:'A proposed perspective-switching campus workshop built around a student question like Switch Sides.'
 }
]

export const brandFormats:readonly FormatOption<BrandFormat>[]=[
 {
  key:'challenge',
  label:'Student case challenge (published category / proposed brief)',
  status:'Published category',
  opener:'Could we discuss a student case challenge with a clear learning objective and feedback from our team?',
  summary:'Define a real question students can tackle, clear evaluation criteria, mentor feedback timing and participant takeaways.'
 },
 {
  key:'project',
  label:'Field or campus project (published category / proposed scope)',
  status:'Published category',
  opener:'Could we explore a supervised field or campus project and discuss its scope, consent process and possible output?',
  summary:'Discuss campus or market research scope, training, sample boundaries, supervision, respondent consent and summary output.'
 },
 {
  key:'sponsorship',
  label:'Sponsorship or access support (proposed conversation)',
  status:'Proposed conversation',
  opener:'Is there a suitable activity where our organisation could support access, materials or mentoring?',
  summary:'Explore supporting student access, materials or mentoring. Commercial terms, recognition and availability have no fixed tiers and remain open.'
 }
]

export const collegeFields:readonly ContextFieldConfig[]=[
 {key:'learningObjective',label:'Learning objective (optional)',placeholder:'e.g. Practise structured discussion across departments',draftPrefix:'Learning objective'},
 {key:'cohort',label:'Approximate cohort (optional)',placeholder:'e.g. 40–60 undergraduate students',draftPrefix:'Approximate cohort'},
 {key:'month',label:'Preferred month (optional)',placeholder:'e.g. February 2027',draftPrefix:'Preferred month'}
]

export const brandFields:readonly ContextFieldConfig[]=[
 {key:'objective',label:'Objective (optional)',placeholder:'e.g. Understand how students evaluate entry-level fintech tools',draftPrefix:'Objective'},
 {key:'benefit',label:'Participant benefit (optional)',placeholder:'e.g. Written feedback from product leads and a portfolio brief',draftPrefix:'Participant benefit'},
 {key:'output',label:'Proposed output (optional)',placeholder:'e.g. Short student presentations followed by mentor notes',draftPrefix:'Proposed output'},
 {key:'timeframe',label:'Timeframe (optional)',placeholder:'e.g. Four weeks in Q1 2027',draftPrefix:'Timeframe'}
]

const closingLines:Record<PartnerAudience,string>={
 college:'What dates, supervision, accessibility arrangements and costs should our faculty consider? Please let us know the next step.',
 brand:'How could we agree on participant benefit, responsibilities, timing and appropriate reporting? Please let us know the next step.'
}

export function resolvePartnerFormat(audience:PartnerAudience,raw?:string|string[]):PartnerFormat{
 const value=(Array.isArray(raw)?raw[0]:raw||'').trim().toLowerCase()
 if(audience==='college'){
  return collegeFormats.find(f=>f.key===value)?.key||'chapter'
 }
 return brandFormats.find(f=>f.key===value)?.key||'challenge'
}

export function validateContextValues(
 audience:PartnerAudience,
 values:Record<string,string>
):Record<string,string>{
 const fields=audience==='college'?collegeFields:brandFields
 const errors:Record<string,string>={}
 for(const field of fields){
  const raw=values[field.key]||''
  if(raw.length>MAX_CONTEXT_LENGTH){
   errors[field.key]=`Keep ${field.label.replace(' (optional)','').toLowerCase()} within ${MAX_CONTEXT_LENGTH} characters (currently ${raw.length}).`
  }
 }
 return errors
}

export function hasSensitivePattern(values:Record<string,string>):boolean{
 const emailOrPhone=/([^\s@]+@[^\s@]+\.[^\s@]+|\+?\d[\d\s-]{8,}\d)/
 return Object.values(values).some(v=>emailOrPhone.test(v))
}

export function buildEnquiryDraft(
 audience:PartnerAudience,
 formatKey:PartnerFormat,
 values:Record<string,string>={}
):string{
 const formats=audience==='college'?collegeFormats:brandFormats
 const fields=audience==='college'?collegeFields:brandFields
 const selected=formats.find(f=>f.key===formatKey)||formats[0]
 const contextLines=fields
  .map(field=>{
   const trimmed=(values[field.key]||'').replace(/\s+/g,' ').trim().slice(0,MAX_CONTEXT_LENGTH)
   return trimmed?`${field.draftPrefix}: ${trimmed}`:''
  })
  .filter(Boolean)

 const parts=[
  'Hello InteractUp,',
  '',
  selected.opener,
  ...(contextLines.length?['',...contextLines]:[]),
  '',
  closingLines[audience]
 ]
 return parts.join('\n')
}
