import {checked,goals,items,type Item} from './content'

export const states={open:'Open now',programme:'Programmes',check:'Check details',past:'Past stages'} as const
export type Status=keyof typeof states

export const day=86_400_000
export const reviewEnd=Date.parse(checked)+7*day

export function nowMs(){
 return Date.now()
}

export const reviewed=(now:number)=>now>=Date.parse(checked)&&now<reviewEnd

export function status(item:Item,now:number):Status{
 if(item.kind==='Programme')return 'programme'
 const stop=Date.parse(item.cutoff||'')
 if(Number.isFinite(stop)&&stop<=now)return 'past'
 if(!Number.isFinite(stop)||item.conflict)return 'check'
 if(item.starts&&Date.parse(item.starts)>now)return 'check'
 const approved=Date.parse(item.confirmed||'')
 return Number.isFinite(approved)&&approved<=now&&now<approved+day?'open':'check'
}

export function dateText(value:string){
 return new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'}).format(new Date(value))+' IST'
}

export type Params=Record<string,string|string[]|undefined>

export const first=(s:Params[string])=>(Array.isArray(s)?s[0]:s)||''

function normal(s:string){
 return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}

export function search(params:Params,now:number,list=items){
 const q=first(params.q).trim().slice(0,64)
 const goalInput=first(params.goal).trim().toLowerCase()
 const goal=goals.find(g=>g.toLowerCase()===goalInput)||''
 const statusInput=first(params.status).trim().toLowerCase()
 const filter:Status|''=(Object.keys(states) as Status[]).find(k=>k===statusInput)||''
 const tokens=normal(q).split(' ').filter(Boolean)
 const rows=list.filter(i=>{
  const text=normal([i.title,i.summary,i.tags,i.goal,i.kind].join(' '))
  return (!goal||goal===i.goal)&&(!filter||status(i,now)===filter)&&tokens.every(t=>text.includes(t))
 })
 const order:Status[]=['open','programme','check','past']
 rows.sort((a,b)=>{
  const s=status(a,now),d=order.indexOf(s)-order.indexOf(status(b,now))
  if(d)return d
  if(s==='past'||s==='open')return (Date.parse(a.cutoff!)-Date.parse(b.cutoff!))*(s==='past'?-1:1)||a.slug.localeCompare(b.slug)
  return a.title.localeCompare(b.title)||a.slug.localeCompare(b.slug)
 })
 return {rows,q,goal,filter}
}

export const lookup=(slug:string)=>items.find(i=>i.slug===slug)

export const detail=(item:Item)=>'/opportunities/'+item.slug

export function boundary(now:number,list=items){
 const times=[reviewEnd,...list.flatMap(i=>[Date.parse(i.cutoff||''),Date.parse(i.starts||''),Date.parse(i.confirmed||'')+day])]
 const future=times.filter(t=>Number.isFinite(t)&&t>now)
 return future.length?Math.min(...future):Infinity
}
