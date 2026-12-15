import {base} from '@/lib/site'
import {items} from '@/lib/content'
import {detail} from '@/lib/discovery'
export default function sitemap(){return ['/', '/opportunities','/switch-sides','/colleges','/brands',...items.map(detail)].map(path=>({url:base+path}))}
