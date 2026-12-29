import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { centerMoves, archiveOnly, currentHref, replaceOldLinks } from '../src/lib/retired-centers.mjs'

const current = new Set(Object.values(JSON.parse(readFileSync('src/data/multisite-indexable.json','utf8'))).flat())
for(const [path, dest] of centerMoves) {
  assert(current.has(dest), 'Missing live replacement for '+path)
  assert(!archiveOnly.has(path))
  assert.equal(currentHref(path+'?utm_source=naver'),dest+'?utm_source=naver')
  assert.equal(currentHref('https://lawfirmrohandlee.com'+path),dest)
  assert.equal(currentHref(dest),dest)
}
for(const url of current) {
  assert.equal(currentHref(url),url)
  assert(!archiveOnly.has(new URL(url).pathname))
}
for(const path of archiveOnly) assert.equal(currentHref(path),undefined)
for(const path of ['/centers/cases','/centers/news','/centers/news/interview','/legal-information','/blog/asset-recovery','/cases/recovery','/centers/sexual-crime/guide/evidence','/defense/warrant/incheon','/consultation?x=1#inquiry','https://example.com/centers/asset-recovery','tel:032-207-8788','https://pf.kakao.com/_YxgWxcn/chat']) {
  assert.equal(currentHref(path),path)
}
const old='<a href="/centers/asset-recovery" class="cta">회수 안내</a>'
const kept='<script>'+old+'</script><a href="/centers/cases">실제 사례</a>'
const updated=replaceOldLinks(old+kept)
assert.equal(updated,'<a href="https://rohandlee-finance.com/legal-information/recovery" class="cta">회수 안내</a>'+kept)
assert.equal(replaceOldLinks(updated),updated)
assert.equal(replaceOldLinks('<a href="/centers/corporate">안내</a>'),'<a aria-disabled="true">안내</a>')
process.env.VERCEL_ENV='production'
process.env.ROHANDLEE_MULTISITE_RELEASE='1'
const {default: config}=await import('../next.config.mjs')
const redirects=await config.redirects()
for(const [source,destination] of centerMoves){
  const rules=redirects.filter(r=>r.source===source)
  assert.deepEqual(rules,[{source,destination,statusCode:301}])
  const legacy=redirects.find(r=>r.source==='/renewal/pages'+source+'/index.html')
  if(legacy)assert.equal(legacy.destination,destination)
}
console.log('Verified '+centerMoves.size+' replacements, '+archiveOnly.size+' archive rules and '+current.size+' live site URLs')
