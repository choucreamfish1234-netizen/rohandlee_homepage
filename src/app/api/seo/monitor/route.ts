import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { fetchAllRows } from '@/lib/fetch-all-rows'
import { topics, selectTopicPosts, caseMatchesTopic, type ClusterCase, type ClusterPost } from '@/lib/topic-clusters'
import { curatedClusterPosts } from '@/lib/topic-cluster-curated'
import { originalCaseDefaults, caseAliases } from '@/lib/original-cases'
import { extractBlogFaq, normalizeBlogTitle } from '@/lib/blog-generation-policy'
import { canonicalPath, AI_CHANNELS, SEARCH_CHANNELS } from '@/lib/seo-monitor-core'
import { MAIN_BLOG_CENTER_CATEGORIES } from '@/data/blog-center-categories'

export const dynamic='force-dynamic'
export const maxDuration=90
type BlogRow=ClusterPost & {id:number;content:string;meta_description:string|null;excerpt:string|null;author:string|null}
type View={page_path:string;session_id:string|null;referrer_type:string|null;search_keyword:string|null;created_at:string}
type Session={session_id:string;landing_page:string|null}
type Consult={id:string|number}
type Entry={consultation_id:string|number;entry_page:string|null}
const CAP=100_000

export async function GET(req:NextRequest){
  const denied=requireAdmin(req);if(denied)return denied
  const days=[7,30,90].includes(Number(req.nextUrl.searchParams.get('days')))?Number(req.nextUrl.searchParams.get('days')):30
  const now=new Date(),since=new Date(now.getTime()-days*86400000).toISOString()
  const warnings:string[]=[]
  async function safe<T>(label:string,job:()=>Promise<T[]>):Promise<T[]|null>{
    try{const rows=await job();if(rows.length>=CAP)warnings.push(label+' — 최대 10만 건까지 조회됨 (부분 집계)');return rows}
    catch{warnings.push(label+' — 조회 불가');return null}
  }
  const [blog,cases,views,sessions,consults,entries,drafts]=await Promise.all([
    safe('공개 법률정보',()=>fetchAllRows<BlogRow>(()=>supabaseAdmin.from('blog_posts').select('id,slug,title,category,published_at,content,meta_description,excerpt,author').eq('status','published').order('id'))),
    safe('공개 수행 사례',()=>fetchAllRows<ClusterCase>(()=>supabaseAdmin.from('success_cases').select('slug,title,center_categories,representation_side,sort_order,lawyer_ids,practice_area,offense_types').eq('published',true).order('id'))),
    safe('페이지 방문 기록',()=>fetchAllRows<View>(()=>supabaseAdmin.from('page_views').select('page_path,session_id,referrer_type,search_keyword,created_at').gte('created_at',since).lte('created_at',now.toISOString()).order('id'))),
    safe('진입 세션',()=>fetchAllRows<Session>(()=>supabaseAdmin.from('visitor_sessions').select('session_id,landing_page').gte('started_at',since).lte('started_at',now.toISOString()).order('id'))),
    safe('실제 상담 접수',()=>fetchAllRows<Consult>(()=>supabaseAdmin.from('consultations').select('id').gte('created_at',since).lte('created_at',now.toISOString()).order('id'))),
    safe('상담 진입 경로',()=>fetchAllRows<Entry>(()=>supabaseAdmin.from('consultation_ip_logs').select('consultation_id,entry_page').eq('blocked',false).not('consultation_id','is',null).gte('created_at',since).lte('created_at',now.toISOString()).order('id'))),
    safe('임시저장 글',()=>fetchAllRows<{id:number}>(()=>supabaseAdmin.from('blog_posts').select('id').eq('status','draft').order('id'))),
  ])
  const postsBySlug=new Map<string,ClusterPost>()
  for(const p of [...(blog||[]),...curatedClusterPosts()])if(p.slug&&p.title)postsBySlug.set(p.slug,p)
  const posts=Array.from(postsBySlug.values())
  const publicCases=(cases||[]).filter(c=>!caseAliases[c.slug]).map(c=>({...c,...originalCaseDefaults({slug:c.slug,center_categories:c.center_categories||undefined})}))
  const validConsults=new Set((consults||[]).map(r=>String(r.id)))
  const consultPaths=new Map<string,string>()
  if(consults&&entries)for(const e of entries){
    const id=String(e.consultation_id);const p=canonicalPath(e.entry_page)
    if(validConsults.has(id)&&p&&!consultPaths.has(id))consultPaths.set(id,p)
  }
  // Aggregate only paths and anonymous session identifiers; no names, contact details or case bodies returned.
  const pathViews=new Map<string,number>(),viewSessions=new Map<string,Set<string>>(),landingSessions=new Map<string,Set<string>>()
  const channelMap=new Map<string,number>(),dayMap=new Map<string,{date:string;search:number;ai:number}>()
  const keywordSessions=new Map<string,Set<string>>()
  for(let i=days-1;i>=0;i--){
    const date=new Date(now.getTime()-i*86400000+9*3600000).toISOString().slice(0,10)
    dayMap.set(date,{date,search:0,ai:0})
  }
  function add(map:Map<string,Set<string>>,p:string,id:string|null){if(!id)return;let s=map.get(p);if(!s){s=new Set();map.set(p,s)}s.add(id)}
  for(const v of views||[]){
    const path=canonicalPath(v.page_path);if(!path)continue
    pathViews.set(path,(pathViews.get(path)||0)+1);add(viewSessions,path,v.session_id)
    const ch=v.referrer_type||'direct';channelMap.set(ch,(channelMap.get(ch)||0)+1)
    const d=dayMap.get(new Date(Date.parse(v.created_at)+9*3600000).toISOString().slice(0,10))
    if(d){if(AI_CHANNELS.includes(ch))d.ai++;if(SEARCH_CHANNELS.includes(ch))d.search++}
    const k=(v.search_keyword||'').trim().replace(/\s+/g,' ')
    // Repeated aggregate search terms only; suppress contact-like strings and single-session searches.
    if(v.session_id&&k.length>=2&&k.length<=60&&!/[@\d]{4,}|@|https?:|(?:010|011)[-\s]?\d/.test(k)&&/변호사|법률|상담|로앤이|구치소|유치장|형사|민사|사기|추심|성범죄|기소|경찰|이혼|폭행/.test(k))add(keywordSessions,k,v.session_id)
  }
  for(const s of sessions||[]){const p=canonicalPath(s.landing_page);if(p)add(landingSessions,p,s.session_id)}
  const centers=topics.map(t=>{
    const articleLinks=selectTopicPosts(t,posts,undefined,posts.length)
    const relatedCases=publicCases.filter(c=>caseMatchesTopic(c,t.path))
    const links=new Set([...articleLinks.map(l=>canonicalPath(l.href)),...relatedCases.map(c=>canonicalPath('/cases/'+encodeURIComponent(c.slug)))])
    const matches=(p:string)=>p===t.path||p.startsWith(t.path+'/')||links.has(p)
    let pageViews=0;const visitIds=new Set<string>(),landingIds=new Set<string>()
    pathViews.forEach((value,p)=>{if(matches(p)){pageViews+=value;viewSessions.get(p)?.forEach(id=>visitIds.add(id))}})
    landingSessions.forEach((ids,p)=>{if(matches(p))ids.forEach(id=>landingIds.add(id))})
    let received=0;consultPaths.forEach(p=>{if(matches(p))received++})
    const main=MAIN_BLOG_CENTER_CATEGORIES.some(c=>c.href===t.path)
    const opportunities:string[]=[]
    if(blog&&articleLinks.length<3)opportunities.push('관련 법률정보 '+articleLinks.length+'건 — 검색 질문별 안내 보강')
    if(cases&&relatedCases.length===0)opportunities.push('공개 수행 사례 없음 — 실제 기록 확인 후 등록 검토')
    if(views&&pageViews>0&&articleLinks.length<3&&blog)opportunities.push('방문 기록이 있는 분야 — 자료 우선 보강')
    return {path:t.path,label:t.label,category:t.category,author:t.author,main,posts:blog?articleLinks.length:null,cases:cases?relatedCases.length:null,views:views?pageViews:null,visits:views?visitIds.size:null,landings:sessions?landingIds.size:null,consultations:entries&&consults?received:null,per100:entries&&consults&&sessions&&landingIds.size?Math.round(received/landingIds.size*1000)/10:null,opportunities}
  })
  const titleGroups=new Map<string,BlogRow[]>()
  for(const p of blog||[]){const key=normalizeBlogTitle(p.title);if(key){const rows=titleGroups.get(key)||[];rows.push(p);titleGroups.set(key,rows)}}
  const duplicateGroups=Array.from(titleGroups.values()).filter(g=>g.length>1)
  const dupIds=new Set(duplicateGroups.flatMap(g=>g.map(p=>p.id)))
  const blogIssues=(blog||[]).map(p=>{
    const issues:string[]=[]
    if(dupIds.has(p.id))issues.push('제목 중복 (공백·기호 제외)')
    if(!p.meta_description?.trim())issues.push('전용 메타 설명 미입력 (자동 대체 가능)')
    if(extractBlogFaq(p.content||'').length===0)issues.push('표준 Q&A 형식 미확인 — 필요시 보강')
    if(!p.published_at||Date.parse(p.published_at)>now.getTime())issues.push('공개 상태와 발행일 확인 (사이트맵 반영)')
    return {id:p.id,title:p.title,slug:p.slug,category:p.category,issues,publishedAt:p.published_at}
  })
  const summary={
    posts:blog?posts.length:null,dbPosts:blog?blog.length:null,drafts:drafts?drafts.length:null,cases:cases?publicCases.length:null,
    views:views?Array.from(pathViews.values()).reduce((a,b)=>a+b,0):null,
    sessions:sessions?new Set(sessions.map(s=>s.session_id).filter(Boolean)).size:null,
    searchViews:views?SEARCH_CHANNELS.reduce((a,c)=>a+(channelMap.get(c)||0),0):null,
    aiViews:views?AI_CHANNELS.reduce((a,c)=>a+(channelMap.get(c)||0),0):null,
    consultations:consults?validConsults.size:null,attributed:consults&&entries?consultPaths.size:null,
  }
  const keywords=Array.from(keywordSessions.entries()).filter(([,s])=>s.size>=3).map(([keyword,s])=>({keyword,sessions:s.size})).sort((a,b)=>b.sessions-a.sessions).slice(0,20)
  return NextResponse.json({generatedAt:now.toISOString(),days,warnings,summary,centers,channels:views?[...AI_CHANNELS,...SEARCH_CHANNELS].map(name=>({name,views:channelMap.get(name)||0})):null,daily:views?Array.from(dayMap.values()):[],keywords:views?keywords:null,content:blog?{duplicateGroups:duplicateGroups.length,duplicatePosts:dupIds.size,missingMeta:blogIssues.filter(r=>r.issues.some(i=>i.startsWith('전용'))).length,missingFaq:blogIssues.filter(r=>r.issues.some(i=>i.startsWith('표준'))).length,issueCount:blogIssues.filter(r=>r.issues.length).length,issues:blogIssues.filter(r=>r.issues.length).sort((a,b)=>(b.issues.length-a.issues.length)||(Date.parse(b.publishedAt||'')||0)-(Date.parse(a.publishedAt||'')||0)).slice(0,50)}:null},{headers:{'Cache-Control':'private, no-store'}})
}
