import { directoryPath, legalDirectory } from './lib/legal-directory.mjs'
import { archiveOnly, restoredDefensePaths } from './lib/retired-centers.mjs'
import archived from './data/renewal-routes.json'
import caseRoutes from './data/legacy-case-routes.json'
import { NextRequest, NextResponse } from 'next/server'
import manifest from './data/multisite-release-routes.json'
import { domains, migratedDestination } from './lib/multisite-migrations'
type Site = keyof typeof manifest
const hosts: Record<string,Site> = {
 'lawfirmrohandlee.com':'hub','www.lawfirmrohandlee.com':'hub',
 'rohandlee-protect.com':'protect','www.rohandlee-protect.com':'protect',
 'rohandlee-finance.com':'finance','www.rohandlee-finance.com':'finance',
 'rohandlee-justice.com':'justice','www.rohandlee-justice.com':'justice',
 'rohandlee-defense.com':'general','www.rohandlee-defense.com':'general'
}
const routes=manifest as Record<Site,Record<string,string>>
const valid=(x:string|null|undefined):x is Site => !!x&&Object.prototype.hasOwnProperty.call(routes,x)
const live=process.env.VERCEL_ENV==='production'&&process.env.ROHANDLEE_MULTISITE_RELEASE==='1'
// Public archive directories can serve index.html even without its filename.
const directories = new Map<string,string>()
for(const {destination,source} of archived) directories.set(destination.replace(/\/index\.html$/, ''),source)
for(const {source,destination} of caseRoutes.staticRoutes) directories.set(source.replace(/\/index\.html$/, ''),destination)
function finish(res:NextResponse){if(!live){res.headers.set('X-Robots-Tag','noindex, nofollow');res.headers.set('Cache-Control','private, no-store')}return res}
export function middleware(req:NextRequest){
 const p=req.nextUrl.pathname.replace(/\/$/,'')||'/'
 const host=(req.headers.get('host')||'').split(':')[0].toLowerCase()
 const source=directories.get(p.replace(/\/index(?:\.html)?$/i,'')) || ''
 const oldPreview=/^\/(?:renewal\/(?:review-before\/(?:home|drugs)|[^/]+-draft-preview)|design-review\/mobile(?:\/index)?)(?:\.html)?$/.test(p)
 // Also reject direct HTML, alternate encodings and directory aliases of withdrawn posts.
 let decoded=p
 try{ decoded=decodeURIComponent(p) }catch{}
 const blogAlias=decoded.replace(/^\/renewal\/pages\//,'/').replace(/(?:\/index(?:\.html)?|\.html|\/)$/i,'')
 if(blogAlias.startsWith('/blog/')&&archiveOnly.has(blogAlias)){
  return new NextResponse(null,{status:410,headers:{'X-Robots-Tag':'noindex, nofollow','Cache-Control':'private, no-store'}})
 }
 // Restore only an explicitly published defense landing page on its own host.
 const restoredDefense=hosts[host]==='general'&&restoredDefensePaths.has(p)&&Object.prototype.hasOwnProperty.call(routes.general,p)
 if(live && ((!restoredDefense && (archiveOnly.has(p) || archiveOnly.has(source))) || oldPreview)){
  return new NextResponse(null,{status:410,headers:{'X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'}})
 }
 // Retire only the mixed listing, including old bookmarks and pager URLs.
 // Individual posts, cover assets, admin and the publication pipeline stay live.
 if((req.method==='GET'||req.method==='HEAD') &&
    (p==='/case-guides'||source==='/case-guides'||p==='/blog'||/^\/renewal\/pages\/blog(?:\/index(?:\.html)?)?$/.test(p))){
  const site=hosts[host]||'hub'
  const target=site==='hub'?legalDirectory('',req.nextUrl.searchParams.get('category')||''):directoryPath
  const url=new URL(target,live?'https://'+domains[site]:req.url)
  req.nextUrl.searchParams.forEach((value,key) => {
   if(/^utm_[a-z_]+$/.test(key))url.searchParams.append(key,value)
  })
  return finish(NextResponse.redirect(url,301))
 }
 if(process.env.VERCEL_ENV==='production'&&!live)return NextResponse.next()
 // Never allow internal generated files to become separately indexable URLs.
 if(p.startsWith('/_rohandlee_release/'))return new NextResponse('Not found',{status:404,headers:{'X-Robots-Tag':'noindex'}})
 if(live && (req.method==='GET'||req.method==='HEAD')){
  if(p.startsWith('/renewal/pages/')){
   const old=directories.get(p.replace(/\/index(?:\.html)?$/i,''))
   if(old){
    const current=migratedDestination(old) || 'https://lawfirmrohandlee.com'+old
    return NextResponse.redirect(new URL(current+req.nextUrl.search),301)
   }
  }
  // Keep bookmarked copies readable without advertising them in search.
  if(p.startsWith('/renewal/pages/') || p.startsWith('/renewal/review-before/') ||
    p.startsWith('/design-review/') || /^\/renewal\/[^/]+-draft-preview(?:\.html)?$/.test(p)){
   const res=NextResponse.next()
   res.headers.set('X-Robots-Tag','noindex, follow')
   return res
  }
 }
 if(p==='/consultation'&&(!live||req.method!=='GET'))return finish(NextResponse.next())
 if(p.startsWith('/api/')||p.startsWith('/admin')||p.startsWith('/_next/')||p.startsWith('/renewal/'))return finish(NextResponse.next())
 const selected=req.nextUrl.searchParams.get('_review')
 let site:Site=hosts[host]||'hub'
 if(!live&&valid(selected)){const u=req.nextUrl.clone();u.searchParams.delete('_review');const res=NextResponse.redirect(u,307);res.cookies.set('rohandlee_review',selected,{path:'/',httpOnly:true,sameSite:'lax',maxAge:3600});return finish(res)}
 if(!live&&valid(req.cookies.get('rohandlee_review')?.value))site=req.cookies.get('rohandlee_review')!.value as Site
 // Keep dynamic pages on the application with DB/booking credentials.
 if(live && site!=='hub' && (req.method==='GET'||req.method==='HEAD')){
  if(p==='/sitemap-centers.xml')return NextResponse.redirect(new URL('/sitemap.xml',req.url),301)
  if(!Object.prototype.hasOwnProperty.call(routes[site],p) && /^\/(?:blog|cases|consultation|directions|privacy|terms|lawyers|apps|centers|defense|collection|civil|family|crypto)(?:\/|$)/.test(p)){
   const original=new URL('https://lawfirmrohandlee.com')
   original.pathname=p
   original.search=req.nextUrl.search
   const moved=migratedDestination(p)
   return NextResponse.redirect(moved ? moved+original.search : original,301)
  }
 }
 if(live&&site==='hub'){
  if(p==='/blog/'+encodeURIComponent('기존-게시물-URL을-발행-후-입력'))return NextResponse.redirect('https://rohandlee-protect.com/legal-information/sexual-assault-access-ban'+req.nextUrl.search,301)
  const destination=migratedDestination(p)
  if(destination)return NextResponse.redirect(new URL(destination+req.nextUrl.search),301)
 }
 if(p==='/rss.xml'&&site!=='hub'){
  if(!live)return finish(new NextResponse('Not found',{status:404}))
  const u=req.nextUrl.clone()
  u.pathname='/_rohandlee_release/'+site+'/rss.xml'
  const response=NextResponse.rewrite(u)
  response.headers.set('Content-Type','application/rss+xml; charset=utf-8')
  return response
 }
 if(p==='/llms.txt'){
  const u=req.nextUrl.clone();u.pathname='/_rohandlee_release/'+site+'/llms.txt'
  return finish(NextResponse.rewrite(u))
 }
 if(p==='/robots.txt'||p==='/sitemap-centers.xml'||(p==='/sitemap.xml'&&site!=='hub')){
  const u=req.nextUrl.clone();u.pathname='/_rohandlee_release/'+site+'/'+(p==='/robots.txt'?'robots.txt':'sitemap.xml');return finish(NextResponse.rewrite(u))
 }
 // Retain the existing full, data-backed cases on their original canonical URLs on the hub.
 if(site==='hub'&&/^\/cases(?:\/|$)/.test(p))return finish(NextResponse.next())
 const target=Object.prototype.hasOwnProperty.call(routes[site],p)?routes[site][p]:null
 if(target){const u=req.nextUrl.clone();u.pathname=target;return finish(NextResponse.rewrite(u))}
 if(live&&site!=='hub'&&!p.includes('.')){
  const res=NextResponse.next()
  res.headers.set('X-Robots-Tag','noindex, follow')
  return res
 }
 // Central dynamic blog, consultations, payments, and all existing pages remain available.
 return finish(NextResponse.next())
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico).*)']}
