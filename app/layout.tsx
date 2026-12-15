import './globals.css'
import {connection} from 'next/server'
import localFont from 'next/font/local'
import Link from 'next/link'
import type {Metadata} from 'next'
import {Expiry,Navigation} from '@/components/Navigation'
import {Mark,Contact,External} from '@/components/Common'
import {boundary,nowMs,reviewed} from '@/lib/discovery'
import {base,navigation} from '@/lib/site'
import {sources} from '@/lib/content'

const inter=localFont({
 src:'../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
 weight:'100 900',
 variable:'--font-inter',
 display:'swap',
 fallback:['Arial','sans-serif']
})

const bricolage=localFont({
 src:'../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
 weight:'200 800',
 variable:'--font-bricolage',
 display:'swap',
 fallback:['Arial','sans-serif']
})

export const metadata:Metadata={metadataBase:new URL(base),robots:{index:false,follow:true}}

export default async function Layout({children}:{children:React.ReactNode}){
 await connection()
 const now=nowMs(),until=boundary(now)
 return (
  <html lang="en-IN" className={`${inter.variable} ${bricolage.variable}`}>
   <body>
    <a href="#main" className="skip">Skip to content</a>
    <header>
     <div className="wrap mast">
      <div className="brand-group">
       <Mark/>
       <span className="concept-note">Independent hackathon concept</span>
      </div>
      <Navigation/>
     </div>
    </header>
    <noscript>
     <style>{'.menu,.js-only{display:none!important}#links{display:flex!important;flex-wrap:wrap}.mast{flex-wrap:wrap}'}</style>
    </noscript>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer>
     <div className="wrap">
      <div className="split">
       <div>
        <Mark/>
        <p className="my-5">Independent Nexus hackathon concept.<br/>Participation is handled by the organisers.</p>
        <External href={sources.home}>Official InteractUp website</External>
       </div>
       <div>
        <h2 id="contact">Get in touch</h2>
        <Contact valid={reviewed(now)}/>
        <div className="actions">
         <External href={sources.li}>LinkedIn</External>
         <External href={sources.ig}>Instagram</External>
        </div>
       </div>
      </div>
      <div className="footnav">
       {navigation.map(([name,url])=>(
        <Link key={url} href={url}>{name}</Link>
       ))}
       <span>Original AI-assisted illustration · 2026</span>
      </div>
     </div>
    </footer>
    <Expiry remaining={Number.isFinite(until)?until-now:0}/>
   </body>
  </html>
 )
}
