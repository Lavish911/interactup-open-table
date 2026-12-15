'use client'
import Link from 'next/link'

export default function ErrorPage({reset}:{reset:()=>void}){
 return (
  <div className="wrap section">
   <h1>We couldn’t load this page.</h1>
   <div className="actions">
    <button type="button" className="button" onClick={reset}>Try again</button>
    <Link className="inline-link" href="/opportunities">Browse opportunities</Link>
    <Link className="inline-link" href="/">Back home</Link>
   </div>
  </div>
 )
}
