import assert from 'node:assert/strict'
import { naverRel, markDefenseLinks } from '../src/lib/naver-sublinks.mjs'

for (const href of [
  '/defense', '/defense/warrant?from=top', '/defense/warrant/incheon',
  'https://rohandlee-defense.com/defense', 'https://rohandlee-defense.com/',
  '/blog/detention-family-guides#faq', '/cases?center=%2Fdefense',
  '/blog?category=' + encodeURIComponent('형사사건')
]) assert.equal(naverRel(href), 'nosublink', href)
for (const href of [
  '/', '/centers/cases', '/cases', '/cases?center=%2Fcenters', '/legal-information/self-defense',
  'https://rohandlee-justice.com/', 'https://rohandlee-protect.com/', 'https://rohandlee-finance.com/',
  'https://rohandlee-defense.com/collection', '/consultation', 'https://example.org/defense'
]) assert.equal(naverRel(href), undefined, href)
const anchor = '<a href="/defense" rel="noopener noreferrer">형사사건</a>'
const sample = '<script>' + anchor + '</script><a href="/centers/cases">실제 수행 사례</a>'
const expected = sample + anchor.replace('noreferrer', 'noreferrer nosublink')
assert.equal(markDefenseLinks(sample + anchor), expected)
assert.equal(markDefenseLinks(expected), expected)
assert.equal(markDefenseLinks('<a href="/defense">'), '<a href="/defense" rel="nosublink">')
