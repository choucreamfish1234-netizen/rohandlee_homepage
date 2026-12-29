import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { legalDirectory, oldListTarget } from '../src/lib/legal-directory.mjs'
import { withLegalDirectory } from './legal-directory.mjs'

const local = '/legal-information'
const index = area => 'https://rohandlee-' + area + '.com' + local
assert.equal(oldListTarget('/blog?page=3'), local)
assert.equal(oldListTarget('/blog?category=' + encodeURIComponent('형사사건 · 구속')), index('defense'))
assert.equal(oldListTarget('/blog', '/centers/sexual-crime/guide/trial'), index('protect'))
assert.equal(oldListTarget('https://lawfirmrohandlee.com/blog', '/blog/fraud-damage-recovery'), index('finance'))
assert.equal(legalDirectory('/centers/school-violence'), index('justice'))
for (const path of ['/blog/detention-family-guides','/blog/b2b-receivables-collection','/blog/collection-covers/x.png','https://blog.naver.com/blog','/admin/blog','/blogger']) {
  assert.equal(oldListTarget(path), null)
}
const sample = '<header><nav><a href="/legal-information">법률정보</a></nav></header><a href="https://lawfirmrohandlee.com/blog">목록</a><a href="/blog/kept">글</a>'
const clean = withLegalDirectory(sample, '/collection', 'general')
assert.equal(clean, sample.replace('https://lawfirmrohandlee.com/blog', local))
assert.equal(clean, withLegalDirectory(clean, '/collection', 'general'))
assert(!readFileSync('public/renewal/app.js','utf8').includes("a.href='/blog'"))

const sites = JSON.parse(readFileSync('src/data/multisite-release-routes.json','utf8'))
for (const [site, routes] of Object.entries(sites)) {
  const read = path => readFileSync('public' + routes[path], 'utf8')
  const targets = new Set([...read(local).matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(match => match[1]))
  for (const path of Object.keys(routes)) {
    const html = read(path)
    const header = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i)?.[0] || ''
    assert.equal((header.match(/href="\/legal-information"/g) || []).length, 1, site+path)
    assert(!/<a\b[^>]*\shref="(?:https?:\/\/lawfirmrohandlee\.com)?\/blog\/?["?#]/.test(html), site+path)
    if (/^\/legal-information\//.test(path) || (site==='general' && /^\/(civil|defense|collection|crypto|family)\//.test(path))) {
      assert(targets.has(path), 'Missing guide: '+site+path)
    }
  }
}
console.log('Verified center directories, navigation and article coverage for all five sites')
