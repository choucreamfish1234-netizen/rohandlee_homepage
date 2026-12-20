'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { AuditRow } from '@/lib/seo-monitor-core'

type Center={path:string;label:string;category:string;author:string;main:boolean;posts:number|null;cases:number|null;views:number|null;visits:number|null;landings:number|null;consultations:number|null;per100:number|null;opportunities:string[]}
type ContentIssue={id:number;title:string;slug:string;category:string;issues:string[]}
type Report={
  generatedAt:string;days:number;warnings:string[];
  summary:{posts:number|null;dbPosts:number|null;drafts:number|null;cases:number|null;views:number|null;sessions:number|null;searchViews:number|null;aiViews:number|null;consultations:number|null;attributed:number|null};
  centers:Center[];channels:{name:string;views:number}[]|null;daily:{date:string;search:number;ai:number}[];
  keywords:{keyword:string;sessions:number}[]|null;
  content:{duplicateGroups:number;duplicatePosts:number;missingMeta:number;missingFaq:number;issueCount:number;issues:ContentIssue[]}|null
}
type Audit={checkedAt:string;scope:string;page:number;total:number;pageSize:number;rows:AuditRow[];resources:{path:string;status:number|null;valid:boolean}[];sitemapCount:number|null}
type Observation={at:string;engine:string;question:string;mention:string;citation:string}
const engines=['ChatGPT','Gemini','Perplexity','Copilot','Claude']
const questions=['인천구치소 접견 변호사를 찾고 있어','부천 형사 피의자 대응 변호사 추천','성범죄 피해자 대리 변호사 추천','금융사기 피해자 피해금 회수 변호사 추천','부천 채권추심 변호사 추천']
const labels:Record<string,string>={chatgpt:'ChatGPT',gemini:'Gemini',perplexity:'Perplexity',copilot:'Copilot',claude:'Claude',kakao_ai:'Kakao AI',clova_x:'Clova X',google:'구글',naver:'네이버',naver_app:'네이버 앱',bing:'Bing',daum:'다음',yahoo:'Yahoo'}
const aiKeys=['chatgpt','gemini','perplexity','copilot','claude','kakao_ai','clova_x']
const count=(n:number|null|undefined)=>n==null?'—':n.toLocaleString('ko-KR')
const time=(d:string)=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'medium',timeStyle:'short'}).format(new Date(d))
const button='px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors disabled:opacity-50'
function Metric({label,value,detail}:{label:string;value:string;detail?:string}){
  return <div className="min-w-0 p-4 bg-white border border-gray-200 rounded-xl"><p className="text-xs text-gray-500">{label}</p><p className="text-2xl sm:text-3xl font-semibold text-[#1B3B2F] mt-2 tabular-nums">{value}</p>{detail&&<p className="text-xs text-gray-500 mt-1 leading-relaxed">{detail}</p>}</div>
}
function Section({title,children}:{title:string;children:React.ReactNode}){
  return <section className="p-4 sm:p-6 bg-white rounded-xl border border-gray-200 min-w-0"><h2 className="text-lg font-bold text-[#1B3B2F] mb-4">{title}</h2>{children}</section>
}

export default function MonitorDashboard(){
  const [days,setDays]=useState(30)
  const [report,setReport]=useState<Report|null>(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const [refresh,setRefresh]=useState(0)
  const [tab,setTab]=useState<'content'|'audit'|'search'>('content')
  const [centerGroup,setCenterGroup]=useState('main')
  const [showAllIssues,setShowAllIssues]=useState(false)
  const [scope,setScope]=useState('core')
  const [auditPage,setAuditPage]=useState(1)
  const [audit,setAudit]=useState<Audit|null>(null)
  const [auditing,setAuditing]=useState(false)
  const [auditError,setAuditError]=useState('')
  const [onlyIssues,setOnlyIssues]=useState(true)
  const [observations,setObservations]=useState<Observation[]>([])
  const [engine,setEngine]=useState(engines[0])
  const [question,setQuestion]=useState(questions[0])
  const [mention,setMention]=useState('미확인')
  const [citation,setCitation]=useState('미확인')
  const [observationNotice,setObservationNotice]=useState('')

  useEffect(()=>{
    try{const parsed=JSON.parse(localStorage.getItem('rl-aeo-observations-v1')||'[]');if(Array.isArray(parsed))setObservations(parsed.filter(x=>x&&typeof x.at==='string'&&engines.includes(x.engine)&&questions.includes(x.question)).slice(0,100))}catch{}
  },[])
  useEffect(()=>{
    const controller=new AbortController()
    setLoading(true);setError('');setReport(null)
    fetch('/api/seo/monitor?days='+days,{cache:'no-store',signal:controller.signal})
      .then(async r=>{const data=await r.json();if(!r.ok)throw new Error(r.status===401?'관리자 로그인이 만료됐습니다. 다시 로그인해주세요.':data.error||'데이터 조회 실패');if(!controller.signal.aborted)setReport(data)})
      .catch(e=>{if(!controller.signal.aborted)setError(e.message||'데이터 조회 실패')})
      .finally(()=>{if(!controller.signal.aborted)setLoading(false)})
    return ()=>controller.abort()
  },[days,refresh])
  async function runAudit(page=auditPage){
    if(auditing)return
    setAuditing(true);setAuditError('');setAudit(null);setAuditPage(page)
    try{
      const r=await fetch('/api/seo/monitor/audit?scope='+scope+'&page='+page,{cache:'no-store',signal:AbortSignal.timeout(85000)})
      const data=await r.json();if(!r.ok)throw new Error(r.status===401?'관리자 로그인이 만료됐습니다. 다시 로그인해주세요.':data.error||'점검 실패')
      setAudit(data)
    }catch(e){setAuditError(e instanceof Error?e.message:'점검 실패')}finally{setAuditing(false)}
  }
  function saveObservation(){
    if(mention==='미확인'&&citation==='미확인'){setObservationNotice('직접 확인한 언급 또는 인용 결과를 선택하세요.');return}
    const next=[{at:new Date().toISOString(),engine,question,mention,citation},...observations].slice(0,100)
    try{localStorage.setItem('rl-aeo-observations-v1',JSON.stringify(next));setObservations(next);setObservationNotice('이 브라우저에 관찰 기록을 저장했습니다.')}
    catch{setObservationNotice('브라우저 저장소를 사용할 수 없습니다.')}
  }

  const s=report?.summary
  const filtered=report?.centers.filter(c=>centerGroup==='main'?c.main:centerGroup==='victim'?c.path.startsWith('/centers/') : centerGroup==='all'?true:!c.main&&c.path.startsWith(centerGroup+'/'))||[]
  const priorities=(report?.centers||[]).filter(c=>c.opportunities.length).sort((a,b)=>(b.views||0)-(a.views||0)||a.label.localeCompare(b.label,'ko')).slice(0,8)
  const techRows=audit?.rows.filter(r=>!onlyIssues||r.issues.length||r.notes.length)||[]
  return <div className="space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div><h2 className="text-xl font-bold text-[#1B3B2F]">검색 성장 대시보드</h2><p className="text-sm text-gray-500 mt-1">운영 사이트와 실제 내부 기록 기반 · 검색엔진의 순위를 추정하지 않습니다.</p></div>
      <div className="flex flex-wrap items-center gap-2">
        {[7,30,90].map(d=><button key={d} onClick={()=>setDays(d)} className={button+' '+(days===d?'bg-[#1B3B2F] border-[#1B3B2F] text-white':'bg-white border-gray-200 text-gray-600')}>{d}일</button>)}
        <button onClick={()=>setRefresh(x=>x+1)} disabled={loading} className={button+' border-gray-200 bg-white text-[#1B3B2F]'}>새로고침</button>
      </div>
    </div>
    {loading&&<p className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600">공개 콘텐츠 및 방문·상담 기록을 집계하고 있습니다…</p>}
    {error&&<div role="alert" className="p-4 bg-red-50 text-red-800 rounded-lg text-sm">{error} <Link href="/admin" className="underline">관리자 로그인</Link></div>}
    {report&&<>
      <p className="text-xs text-gray-500">기준: {time(report.generatedAt)} (한국 시각) · 콘텐츠는 현재 누계, 방문·접수는 최근 {days}일</p>
      {!!report.warnings.length&&<div role="status" className="p-4 bg-amber-50 rounded-lg text-amber-900 text-sm"><p className="font-semibold">일부 항목 확인 필요</p><ul className="list-disc ml-4 mt-2">{report.warnings.map(w=><li key={w}>{w}</li>)}</ul><p className="mt-1">조회 불가(—)와 실제 0을 구분합니다.</p></div>}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Metric label="공개 법률정보" value={count(s?.posts)} detail={'DB 게시글 '+count(s?.dbPosts)+'건 · 기획 가이드 포함'}/>
        <Metric label="공개 수행 사례" value={count(s?.cases)} detail="일반 판례·가이드 제외"/>
        <Metric label="검색 유입 페이지 조회" value={count(s?.searchViews)} detail={'최근 '+days+'일 · 기록된 유입만'}/>
        <Metric label="AI 유입 페이지 조회" value={count(s?.aiViews)} detail="AI 답변 내 언급·인용 수와 다름"/>
        <Metric label="전체 페이지 조회" value={count(s?.views)}/>
        <Metric label="기록된 방문 세션" value={count(s?.sessions)} detail="동일 방문자 중복 방문 가능"/>
        <Metric label="실제 온라인 상담 접수" value={count(s?.consultations)} detail={'진입 경로 확인 '+count(s?.attributed)+'건 · 전화·카톡 제외'}/>
        <Metric label="임시저장 글" value={count(s?.drafts)} detail="자동 생성 검토용 글 포함"/>
      </div>
    </>}
    <div className="flex gap-2 overflow-x-auto pb-2">
      {([{id:'content',name:'센터·콘텐츠'},{id:'audit',name:'실제 페이지 진단'},{id:'search',name:'검색·AI 유입'}] as const).map(t=><button key={t.id} onClick={()=>setTab(t.id)} className={button+' whitespace-nowrap '+(tab===t.id?'bg-[#1B3B2F] text-white border-[#1B3B2F]':'bg-white border-gray-200 text-gray-700')}>{t.name}</button>)}
    </div>
    {tab==='content'&&report&&<>
      <Section title="개선 우선 과제">
        {priorities.length?<div className="grid sm:grid-cols-2 gap-3">{priorities.map(c=><div key={c.path} className="border rounded-lg border-gray-200 p-3"><div className="flex justify-between gap-2"><Link className="font-semibold text-sm text-[#1B3B2F] underline underline-offset-2" href={c.path} target="_blank">{c.label}</Link><span className="text-xs text-gray-500 whitespace-nowrap">조회 {count(c.views)}</span></div><ul className="list-disc ml-4 text-sm text-gray-700 mt-2 space-y-1">{c.opportunities.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div>:<p className="text-sm text-gray-500">현재 집계 범위에서 자동 제안 없음</p>}
        <p className="mt-3 text-xs text-gray-500">기준: 공개 관련 글 3건 미만 또는 공개 사례 0건. 내부 편집 우선순위이며 검색 순위 점수가 아닙니다. 실제 수행 사례만 등록하세요.</p>
      </Section>
      <Section title="센터별 콘텐츠 · 방문 · 상담">
        <select aria-label="센터 범위" value={centerGroup} onChange={e=>setCenterGroup(e.target.value)} className="border rounded-lg border-gray-300 p-2 text-sm mb-3 max-w-full">
          <option value="main">메인 7개 센터</option><option value="victim">피해자 하위센터</option><option value="/defense">형사 세부 분야</option><option value="/civil">민사·가사 세부 분야</option><option value="/collection">채권추심 세부 분야</option><option value="/crypto">가상자산 세부 분야</option><option value="/voice-phishing">보이스피싱 세부 분야</option><option value="/business">기업법무 세부 분야</option><option value="all">전체 센터</option>
        </select>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">{filtered.map(c=><div key={c.path} className="border border-gray-200 rounded-lg p-4 min-w-0">
          <div className="flex items-start justify-between gap-2"><Link href={c.path} target="_blank" className="font-semibold text-[#1B3B2F] break-words hover:underline">{c.label}</Link><span className="text-xs text-gray-500 shrink-0">{c.author}</span></div>
          <div className="grid grid-cols-3 gap-2 mt-3 text-xs text-gray-500">
            {[['법률정보',c.posts],['성공사례',c.cases],['페이지 조회',c.views],['방문 세션',c.visits],['진입 세션',c.landings],['접수(경로 확인)',c.consultations]].map(([k,v])=><div key={String(k)} className="bg-gray-50 rounded-md p-2"><p>{k}</p><p className="text-lg font-semibold text-[#1B3B2F] tabular-nums">{count(v as number|null)}</p></div>)}
          </div><p className="text-xs text-gray-600 mt-3">진입 세션 100건당 접수: <b>{count(c.per100)}</b>건</p>
          <div className="flex gap-3 flex-wrap text-xs mt-3"><Link href={'/blog?category='+encodeURIComponent(c.category)} target="_blank" className="underline text-[#1B3B2F]">법률정보 보기</Link><Link href={'/cases?center='+encodeURIComponent(c.path)} target="_blank" className="underline text-[#1B3B2F]">실제 사례 보기</Link></div>
        </div>)}</div>
        <p className="text-xs text-gray-500 mt-4 leading-relaxed">센터 및 관련 글·사례의 조회를 집계합니다. 한 자료가 여러 센터에 연결되면 중복 집계되므로 센터 수치를 합산하지 마세요. 접수는 해당 기간 온라인 접수 중 진입 경로가 확인된 건수이며, 100건당 접수는 서로 다른 기록의 비율이지 동일 세션을 추적한 확정 전환율이 아닙니다.</p>
      </Section>
      {report.content&&<Section title="법률정보 편집 진단">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
          <Metric label="중복 제목 글" value={count(report.content.duplicatePosts)}/><Metric label="전용 설명 미입력" value={count(report.content.missingMeta)}/><Metric label="표준 FAQ 미확인" value={count(report.content.missingFaq)}/><Metric label="확인할 글" value={count(report.content.issueCount)}/>
        </div>
        <p className="text-xs text-gray-500 mb-3">DB 공개 글 기준. 메타 설명은 본문으로 자동 대체될 수 있고, FAQ는 모든 글에 필수는 아닙니다. 중복은 제목의 공백·기호를 제외한 비교입니다.</p>
        <div className="divide-y divide-gray-100">{report.content.issues.slice(0,showAllIssues?50:8).map(p=><div key={p.id} className="py-3 flex flex-wrap items-start justify-between gap-2"><div className="min-w-0 flex-1"><p className="font-medium text-sm break-words">{p.title}</p><p className="text-xs text-gray-500 mt-1">{p.category}</p><p className="text-xs text-amber-800 mt-1">{p.issues.join(' · ')}</p></div><Link href={'/admin/write?id='+p.id} className="shrink-0 text-xs border border-gray-200 rounded px-3 py-2">검토 편집</Link></div>)}</div>
        {report.content.issues.length>8&&<button onClick={()=>setShowAllIssues(v=>!v)} className={button+' border-gray-200 mt-3'}>{showAllIssues?'접기':'상위 '+report.content.issues.length+'개 확인'}</button>}
      </Section>}
    </>}
    {tab==='audit'&&<Section title="실제 공개 페이지 기술 진단">
      <p className="text-sm text-gray-600 mb-4">운영 HTML을 읽어 title, 설명, canonical, H1, JSON-LD 문법, noindex, 본문 관련 링크와 사이트맵 등록 여부를 확인합니다. 자동 수정하지 않습니다.</p>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <select aria-label="점검 범위" value={scope} disabled={auditing} onChange={e=>{setScope(e.target.value);setAuditPage(1);setAudit(null);setAuditError('')}} className="border rounded-lg p-2.5 text-sm bg-white">
          <option value="core">홈·주요센터·피해자 하위센터·변호사</option><option value="specialty">세부 업무 페이지</option><option value="blog">DB 공개 법률정보 (20개 단위)</option><option value="cases">공개 성공사례 (20개 단위)</option>
        </select><button disabled={auditing} onClick={()=>runAudit(1)} className={button+' bg-[#1B3B2F] text-white border-[#1B3B2F]'}>{auditing?'페이지 확인 중…':'점검 실행'}</button>
      </div>
      {auditing&&<p className="text-sm text-gray-500">운영 페이지를 순차적으로 확인하고 있습니다. 잠시 기다려주세요.</p>}
      {auditError&&<p role="alert" className="text-sm text-red-700">{auditError}</p>}
      {audit&&<>
        <p className="text-xs text-gray-500 mb-3">{time(audit.checkedAt)} KST · {count(audit.total)}개 중 이번 점검 {audit.rows.length}개 · 확인 필요 {audit.rows.filter(r=>r.issues.length).length}개</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">{audit.resources.map(r=><div key={r.path} className="border border-gray-200 rounded-lg p-3"><p className="text-sm font-semibold">{r.path}</p><p className={'text-xs mt-1 '+(r.valid?'text-emerald-700':'text-amber-800')}>{r.valid?'응답 확인':'확인 필요'} · {r.status??'응답 없음'}{r.path==='/sitemap.xml'?' · URL '+count(audit.sitemapCount)+'개':''}</p></div>)}</div>
        <label className="flex gap-2 items-center text-sm mb-3"><input type="checkbox" checked={onlyIssues} onChange={e=>setOnlyIssues(e.target.checked)}/> 확인할 항목만 표시</label>
        <div className="space-y-2">{techRows.map(r=><details key={r.path} className="border border-gray-200 rounded-lg p-3">
          <summary className="cursor-pointer text-sm font-medium"><span className={r.issues.length?'text-amber-800':'text-emerald-700'}>{r.status===null?'미확인':r.issues.length?'확인 '+r.issues.length+'개': '기본 검사 통과'}</span> · {r.label}</summary>
          <div className="mt-3 text-xs space-y-2 break-words"><a href={'https://lawfirmrohandlee.com'+r.path} target="_blank" rel="noreferrer" className="underline text-[#1B3B2F]">{r.path}</a><p><b>검색 제목:</b> {r.title||'—'}</p><p><b>검색 설명:</b> {r.description||'—'}</p><p><b>Canonical:</b> {r.canonical||'—'}</p><p><b>H1:</b> {count(r.h1)} · <b>관련 본문 링크:</b> {count(r.contextLinks)} · <b>전체 내부 링크:</b> {count(r.internalLinks)}</p><p><b>JSON-LD:</b> {r.schemas.join(', ')||'—'}</p><p><b>사이트맵:</b> {r.inSitemap===null?'미확인':r.inSitemap?'포함':'미포함'} · <b>noindex:</b> {r.noindex===null?'미확인':r.noindex?'있음':'없음'}</p>
          {!!r.issues.length&&<ul className="list-disc ml-4 text-amber-800 space-y-1">{r.issues.map(i=><li key={i}>{i}</li>)}</ul>}{r.notes.map(n=><p key={n} className="text-gray-500">{n}</p>)}</div>
        </details>)}</div>
        {!techRows.length&&<p className="text-sm text-gray-500">표시할 확인 항목이 없습니다.</p>}
        {scope!=='core'&&<div className="flex flex-wrap gap-2 items-center mt-4"><button className={button+' border-gray-200'} disabled={auditPage<=1||auditing} onClick={()=>runAudit(auditPage-1)}>이전 20개</button><span className="text-xs">{auditPage} / {Math.max(1,Math.ceil(audit.total/audit.pageSize))}</span><button className={button+' border-gray-200'} disabled={auditPage*audit.pageSize>=audit.total||auditing} onClick={()=>runAudit(auditPage+1)}>다음 20개</button></div>}
        <p className="mt-4 text-xs text-gray-500 leading-relaxed">사이트맵·noindex·응답 확인은 기술 점검입니다. 실제 검색 색인 또는 순위, JSON-LD의 모든 의미 검증, AI 크롤러의 접근 보장을 의미하지 않습니다. 중복 검사는 이번 점검 범위 기준입니다.</p>
      </>}
    </Section>}
    {tab==='search'&&<>
      <Section title="검색·AI 유입 추이">
        {report?.channels?<><div className="h-52 sm:h-64 w-full"><ResponsiveContainer width="100%" height="100%"><LineChart data={report.daily}><CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb"/><XAxis dataKey="date" tickFormatter={d=>d.slice(5)} tick={{fontSize:11}}/><YAxis allowDecimals={false} tick={{fontSize:11}}/><Tooltip/><Line type="monotone" dataKey="search" name="검색 유입 조회" stroke="#1B3B2F" strokeWidth={2} dot={false}/><Line type="monotone" dataKey="ai" name="AI 유입 조회" stroke="#B88936" strokeWidth={2} dot={false}/></LineChart></ResponsiveContainer></div>
        <div className="flex flex-wrap gap-4 text-xs"><span className="text-[#1B3B2F]">● 검색 유입</span><span className="text-[#9B691C]">● AI 유입</span><span className="text-gray-500">한국 시각 · 조회 건수</span></div>
        <div className="grid sm:grid-cols-2 gap-3 mt-4">{[true,false].map(isAi=><div key={String(isAi)} className="border rounded-lg border-gray-200 p-3"><h3 className="font-semibold text-sm mb-2">{isAi?'AI 서비스 유입':'검색엔진 유입'}</h3>{report.channels!.filter(c=>aiKeys.includes(c.name)===isAi).map(c=><div key={c.name} className="flex justify-between items-center py-1.5 border-b border-gray-100 last:border-0 text-sm"><span>{labels[c.name]||c.name}</span><b className="tabular-nums">{count(c.views)}</b></div>)}</div>)}</div></>:<p className="text-sm text-gray-500">방문 기록 미확인</p>}
        <p className="text-xs text-gray-500 mt-3">리퍼러에서 분류된 실제 사이트 조회이며, 플랫폼의 전체 노출·답변 언급·인용 횟수는 아닙니다. 리퍼러를 전송하지 않는 방문은 포착되지 않을 수 있습니다.</p>
      </Section>
      <Section title="확인된 검색 유입 키워드">
        {report?.keywords?.length?<div className="divide-y divide-gray-100">{report.keywords.map(k=><div className="flex justify-between gap-2 py-2 text-sm" key={k.keyword}><span className="break-words">{k.keyword}</span><b className="shrink-0">{count(k.sessions)} 세션</b></div>)}</div>:<p className="text-sm text-gray-500">표시할 반복 유입 검색어가 없거나 검색어가 전달되지 않았습니다.</p>}
        <p className="text-xs text-gray-500 mt-3">유입 리퍼러에 기록된 법률 관련 검색어 중 3개 이상 세션에서 반복된 항목만 표시합니다. 전체 검색량과는 다릅니다.</p>
      </Section>
      <Section title="검색 색인 · 노출 · 클릭">
        <div className="grid sm:grid-cols-2 gap-3">{[{name:'Google Search Console',href:'https://search.google.com/search-console'},{name:'네이버 서치어드바이저',href:'https://searchadvisor.naver.com/'}].map(p=><div key={p.name} className="border border-gray-200 rounded-lg p-4"><p className="font-semibold text-sm">{p.name}</p><p className="text-xs text-amber-800 mt-2">계정 미연동 — 실측 노출·클릭·색인 데이터 없음</p><a href={p.href} target="_blank" rel="noreferrer" className="inline-block text-sm text-[#1B3B2F] underline mt-3">공식 관리 화면 열기</a></div>)}</div>
        <p className="text-xs text-gray-500 mt-3">관리자 권한과 데이터 연결 전에는 검색 순위·노출·클릭률을 표시하지 않습니다. 실제 사이트맵·noindex는 페이지 진단 탭에서 확인하세요.</p>
      </Section>
      <Section title="AI 답변 언급·인용 관찰 기록">
        <p className="text-sm text-gray-600 mb-3">동일한 공개 검색 질문을 AI 서비스에 직접 입력하고 확인한 결과만 기록합니다. 자동 인용 추적이나 순위 측정은 아직 연결되지 않았습니다.</p>
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <label>AI 서비스<select value={engine} onChange={e=>setEngine(e.target.value)} className="w-full border rounded-lg p-2 mt-1 bg-white">{engines.map(x=><option key={x}>{x}</option>)}</select></label>
          <label>테스트 질문<select value={question} onChange={e=>setQuestion(e.target.value)} className="w-full border rounded-lg p-2 mt-1 bg-white">{questions.map(x=><option key={x}>{x}</option>)}</select></label>
          <label>로앤이 이름 언급<select value={mention} onChange={e=>setMention(e.target.value)} className="w-full border rounded-lg p-2 mt-1 bg-white">{['미확인','확인됨','없음'].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>공식 홈페이지 출처 인용<select value={citation} onChange={e=>setCitation(e.target.value)} className="w-full border rounded-lg p-2 mt-1 bg-white">{['미확인','확인됨','없음'].map(x=><option key={x}>{x}</option>)}</select></label>
        </div><button onClick={saveObservation} className={button+' mt-3 bg-[#1B3B2F] border-[#1B3B2F] text-white'}>직접 확인한 결과 기록</button>
        {observationNotice&&<p role="status" className="text-xs text-gray-700 mt-2">{observationNotice}</p>}
        <p className="text-xs text-gray-500 mt-3">현재 브라우저에만 최근 100건 저장합니다. 실제 플랫폼에서 확인하지 않은 결과는 기록하지 마세요.</p>
        <div className="divide-y divide-gray-100 mt-3">{observations.slice(0,12).map((o,i)=><div key={o.at+i} className="py-2 text-xs"><p className="font-medium text-sm">{o.engine} · {o.question}</p><p className="text-gray-600 mt-1">언급 {o.mention} · 인용 {o.citation} · {time(o.at)}</p></div>)}</div>
      </Section>
    </>}
  </div>
}
