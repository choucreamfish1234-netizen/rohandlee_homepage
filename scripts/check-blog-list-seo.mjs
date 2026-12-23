import assert from 'node:assert/strict'
import { buildSync } from 'esbuild'
const js = buildSync({ stdin: { contents: "export { getBlogListView } from './src/lib/blog-list-seo'; export * from './src/lib/blog-url-aliases'", resolveDir: process.cwd(), loader:'ts' }, bundle: true, platform:'node', format:'esm', write:false, tsconfig:'tsconfig.json' }).outputFiles[0].text
const { getBlogListView, bankruptcyCanonicalSlug, LEGACY_BANKRUPTCY_SLUG, BANKRUPTCY_SLUG } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
const examples = [
  {}, {page:'2'}, {page:'3'}, {category:'형사사건'},
  {category:'형사사건 · 음주운전'}, {category:'가상자산·코인'},
  {category:'성범죄'}, {category:'학교폭력'},
  {category:'피해자 전문센터 · 성범죄 피해자 전담센터'},
  {category:'가상자산·코인', page:'2'},
]
const views = examples.map(getBlogListView)
assert.equal(new Set(views.map(v=>v.heading)).size, views.length)
assert.equal(new Set(views.map(v=>v.description)).size, views.length)
assert.equal(new Set(views.map(v=>v.href)).size, views.length)
assert.ok(views.every(v=>v.known))
assert.equal(getBlogListView({page:'1',category:'전체'}).href, '/blog')
assert.equal(getBlogListView({category:'성범죄 피해자 전담센터'}).href, views[8].href)
assert.equal(getBlogListView({category:'arbitrary-unknown-filter'}).known,false)
assert.equal(getBlogListView({page:'-1'}).page, 1)
assert.equal(getBlogListView({page:['2','8']}).page, 2)
console.log('SEO listing metadata: unique titles, descriptions, canonical paths and legacy filters verified')
assert.equal(bankruptcyCanonicalSlug(LEGACY_BANKRUPTCY_SLUG, []), LEGACY_BANKRUPTCY_SLUG)
assert.equal(bankruptcyCanonicalSlug(LEGACY_BANKRUPTCY_SLUG, [BANKRUPTCY_SLUG]), BANKRUPTCY_SLUG)
assert.equal(bankruptcyCanonicalSlug(BANKRUPTCY_SLUG, [LEGACY_BANKRUPTCY_SLUG]), LEGACY_BANKRUPTCY_SLUG)
assert.equal(bankruptcyCanonicalSlug(BANKRUPTCY_SLUG, []), BANKRUPTCY_SLUG)
console.log('SEO legacy article aliases: no redirects to missing articles')
