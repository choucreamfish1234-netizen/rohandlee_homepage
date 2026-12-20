// Read-only measurement helpers. This is a technical readiness check, never a search ranking.
export const MONITOR_ORIGIN = 'https://lawfirmrohandlee.com'
export const AI_CHANNELS = ['chatgpt','gemini','perplexity','copilot','claude','kakao_ai','clova_x']
export const SEARCH_CHANNELS = ['google','naver','naver_app','bing','daum','yahoo']

export function canonicalPath(input: string | null | undefined): string | null {
  if (!input || input.length>2000) return null
  try {
    const url = new URL(input,MONITOR_ORIGIN)
    if (url.origin!==MONITOR_ORIGIN || !/^https?:$/.test(url.protocol)) return null
    const path = decodeURIComponent(url.pathname).replace(/\/+$/,'') || '/'
    if (/^\/(?:admin|api)(?:\/|$)/.test(path)) return null
    return path
  } catch { return null }
}
function decode(s: string) {
  return s.replace(/&(?:amp|quot|apos|lt|gt|nbsp|#39|#34);/gi, x => (({
    '&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>','&nbsp;':' ','&#39;':"'",'&#34;':'"'
  } as Record<string,string>)[x.toLowerCase()]||x)).trim()
}
function attribute(tag: string, key: string) {
  const match=tag.match(new RegExp('\\s'+key+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))','i'))
  return match?decode(match[1]??match[2]??match[3]??''):''
}
function typesOf(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(typesOf)
  if (!value || typeof value!=='object') return []
  const o=value as Record<string,unknown>
  return [...(typeof o['@type']==='string'?[o['@type']]:Array.isArray(o['@type'])?o['@type'].filter((v):v is string=>typeof v==='string'):[]),...typesOf(o['@graph'])]
}
export type AuditRow = {
  path:string;label:string; status:number|null; title:string;description:string;canonical:string;
  h1:number|null;schemas:string[];internalLinks:number|null;contextLinks:number|null;
  noindex:boolean|null;inSitemap:boolean|null;issues:string[];notes:string[]
}
export function normalizeSitemap(xml:string):Set<string> {
  const set=new Set<string>()
  for(const m of Array.from(xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi))) {
    const path=canonicalPath(decode(m[1])); if(path) set.add(path)
  }
  return set
}
export function inspectPage(path:string,label:string,status:number,html:string,headerRobots:string,sitemap:Set<string>|null):AuditRow {
  const row:AuditRow={path,label,status,title:'',description:'',canonical:'',h1:null,schemas:[],internalLinks:null,contextLinks:null,noindex:null,inSitemap:sitemap?sitemap.has(path):null,issues:[],notes:[]}
  if(status!==200){row.issues.push('HTTP '+status+' — 정상 공개 페이지 아님');return row}
  const head=html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1]||html
  row.title=decode(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'')
  const metas=head.match(/<meta\b[^>]*>/gi)||[]
  row.description=attribute(metas.find(t=>attribute(t,'name').toLowerCase()==='description')||'','content')
  const canon=(head.match(/<link\b[^>]*>/gi)||[]).find(t=>attribute(t,'rel').toLowerCase().split(/\s+/).includes('canonical'))
  row.canonical=attribute(canon||'','href')
  row.noindex=/(?:^|[\s,;])noindex(?:$|[\s,;])/i.test([headerRobots,...metas.filter(t=>['robots','googlebot','bingbot'].includes(attribute(t,'name').toLowerCase())).map(t=>attribute(t,'content'))].join(','))
  let invalid=0
  for(const match of Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))){
    if(attribute(' '+match[1],'type').toLowerCase()!=='application/ld+json')continue
    try {row.schemas.push(...typesOf(JSON.parse(match[2])))} catch {invalid++}
  }
  row.schemas=Array.from(new Set(row.schemas))
  // Strip executable/style/template content before counting visible headings and links.
  const body=html.replace(/<(script|style|template|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
  row.h1=(body.match(/<h1(?:\s|>)/gi)||[]).length
  const hrefs=(source:string)=>Array.from(new Set((source.match(/<a\b[^>]*>/gi)||[]).map(t=>attribute(t,'href')).filter(h=>h&&(h.startsWith('/')&&!h.startsWith('//')||h.startsWith(MONITOR_ORIGIN+'/'))).map(canonicalPath).filter((h):h is string=>!!h&&h!==path)))
  row.internalLinks=hrefs(body).length
  const content=body.replace(/<(header|footer|nav)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
  row.contextLinks=hrefs(content).filter(p=>/^\/(?:blog|cases|defense|civil|collection|crypto|voice-phishing|business|centers|lawyers)(?:\/|$)/.test(p)).length
  if(!row.title)row.issues.push('title 누락')
  if(!row.description)row.issues.push('meta description 누락')
  if(!row.canonical)row.issues.push('canonical 누락')
  else if(canonicalPath(row.canonical)!==path)row.issues.push('canonical 경로 불일치')
  if(row.h1!==1)row.issues.push('H1 '+row.h1+'개 — 주제 표제 확인')
  if(row.noindex)row.issues.push('noindex 설정 발견')
  if(invalid)row.issues.push('JSON-LD 파싱 오류 '+invalid+'개')
  if(!row.schemas.length)row.issues.push('JSON-LD 유형 미확인')
  if(row.inSitemap===false)row.issues.push('사이트맵에 경로 미포함')
  if(row.contextLinks===0)row.issues.push('본문 관련 업무·자료 링크 미확인')
  if(row.title.length>75)row.notes.push('긴 제목 — 검색결과 표시 확인')
  if(row.description.length>180)row.notes.push('긴 설명 — 검색결과 표시 확인')
  return row
}
