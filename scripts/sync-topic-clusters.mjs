// Build crawlable links directly into the renewed, static center HTML.
// Only published, public content is retrieved from the database; no content is committed to source control.
import { readFileSync, writeFileSync } from 'node:fs'
import { buildSync } from 'esbuild'
import { createClient } from '@supabase/supabase-js'
import { publishVerifiedCases, publicationMessage } from './publish-drug-crypto-cases-20261223.mjs'
import { publishRugPullGuide, rugPullPublicationMessage } from './publish-rug-pull-guide-20261223.mjs'
await publishVerifiedCases()
await publishRugPullGuide()
const compiled = buildSync({ stdin:{ contents:"export * from './src/lib/topic-clusters'; export * from './src/lib/topic-cluster-curated'", resolveDir:process.cwd(),loader:'ts' }, bundle:true, platform:'node', format:'esm', write:false, tsconfig:'tsconfig.json' }).outputFiles[0].text
const { topics, curatedClusterPosts, selectTopicCases, selectTopicPosts, topicBlogHref, topicCasesHref, authorProfile } = await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'))
const routes = JSON.parse(readFileSync('src/data/renewal-routes.json','utf8'))
const publicationRows = JSON.parse(readFileSync('scripts/publications/drug-crypto-cases-20261223.json','utf8'))
const drugCaseSlugs = publicationRows.filter(c=>c.center_categories.includes('/defense/drugs')).map(c=>c.slug)
const cryptoCaseSlugs = publicationRows.filter(c=>c.center_categories.includes('/crypto')).map(c=>c.slug)
let posts = curatedClusterPosts(), cases = []
const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
if(url && key){
  try{
    const db=createClient(url,key)
    const [p,c]=await Promise.all([
      db.from('blog_posts').select('slug,title,category,published_at').eq('status','published').lte('published_at',new Date().toISOString()).order('published_at',{ascending:false}).limit(1000),
      db.from('success_cases').select('slug,title,summary,badge,center_categories,representation_side,sort_order,lawyer_ids,practice_area,offense_types').eq('published',true).limit(1000),
    ])
    if(!p.error) posts=[...p.data,...posts]
    if(!c.error) cases=c.data
  }catch{ console.warn('topic clusters: using public curated links only') }
}
if(process.env.VERCEL_ENV==='production' && process.env.VERCEL_GIT_COMMIT_MESSAGE?.trim()===publicationMessage && !publicationRows.every(r=>cases.some(c=>c.slug===r.slug))) throw new Error('Published case records not in public catalog')
if(process.env.VERCEL_ENV==='production' && process.env.VERCEL_GIT_COMMIT_MESSAGE?.trim()===rugPullPublicationMessage && !posts.some(p=>p.slug==='rug-pull-victim-first-72-hours-report-complaint')) throw new Error('New public guide not in article catalog')
if(process.env.VERCEL_ENV==='production' && process.env.VERCEL_GIT_COMMIT_MESSAGE?.trim()==="Fix crypto legal information parent filter and verify published guide"){
  if(!url || !key) throw new Error('Public category filter verification requires database access')
  const db=createClient(url,key)
  const {data,error}=await db.from('blog_posts').select('slug,category').eq('status','published').like('category','가상자산·코인%').eq('slug','rug-pull-victim-first-72-hours-report-complaint').maybeSingle()
  if(error || !data) throw new Error('Crypto parent category filter could not verify published guide: '+(error?.message||'missing record'))
  console.log('Crypto parent category filter: verified '+data.slug+' in '+data.category)
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const list=links=>links.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.title)+' ↗</a></li>').join('')
function section(t){
  const articles=selectTopicPosts(t,posts), records=selectTopicCases(t,cases)
  const author=authorProfile(t.author)
  return '<section class="rich-section topic-cluster" data-topic-cluster="'+esc(t.path)+'" id="related-legal-content"><div class="rich-heading"><h2>관련 법률정보와<br/>실제 수행 사례.</h2><p>'+esc(t.label)+' 분야의 관련 자료를 확인하세요.</p></div><div class="rich-copy">'+
    '<div data-topic-posts><h3>관련 법률정보</h3><ul data-topic-post-list>'+list(articles)+'</ul><p><a class="text-link" href="'+esc(topicBlogHref(t))+'">이 분야 법률정보 전체 보기 ↗</a></p></div>'+
    '<div data-topic-cases'+(records.length?'':' hidden')+'><h3>로앤이 실제 수행 사례</h3><ul data-topic-case-list>'+list(records)+'</ul><p><a class="text-link" href="'+esc(topicCasesHref(t))+'">이 분야 성공사례 전체 보기 ↗</a></p></div>'+
    (author?'<p><a class="text-link" href="'+esc(author.href)+'">'+esc(author.title)+' ↗</a></p>':'')+
    '</div></section>'
}
function publicationCaseSection(slugs, marker, heading, href, linkLabel) {
  const records = slugs.map(slug=>cases.find(c=>c.slug===slug)).filter(Boolean)
  const cards = records.map(c=>'<a class="case-card" href="/cases/'+esc(encodeURIComponent(c.slug))+'"><span class="eyebrow">실제 수행 사례 · '+(c.representation_side==='victim'?'피해자 대리':'피의자 대응')+'</span><h3>'+esc(c.title)+'</h3><p>'+esc(c.summary)+'</p><strong>'+esc(c.badge)+'</strong><span class="case-read">사례 자세히 보기 ↗</span></a>').join('')
  return '<section class="case-section" id="cases" data-'+marker+'-cases=""'+(records.length?'':' hidden')+'><div class="case-heading"><div><span class="eyebrow">CASE RECORDS</span><h2>'+esc(heading)+'</h2></div><a href="'+esc(href)+'">'+esc(linkLabel)+' ↗</a></div><div class="case-grid">'+cards+'</div><p class="case-note">로앤이가 직접 수행한 익명 처리 사례입니다. 사건별 결과는 사실관계와 증거에 따라 달라지며 동일한 결과를 보장하지 않습니다.</p></section>'
}
let count=0
for(const {source,destination} of routes){
  const t=topics.find(t=>t.path===source)
  if(!t)continue
  const file='public'+destination, original=readFileSync(file,'utf8')
  let html=original.replace(/<section class="rich-section topic-cluster" data-topic-cluster="[\s\S]*?<\/section>/g,'').replace(/<script src="\/renewal\/topic-clusters\.js" defer><\/script>/g,'')
  if(source==='/defense/drugs'){
    html=html.replace(/<section class="case-section" id="cases" data-drug-cases=""[\s\S]*?<\/section>/g,'')
    const beforeApproach=html.indexOf('<section class="rich-section" id="approach">')
    if(beforeApproach>=0)html=html.slice(0,beforeApproach)+publicationCaseSection(drugCaseSlugs,'drug','마약 사건 실제 성공사례','/cases?center=%2Fdefense%2Fdrugs','마약 성공사례 전체 보기')+html.slice(beforeApproach)
  }
  if(source==='/crypto'){
    html=html.replace(/<section class="case-section" id="cases" data-crypto-cases=""[\s\S]*?<\/section>/g,'')
    const beforeGuides=html.indexOf('<section class="case-section" id="case-guides">')
    if(beforeGuides>=0)html=html.slice(0,beforeGuides)+publicationCaseSection(cryptoCaseSlugs,'crypto','가상자산·코인 실제 성공사례','/cases?center=%2Fcrypto','가상자산·코인 성공사례 전체 보기')+html.slice(beforeGuides)
  }
  const contact=html.indexOf('<section class="contact"')
  const at=contact>=0?contact:html.lastIndexOf('</main>')
  if(at<0)continue
  html=html.slice(0,at)+section(t)+html.slice(at)
  html=html.replace('</body>','<script src="/renewal/topic-clusters.js" defer></script></body>')
  if(html!==original)writeFileSync(file,html)
  count++
}
console.log('topic clusters: '+count+' center pages linked, '+posts.length+' public article records and '+cases.length+' public case records')
