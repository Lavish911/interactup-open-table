import {checked,goals,items,type Item} from './content'
export const states={open:'Open now',programme:'Programmes',check:'Check details',past:'Past stages',upcoming:'Upcoming'}
export type Status=keyof typeof states
export const day=86_400_000
export const reviewEnd=Date.parse(checked)+7*day
export const reviewed=(now:number)=>now>=Date.parse(checked)&&now<reviewEnd
export function status(item:Item,now:number):Status{
 if(item.kind==='Programme')return 'programme'
 const stop=Date.parse(item.cutoff||'')
 if(stop<=now)return 'past'
 if(!Number.isFinite(stop)||item.conflict)return 'check'
 if(item.starts && Date.parse(item.starts)>now)return 'upcoming'
 const approved=Date.parse(item.confirmed||'')
 return approved<=now && now<approved+day?'open':'check'
}
export function dateText(value:string){return new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'}).format(new Date(value))+' IST'}
export type Params=Record<string,string|string[]|undefined>
export const first=(s:Params[string])=>(Array.isArray(s)?s[0]:s)||''
function normal(s:string){return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
export function search(params:Params,now:number,list=items){
 const q=first(params.q).trim().slice(0,64)
 const goal=goals.find(g=>g.toLowerCase()===first(params.goal))||''
 const filter=Object.keys(states).find(k=>k===first(params.status))||''
 const tokens=normal(q).split(' ')
 const rows=list.filter(i=>{
 const text=normal([i.title,i.summary,i.tags,i.goal,i.kind].join(' '))
 return (!goal||goal===i.goal)&&(!filter||status(i,now)===filter)&&tokens.every(t=>text.includes(t))
 })
 const order:Status[]=['open','upcoming','programme','check','past']
 rows.sort((a,b)=>{
 const s=status(a,now),d=order.indexOf(s)-order.indexOf(status(b,now))
 if(d)return d
 if(s==='past'||s==='open')return (Date.parse(a.cutoff!)-Date.parse(b.cutoff!))*(s==='past'?-1:1)
 return a.title.localeCompare(b.title)
 })
 return {rows,q,goal,filter}
}
export const lookup=(slug:string)=>items.find(i=>i.slug===slug)
export const detail=(item:Item)=>'/opportunities/'+item.slug
export function boundary(now:number){
 const times=[reviewEnd,...items.flatMap(i=>[Date.parse(i.cutoff||''),Date.parse(i.starts||''),Date.parse(i.confirmed||'')+day])]
 return Math.min(...times.filter(t=>t>now))||Infinity
}
