import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { caseAliases } from '@/lib/original-cases'
import { fetchAllRows } from '@/lib/fetch-all-rows'
import { topics } from '@/lib/topic-clusters'
import { MONITOR_ORIGIN, inspectPage, normalizeSitemap, type AuditRow } from '@/lib/seo-monitor-core'
import { MAIN_BLOG_CENTER_CATEGORIES, VICTIM_BLOG_CENTER_CATEGORIES } from '@/data/blog-center-categories'

export const dynamic='force-dynamic'
export const maxDuration=90
const PAGE_SIZE=20
type Target={path:string;label:string}
async function request(path:string){
  const res=await fetch(MONITOR_ORIGIN+path,{cache:'no-store',redirect:'manual',signal:AbortSignal.timeout(8000),headers:{'User-Agent':'RohLee-Technical-Audit/1.0'}})
  // Only public own-site paths are fetched, and redirects are never followed.
  return {status:res.status,text:await res.text(),robots:res.headers.get('x-robots-tag')||''}
}
function distinct(rows:Target[]){return rows.filter((r,i)=>rows.findIndex(x=>x.path===r.path)===i)}
async function getTargets(scope:string,page:number):Promise<{targets:Target[];total:number}>{
  const core=distinct([{path:'/',label:'메인 홈페이지'},{path:'/blog',label:'법률정보'},{path:'/cases',label:'성공사례'},{path:'/lawyers/lee-yurim',label:'이유림 프로필'},{path:'/lawyers/roh-chaeeun',label:'노채은 프로필'},...MAIN_BLOG_CENTER_CATEGORIES.map(c=>({path:c.href,label:c.label})),...VICTIM_BLOG_CENTER_CATEGORIES.map(c=>({path:c.href,label:c.label}))])
  if(scope==='core')return {targets:core,total:core.length}
  if(scope==='specialty'){
    const all=distinct(topics.filter(t=>!core.some(c=>c.path===t.path)).map(t=>({path:t.path,label:t.label})))
    return {targets:all.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE),total:all.length}
  }
  if(scope==='blog'){
    const {data,count,error}=await supabaseAdmin.from('blog_posts').select('slug,title',{count:'exact'}).eq('status','published').order('published_at',{ascending:false}).order('id',{ascending:false}).range((page-1)*PAGE_SIZE,page*PAGE_SIZE-1)
    if(error)throw new Error('공개 법률정보 목록 조회 실패')
    return {targets:(data||[]).map(r=>({path:'/blog/'+encodeURIComponent(r.slug),label:r.title})),total:count??0}
  }
  const cases=await fetchAllRows<{slug:string;title:string}>(()=>supabaseAdmin.from('success_cases').select('slug,title').eq('published',true).order('sort_order').order('id'))
  const active=cases.filter(c=>!caseAliases[c.slug])
  return {targets:active.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE).map(r=>({path:'/cases/'+encodeURIComponent(r.slug),label:r.title})),total:active.length}
}
export async function GET(req:NextRequest){
  const denied=requireAdmin(req);if(denied)return denied
  const scope=req.nextUrl.searchParams.get('scope')||'core'
  if(!['core','specialty','blog','cases'].includes(scope))return NextResponse.json({error:'점검 범위가 올바르지 않습니다.'},{status:400})
  const page=Math.min(500,Math.max(1,Math.floor(Number(req.nextUrl.searchParams.get('page'))||1)))
  try{
    const {targets,total}=await getTargets(scope,page)
    const resources=await Promise.all(['/sitemap.xml','/robots.txt','/llms.txt'].map(async path=>{
      try{const r=await request(path);return {path,status:r.status,text:r.text}}catch{return {path,status:null,text:''}}
    }))
    const site=resources[0]
    const sitemap=site.status===200&&/<urlset\b/i.test(site.text)?normalizeSitemap(site.text):null
    const rows:AuditRow[]=[]
    for(let i=0;i<targets.length;i+=5){
      rows.push(...await Promise.all(targets.slice(i,i+5).map(async target=>{
        let path=target.path;try{path=decodeURIComponent(path)}catch{}
        try {const response=await request(target.path);return inspectPage(path,target.label,response.status,response.text,response.robots,sitemap)}
        catch{return {...inspectPage(path,target.label,0,'','',sitemap),status:null,issues:['응답 시간 초과 또는 연결 오류 — 재점검 필요']}}
      })))
    }
    for(const field of ['title','description'] as const){
      const counts=new Map<string,number>()
      rows.filter(r=>r.status===200&&r[field]).forEach(r=>counts.set(r[field],(counts.get(r[field])||0)+1))
      rows.forEach(r=>{if(r[field]&&(counts.get(r[field])||0)>1)r.issues.push(field+' 중복 (이번 점검 범위)')})
    }
    return NextResponse.json({checkedAt:new Date().toISOString(),scope,page,total,pageSize:scope==='core'?total:PAGE_SIZE,rows,resources:resources.map(r=>({path:r.path,status:r.status,valid:r.path==='/sitemap.xml'?sitemap!==null:r.status===200&&(r.path==='/robots.txt'?/user-agent\s*:/i.test(r.text):r.text.trim().length>0&&!/<html/i.test(r.text))})),sitemapCount:sitemap?.size??null},{headers:{'Cache-Control':'private, no-store'}})
  }catch{return NextResponse.json({error:'페이지 점검 목록을 불러오지 못했습니다.'},{status:503})}
}
