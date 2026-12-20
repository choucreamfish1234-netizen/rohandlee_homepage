// Build crawlable links directly into the renewed, static center HTML.
// Only published, public content is retrieved from the database; no content is committed to source control.
import { readFileSync, writeFileSync } from 'node:fs'
import { buildSync } from 'esbuild'
import { createClient } from '@supabase/supabase-js'
const compiled = buildSync({ stdin:{ contents:"export * from './src/lib/topic-clusters'; export * from './src/lib/topic-cluster-curated'", resolveDir:process.cwd(),loader:'ts' }, bundle:true, platform:'node', format:'esm', write:false, tsconfig:'tsconfig.json' }).outputFiles[0].text
const { topics, curatedClusterPosts, selectTopicCases, selectTopicPosts, topicBlogHref, topicCasesHref, authorProfile } = await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'))
const routes = JSON.parse(readFileSync('src/data/renewal-routes.json','utf8'))
let posts = curatedClusterPosts(), cases = []
const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
if(url && key){
  try{
    const db=createClient(url,key)
    const [p,c]=await Promise.all([
      db.from('blog_posts').select('slug,title,category,published_at').eq('status','published').lte('published_at',new Date().toISOString()).order('published_at',{ascending:false}).limit(1000),
      db.from('success_cases').select('slug,title,center_categories,representation_side,sort_order,lawyer_ids,practice_area,offense_types').eq('published',true).limit(1000),
    ])
    if(!p.error) posts=[...p.data,...posts]
    if(!c.error) cases=c.data
  }catch{ console.warn('topic clusters: using public curated links only') }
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
let count=0
for(const {source,destination} of routes){
  const t=topics.find(t=>t.path===source)
  if(!t)continue
  const file='public'+destination, original=readFileSync(file,'utf8')
  let html=original.replace(/<section class="rich-section topic-cluster" data-topic-cluster="[\s\S]*?<\/section>/g,'').replace(/<script src="\/renewal\/topic-clusters\.js" defer><\/script>/g,'')
  const contact=html.indexOf('<section class="contact"')
  const at=contact>=0?contact:html.lastIndexOf('</main>')
  if(at<0)continue
  html=html.slice(0,at)+section(t)+html.slice(at)
  html=html.replace('</body>','<script src="/renewal/topic-clusters.js" defer></script></body>')
  if(html!==original)writeFileSync(file,html)
  count++
}
console.log('topic clusters: '+count+' center pages linked, '+posts.length+' public article records and '+cases.length+' public case records')
