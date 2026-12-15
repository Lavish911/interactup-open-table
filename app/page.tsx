import Image from 'next/image'
import {ArrowUpRight,ArrowLeftRight} from 'lucide-react'
import {connection} from 'next/server'
import {Action,Kicker,External} from '@/components/Common'
import {Listing} from '@/components/Listing'
import Pathways from '@/components/Pathways'
import {meta} from '@/lib/site'
import {sources,paths} from '@/lib/content'
import {search,lookup,status} from '@/lib/discovery'
const intro='InteractUp brings students, young professionals and founders together to practise speaking, test ideas, lead projects and meet people they can learn from.'
export const metadata=meta('Good ideas need company',intro,'/')
export default async function Home(){
 await connection()
 const now=Date.now(),{rows}=search({},now)
 const opening=rows.find(i=>status(i,now)==='open')
 const picks=[...(opening?[opening]:[]),...paths.map(p=>lookup(p.slug)!)].slice(0,3)
 return <>
 <div className="wrap hero"><div><Kicker>Youth community · India</Kicker>
 <h1>Good ideas<br/>need <span>company.<svg viewBox="0 0 340 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14Q136 -8 334 10Q338 11 333 14Q161 4 7 20Z" fill="currentColor"/></svg></span></h1>
 <p className="lead">{intro}</p>
 <Action href="/opportunities">Explore opportunities</Action>
 <div className="actions partners">{['colleges','brands'].map(a=><a href={'/'+a} key={a}>For {a} <ArrowUpRight size={17}/></a>)}</div></div>
 <Image className="table-art" src="/table.webp" alt="Three young collaborators sharing sketches and notes around a green worktable." width={1220} height={915} unoptimized priority/></div>
 <section className="mint"><div className="wrap band"><Kicker>Find your place</Kicker><h2>What would you like to do?</h2>
 <Pathways options={paths.map(p=>({...p,name:lookup(p.slug)!.title}))}/></div></section>
 <section className="wrap band"><Kicker>Discover</Kicker><h2>Explore opportunities</h2>
 <p>{!opening&&'No openings confirmed. '}Explore the programmes and check the next intake with InteractUp.</p>
 <Listing items={picks} now={now}/><Action href="/opportunities">View all opportunities</Action></section>
 <section className="pine"><div className="wrap band split"><div><Kicker>Switch Sides</Kicker><h2>Could you argue the other side?</h2><p>Try a private exercise inspired by InteractUp’s speaking activities. No microphone, timer or score.</p><Action variant="sun" href="/switch-sides">Try Switch Sides</Action></div>
 <blockquote><ArrowLeftRight size={44}/>Should a campus club reserve one meeting a month for complete beginners?</blockquote></div></section>
 <section id="evidence" className="wrap band split"><div><Kicker>Activity notes · 15 Dec 2026</Kicker><h2>Two ways to think on your feet.</h2></div><div><p className="lead">In its results post, InteractUp reports on TurnCoat and MockPress. One asks speakers to change sides. The other puts them in a press conference.</p><External href={sources.speak}>Read InteractUp’s report on LinkedIn</External></div></section>
 <section className="wrap band ruled"><Kicker>Work together</Kicker><h2>Bring a brief to the table.</h2>
 <div className="split collab"><article><h3>For colleges</h3><p>What would your students practise? Compare a campus chapter, a Delhi immersion and a proposed discussion.</p><Action href="/colleges">Plan a campus activity</Action></article>
 <article><h3>For brands</h3><p>Turn a real question into a student challenge. Decide what participants will learn and how you’ll give feedback.</p><Action href="/brands">Explore partnerships</Action></article></div></section>
 <section id="about" className="mint"><div className="wrap band split"><div><Kicker>About InteractUp</Kicker><h2>Discover. Experience. Connect.</h2></div>
 <div><p>InteractUp connects young people through speaking practice, student leadership, competitions and early-stage ventures. Its activities also include community work and international youth discussions.</p><p>Formats and entry terms vary. Check with the organiser before making plans.</p><div className="actions"><External href={sources.home}>About the organisation</External><External href={sources.youth}>Youth summit listing</External></div></div></div></section></>
}
