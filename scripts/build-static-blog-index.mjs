import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const routes = JSON.parse(readFileSync('src/data/renewal-routes.json', 'utf8'))
const criminal = '형사사건'
const victim = '피해자 전문센터'
const civil = '민사·가사'
const detention = criminal + ' · 구속영장·긴급체포'
const localCategories = {
  'criminal-lawyer': criminal, 'civil-lawyer': civil,
  'divorce-lawyer': civil + ' · 이혼·재산분할', 'female-lawyer': '법률정보',
  'detention-lawyer': detention, 'fraud-lawyer': criminal + ' · 사기·횡령·배임',
  'dui-lawyer': criminal + ' · 음주운전', 'sexual-crime-lawyer': criminal + ' · 성범죄 혐의 대응',
  'stalking-lawyer': victim + ' · 신체범죄 피해 전담센터',
  'real-estate-lawyer': civil + ' · 부동산·임대차·명도',
  'debt-collection-lawyer': '채권추심', 'assault-lawyer': criminal + ' · 폭행·상해',
  'drug-lawyer': criminal + ' · 마약', 'embezzlement-lawyer': criminal + ' · 사기·횡령·배임',
  'defamation-lawyer': victim,
  'voice-phishing-lawyer': '보이스피싱', 'labor-lawyer': civil + ' · 노동·임금 분쟁',
  'traffic-accident-lawyer': criminal + ' · 교통사고·교통범죄',
  'digital-sex-crime-lawyer': victim + ' · 성범죄 피해자 전담센터',
  'inheritance-lawyer': civil + ' · 상속·유류분',
}
function categoryFor(slug, html) {
  if (slug.startsWith('bucheon-')) return localCategories[slug.slice(8)] || '법률정보'
  if (/^(incheon|seoul|suwon|dongbu)-/.test(slug) || /구치소 접견 가이드/.test(html)) return detention
  if (/^d\d\d-/.test(slug) || /형사 대응 가이드/.test(html)) return criminal
  if (/채권추심 가이드/.test(html)) return '채권추심'
  return '법률정보'
}
function collect(node, out) {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) { node.forEach(item => collect(item, out)); return }
  if (['Article', 'BlogPosting', 'NewsArticle'].includes(node['@type'])) out.push(node)
  if (node['@graph']) collect(node['@graph'], out)
}
import { archiveOnly, centerMoves } from '../src/lib/retired-centers.mjs'
const posts = []
for (const {source, destination} of routes) {
  if (!/^\/blog\/[^/]+$/.test(source)) continue
  const html = readFileSync('public' + destination, 'utf8')
  const articles = []
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    collect(JSON.parse(match[1]), articles)
  }
  const article = articles.find(a => typeof a.headline === 'string' && a.headline.trim())
  // Non-article hubs use their own navigation, not a fabricated blog post.
  if (!article) { console.warn('No Article schema for ' + source); continue }
  const slug = source.slice('/blog/'.length)
  const date = typeof article.datePublished === 'string' && Number.isFinite(Date.parse(article.datePublished)) ? article.datePublished : null
  const excerpt = typeof article.description === 'string' ? article.description : null
  posts.push({
    id: -10000 - posts.length, slug, title: article.headline, excerpt, meta_description: excerpt,
    category: categoryFor(slug, html), tags: [], thumbnail_url: null, content: '',
    author: typeof article.author?.name === 'string' ? article.author.name : '법률사무소 로앤이',
    status: 'published', view_count: 0, is_featured: false, published_at: date,
    scheduled_at: null, naver_content: null, naver_published: false,
    created_at: date || '', updated_at: article.dateModified || date || '',
  })
}
assert.ok(posts.length > 0, 'Static blog catalog must contain at least one article')
assert.equal(new Set(posts.map(p => p.slug)).size, posts.length, 'Duplicate static post slugs')
writeFileSync('src/data/static-blog-index.json', JSON.stringify(posts.filter(p=>!archiveOnly.has('/blog/'+p.slug)&&!centerMoves.has('/blog/'+p.slug))) + '\n')
console.log('Static blog article index: ' + posts.length + ' articles')
