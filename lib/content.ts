export const sources={
  "home": "https://interactup.in/",
  "booth": "https://interactup.in/booth",
  "startup": "https://interactup.in/startup",
  "committee": "https://interactup.in/committee",
  "immersion": "https://interactup.in/immersion.html",
  "speak": "https://www.linkedin.com/posts/interactup_interactup-is-dedicated-to-nurturing-essential-activity-7425191412180140032-0ejw",
  "li": "https://www.linkedin.com/company/interactup/",
  "ig": "https://www.instagram.com/interactup/",
  "wa": "https://wa.me/918383848516",
  "fluency": "https://forms.gle/SZy3e6jAoV2F4b1NA",
  "mind": "https://forms.gle/HPDf9FKAobU9k91t7",
  "pro": "https://forms.gle/LbWEk6DzjZNLBHP2A",
  "mba": "https://forms.gle/VrsZXdP883nYTSEh6",
  "value": "https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496",
  "vol": "https://unstop.com/competitions/national-level-ngos-core-committee-selection-challenge-2026-nov-2026-aug-2027-interactup-1818674",
  "debate": "https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490",
  "nutrients": "https://interactup.in/nutrients",
  "youth": "https://unstop.com/competitions/international-youth-summit-position-challenge-dec-2026-edition-interactup-1825463"
}
export const checked = '2026-12-15T10:41:00+05:30'
export const number = '+91 83838 48516'
export const goals=['Speak','Build','Lead','Meet'] as const
export type Goal=typeof goals[number]
export type Item={
 slug:string;title:string;goal:Goal;kind:'Programme'|'Competition'|'Selection';summary:string;tags:string;
 audience:string;commitment:string;cost:string;note:string;source:string;
 form?:'pro'|'fluency'|'mind'; chat?:string;cutoff?:string;starts?:string;confirmed?:string;conflict?:boolean;when?:string;past?:string;related:string;relatedText:string
}
export const items:Item[]=[
{slug:'fluency-sessions',title:'Fluency Sessions',goal:'Speak',kind:'Programme',tags:'public speaking voice speech practice fluency weekly confidence',
summary:'Organise a response on the spot and practise speaking in a small group.',
audience:'Students and working professionals. Entry is by invitation.',commitment:'Weekly batches. Next session date unconfirmed.',cost:'Coaching is described as free. Confirm terms for your batch.',
note:'The application asks about your goals, confidence, age, affiliation and contact details. Completing it does not guarantee a place.',source:sources.home,form:'fluency',related:'/switch-sides',relatedText:'Practise with Switch Sides'},
{slug:'startup-launchpad',title:'Startup Launchpad',goal:'Build',kind:'Programme',tags:'startup idea prototype pitch feedback entrepreneur founder',
summary:'Bring an early idea to a peer discussion and pick one assumption to test.',
audience:'Aspiring founders and early-stage teams. Selection criteria need confirmation.',commitment:'Weekly check-ins are described. Ask about the next group.',cost:'Fee not confirmed.',
note:'InteractUp describes peer testing, pitching and potential collaborators. Ask who will review your material before sharing a confidential deck. Funding and matching are not guaranteed.',source:sources.startup,chat:'Ask about startup feedback',related:'/opportunities?goal=build',relatedText:'More ways to build'},
{slug:'mind-nutrients',title:'Mind Nutrients',goal:'Lead',kind:'Programme',tags:'peer teaching facilitation study learning weekly leadership',
summary:'Study a topic, then teach it to your peers in ten minutes.',
audience:'Peer learners across disciplines. Groups are invitation-based.',commitment:'One or two sessions of about 75 minutes each week, plus preparation.',cost:'Fee not confirmed.',
note:'The study group form describes small groups and a weekly assignment. Ask about timing and topics before committing.',source:sources.nutrients,form:'mind',related:'/opportunities?goal=lead',relatedText:'More ways to lead'},
{slug:'professional-community',title:'Professional Community',goal:'Meet',kind:'Programme',tags:'networking graduate MBA PGDM meetup career',
summary:'Meet fellow professionals and compare notes on careers across disciplines.',
audience:'Graduates and young professionals from different fields.',commitment:'City meetups depend on local interest. No date confirmed.',cost:'General network fee not confirmed.',
note:'Choose the general network for any discipline. The separate management graduates group is specifically for MBA and PGDM graduates.',source:sources.home,form:'pro',related:'/opportunities/fluency-sessions',relatedText:'Explore Fluency Sessions'},
{slug:'valuation-vanguard',title:'Valuation Vanguard',goal:'Build',kind:'Competition',tags:'finance research analysis company mentorship valuation',
summary:'Analyse a company and present the reasoning behind a valuation.',
audience:'Individual participation. The listing describes open eligibility.',commitment:'Live mentorship and an individual company analysis. Analysis stage ends 9 March 2027, 6:48 am IST.',cost:'The published listing describes free mentorship.',
note:'The registration deadline and analysis deadline are different. Check the current intake and any group requirements with the organiser on Unstop.',source:sources.value,when:'Published registration cutoff',cutoff:'2027-01-31T06:48:00+05:30',past:'Registration deadline passed',related:'/opportunities/startup-launchpad',relatedText:'Explore Startup Launchpad'},
{slug:'great-debate',title:'The Great Debate',goal:'Speak',kind:'Competition',tags:'debate speaking arguments perspectives',
summary:'Explore a debate format where speakers defend assigned positions and answer objections.',
audience:'Students and young professionals.',commitment:'Scheduled online on 13 December 2026, 11 am to 1 pm IST.',cost:'Listed as free.',
note:'The scheduled session ended before the later registration date shown on Unstop. No replacement date is confirmed. Try a separate practice exercise below.',source:sources.debate,when:'Scheduled end',cutoff:'2026-12-13T13:00:00+05:30',past:'Scheduled date passed',conflict:true,related:'/switch-sides',relatedText:'Try Switch Sides'},
{slug:'committee-selection',title:'National Core Committee selection',goal:'Lead',kind:'Selection',tags:'volunteer campus leadership',
summary:'See how prospective volunteers were asked to propose a contribution to InteractUp.',
audience:'Prospective student volunteers. Future eligibility needs confirmation.',commitment:'Form screening and an online pitch were listed. The term dates differ in the listing.',cost:'Confirm terms for any future intake.',
note:'Initial screening and pitching have passed. Ask about future volunteering before preparing an application.',source:sources.vol,chat:'Ask about future volunteering',when:'Initial entry stages ended',cutoff:'2026-12-12T18:10:00+05:30',past:'Initial stages passed',related:'/opportunities/mind-nutrients',relatedText:'Explore Mind Nutrients'}
]
export const paths=[
{goal:'Speak',title:'Find your voice',task:'Make a case for an idea in your own words.',slug:'fluency-sessions'},
{goal:'Build',title:'Test an idea',task:'Pick one assumption in your idea. How could you test it this week?',slug:'startup-launchpad'},
{goal:'Lead',title:'Take the lead',task:'Teach a difficult idea to someone who has never studied it.',slug:'mind-nutrients'},
{goal:'Meet',title:'Find your people',task:'What challenge would you like to compare notes on with a peer?',slug:'professional-community'}
] as const
