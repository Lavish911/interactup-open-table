import Link from 'next/link'
import {Action,Kicker} from '@/components/Common'

export default function Missing(){
 return (
  <div className="wrap section">
   <Kicker>404 · Page not found</Kicker>
   <h1>We couldn’t find that page.</h1>
   <p className="lead">This page may have moved or the opportunity address was mistyped. Explore the directory or return to the table.</p>
   <div className="actions">
    <Action href="/opportunities">Browse opportunities</Action>
    <Link className="inline-link" href="/">Back home</Link>
   </div>
  </div>
 )
}
