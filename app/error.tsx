'use client'
export default function ErrorPage({reset}:{reset:()=>void}){return <div className="wrap section"><h1>We couldn’t load this page.</h1><div className="actions"><button className="button" onClick={reset}>Try again</button><a href="/opportunities">Browse opportunities</a></div></div>}
