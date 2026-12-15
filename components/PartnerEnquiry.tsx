'use client'
import {useId,useRef,useState} from 'react'
import {AlertCircle,Check,Copy,RotateCcw} from 'lucide-react'
import {External} from '@/components/Common'
import {number,sources} from '@/lib/content'
import {
 MAX_CONTEXT_LENGTH,
 brandFields,
 brandFormats,
 buildEnquiryDraft,
 collegeFields,
 collegeFormats,
 hasSensitivePattern,
 validateContextValues,
 type PartnerAudience,
 type PartnerFormat
} from '@/lib/partners'

type Props={
 audience:PartnerAudience
 initialFormat:PartnerFormat
 valid:boolean
}

export default function PartnerEnquiry({audience,initialFormat,valid}:Props){
 const defaultFormat:PartnerFormat=audience==='college'?'chapter':'challenge'
 const formats=audience==='college'?collegeFormats:brandFormats
 const fields=audience==='college'?collegeFields:brandFields

 const [format,setFormat]=useState<PartnerFormat>(initialFormat)
 const [values,setValues]=useState<Record<string,string>>({})
 const [copyStatus,setCopyStatus]=useState<'idle'|'copied'|'failed'>('idle')

 const draftRef=useRef<HTMLTextAreaElement>(null)
 const inputRefs=useRef<Record<string,HTMLInputElement|null>>({})
 const selectId=useId()
 const statusId=useId()

 const errors=validateContextValues(audience,values)
 const errorKeys=Object.keys(errors)
 const hasErrors=errorKeys.length>0
 const privacyWarning=hasSensitivePattern(values)
 const draft=buildEnquiryDraft(audience,format,values)

 function handleFormatChange(next:PartnerFormat){
  setFormat(next)
  setCopyStatus('idle')
 }

 function handleFieldChange(key:string,nextValue:string){
  setValues(prev=>({...prev,[key]:nextValue}))
  setCopyStatus('idle')
 }

 async function handleCopy(){
  if(hasErrors){
   setCopyStatus('idle')
   inputRefs.current[errorKeys[0]]?.focus()
   return
  }
  try{
   if(!navigator?.clipboard?.writeText){
    throw new Error('Clipboard unavailable')
   }
   await navigator.clipboard.writeText(draft)
   setCopyStatus('copied')
  }catch{
   setCopyStatus('failed')
   draftRef.current?.focus()
   draftRef.current?.select()
  }
 }

 function handleReset(){
  setFormat(defaultFormat)
  setValues({})
  setCopyStatus('idle')
 }

 return (
  <div className="enquiry-grid">
   <div className="enquiry-controls">
    <div>
     <label htmlFor={selectId}>Choose collaboration format</label>
     <select
      id={selectId}
      value={format}
      onChange={e=>handleFormatChange(e.target.value as PartnerFormat)}
     >
      {formats.map(f=>(
       <option key={f.key} value={f.key}>{f.label}</option>
      ))}
     </select>
    </div>

    <div className="context-fields">
     <p className="small privacy-note">
      Optional local context (never sent automatically or saved). Leave out names, personal details and confidential information.
     </p>
     {fields.map(field=>{
      const val=values[field.key]||''
      const err=errors[field.key]
      const inputId=`${selectId}-${field.key}`
      const errId=`${inputId}-err`
      return (
       <div key={field.key} className="field-row">
        <div className="field-label-row">
         <label htmlFor={inputId}>{field.label}</label>
         <span className="char-count tabular">{val.length}/{MAX_CONTEXT_LENGTH}</span>
        </div>
        <input
         ref={el=>{inputRefs.current[field.key]=el}}
         id={inputId}
         type="text"
         placeholder={field.placeholder}
         value={val}
         aria-invalid={err?true:undefined}
         aria-describedby={err?errId:undefined}
         onChange={e=>handleFieldChange(field.key,e.target.value)}
        />
        {err&&<p id={errId} className="inline-error" role="alert">{err}</p>}
       </div>
      )
     })}
    </div>

    {privacyWarning&&(
     <p className="inline-error" role="status">
      <AlertCircle size={16} aria-hidden="true"/> Possible email or phone number detected. Leave out personal details before copying.
     </p>
    )}
   </div>

   <div className="enquiry-preview">
    <label htmlFor={`${selectId}-draft`}>Prepared enquiry draft (read-only)</label>
    <textarea
     id={`${selectId}-draft`}
     ref={draftRef}
     readOnly
     rows={9}
     value={draft}
     className="draft-box"
    />
    <p className="small draft-boundary">
     Copy your note and paste it into the chat. Nothing is sent from this page.
    </p>

    <div className="actions mt-4">
     <button type="button" className="button" onClick={handleCopy}>
      <Copy size={18} aria-hidden="true"/> Copy enquiry
     </button>
     <button type="button" className="button outline" onClick={handleReset}>
      <RotateCcw size={17} aria-hidden="true"/> Reset
     </button>
    </div>

    <div id={statusId} aria-live="polite" className="copy-feedback">
     {copyStatus==='copied'&&(
      <p className="feedback-ok">
       <Check size={17} aria-hidden="true"/> Enquiry copied to clipboard. Nothing has been submitted — paste it into your message to InteractUp.
      </p>
     )}
     {copyStatus==='failed'&&(
      <p className="inline-error" role="alert">
       <AlertCircle size={17} aria-hidden="true"/> Automatic copy was unavailable. Your draft is selected above — copy it manually and use the contact link below.
      </p>
     )}
    </div>

    <div className="contact-route ruled">
     <h3>Official contact route</h3>
     {valid?(
      <>
       <p className="small">Opens InteractUp’s verified WhatsApp direct chat with no message text in the URL.</p>
       <div className="actions mt-3">
        <External href={sources.wa} button>Open InteractUp on WhatsApp</External>
        <span className="selectable-number">{number}</span>
       </div>
      </>
     ):(
      <>
       <p className="small">Contact confirmation expired after seven days. Check the official site before messaging, or copy your draft for internal review.</p>
       <div className="mt-3">
        <External href={sources.home}>Check InteractUp’s current contact details</External>
       </div>
      </>
     )}
    </div>
   </div>
  </div>
 )
}
