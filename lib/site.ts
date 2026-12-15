import type {Metadata} from 'next'
export const origin = 'https://'+(process.env.VERCEL_URL||'').replace(/^https?:\/\//,'')
export const base = process.env.VERCEL_URL?origin:'http://localhost:3000'
export function meta(title:string,description:string,path:string):Metadata{
 const full=title+' · InteractUp concept'
 return {title:full,description,alternates:{canonical:path},openGraph:{title:full,description,url:path,images:['/table.webp'],type:'website'},twitter:{card:'summary_large_image',title:full,description,images:['/table.webp']}}
}
export const navigation=[['Opportunities','/opportunities'],['Switch Sides','/switch-sides'],['Colleges','/colleges'],['Brands','/brands'],['About','/#about']]
