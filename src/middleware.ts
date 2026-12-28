import { NextRequest, NextResponse } from 'next/server'
import manifest from './data/multisite-release-routes.json'
type Site = keyof typeof manifest
const hosts: Record<string,Site> = {
 'lawfirmrohandlee.com':'hub','www.lawfirmrohandlee.com':'hub',
 'rohandlee-protect.com':'protect','www.rohandlee-protect.com':'protect',
 'rohandlee-finance.com':'finance','www.rohandlee-finance.com':'finance',
 'rohandlee-justice.com':'justice','www.rohandlee-justice.com':'justice',
 'rohandlee-defense.com':'general','www.rohandlee-defense.com':'general'
}
const domains:Record<Site,string>={hub:'lawfirmrohandlee.com',protect:'rohandlee-protect.com',finance:'rohandlee-finance.com',justice:'rohandlee-justice.com',general:'rohandlee-defense.com'}
const routes=manifest as Record<Site,Record<string,string>>
const valid=(x:string|null|undefined):x is Site => !!x&&Object.prototype.hasOwnProperty.call(routes,x)
const live=process.env.VERCEL_ENV==='production'&&process.env.ROHANDLEE_MULTISITE_RELEASE==='1'
function finish(res:NextResponse){if(!live){res.headers.set('X-Robots-Tag','noindex, nofollow');res.headers.set('Cache-Control','private, no-store')}return res}
export function middleware(req:NextRequest){
 if(process.env.VERCEL_ENV==='production'&&!live)return NextResponse.next()
 const p=req.nextUrl.pathname.replace(/\/$/,'')||'/'
 // Never allow internal generated files to become separately indexable URLs.
 if(p.startsWith('/_rohandlee_release/'))return new NextResponse('Not found',{status:404,headers:{'X-Robots-Tag':'noindex'}})
 if(p==='/consultation')return finish(NextResponse.next())
 if(p.startsWith('/api/')||p.startsWith('/admin')||p.startsWith('/_next/')||p.startsWith('/renewal/'))return finish(NextResponse.next())
 const host=(req.headers.get('host')||'').split(':')[0].toLowerCase()
 const selected=req.nextUrl.searchParams.get('_review')
 let site:Site=hosts[host]||'hub'
 if(!live&&valid(selected)){const u=req.nextUrl.clone();u.searchParams.delete('_review');const res=NextResponse.redirect(u,307);res.cookies.set('rohandlee_review',selected,{path:'/',httpOnly:true,sameSite:'lax',maxAge:3600});return finish(res)}
 if(!live&&valid(req.cookies.get('rohandlee_review')?.value))site=req.cookies.get('rohandlee_review')!.value as Site
 if(live&&site==='hub'){
  const sections:[string,Site][]=[['/centers/sexual-crime','protect'],['/centers/financial-fraud','finance'],['/centers/general-crime','justice']]
  for(const [root,target] of sections){if(p===root||routes[target][p]){if(p===root||p.startsWith(root+'/'))return NextResponse.redirect(new URL('https://'+domains[target]+(p===root?'/':p)+req.nextUrl.search),308)}}
  // Only paths that exist on the new site are redirected. Keep legacy long-tail articles and case details.
  if(/^\/(?:defense|civil|family|collection|crypto)(?:\/|$)/.test(p)&&routes.general[p])return NextResponse.redirect(new URL('https://'+domains.general+p+req.nextUrl.search),308)
 }
 if(p==='/robots.txt'||p==='/sitemap-centers.xml'||(p==='/sitemap.xml'&&site!=='hub')){
  const u=req.nextUrl.clone();u.pathname='/_rohandlee_release/'+site+'/'+(p==='/robots.txt'?'robots.txt':'sitemap.xml');return finish(NextResponse.rewrite(u))
 }
 // Retain the existing full, data-backed cases on their original canonical URLs on the hub.
 if(site==='hub'&&/^\/cases(?:\/|$)/.test(p))return finish(NextResponse.next())
 const target=routes[site][p]
 if(target){const u=req.nextUrl.clone();u.pathname=target;return finish(NextResponse.rewrite(u))}
 // Central dynamic blog, consultations, payments, and all existing pages remain available.
 return finish(NextResponse.next())
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico).*)']}
