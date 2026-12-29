import { archiveOnly, centerMoves } from '../src/lib/retired-centers.mjs'
// 프로덕션 배포 때 최근 7일 안에 공개된 기획 글을 IndexNow로 알린다(실패해도 빌드는 계속).
import { readFileSync } from 'node:fs'

// Only the production project serving all five custom domains may notify IndexNow.
if (process.env.VERCEL_ENV !== 'production' || (process.env.VERCEL_PROJECT_ID && process.env.VERCEL_PROJECT_ID !== 'prj_szQDWtta0CySE7jKEttk10PHI6H4')) {
  console.log('IndexNow: skipped (not primary production)')
  process.exit(0)
}
const HOST = 'lawfirmrohandlee.com'
const key = readFileSync('src/lib/indexnow.ts', 'utf8').match(/INDEXNOW_KEY = '([0-9a-f]+)'/)?.[1]
const now = Date.now()
const week = now - 7 * 24 * 60 * 60 * 1000
const recent = (date) => Boolean(date && Date.parse(date) <= now && Date.parse(date) >= week)
const urls = ['collection', 'defense', 'detention']
  .flatMap((s) => JSON.parse(readFileSync(`src/data/${s}/guides.json`, 'utf8')))
  .filter((g) => recent(g.updatedAt || g.publishedAt))
  .map((g) => `https://${HOST}/blog/${g.slug}`)
// Database-published legal columns are verified before adding to this manifest.
// Submit their canonical URLs along with the existing curated guides.
const powerlinkPublication = JSON.parse(readFileSync('scripts/publications/powerlink-seo-20261228.json', 'utf8'))
const newPowerlinkUrls = powerlinkPublication.posts.filter(p => recent(p.publishedAt)).map(p => `https://${HOST}/blog/${p.slug}`)
urls.push(...newPowerlinkUrls)
console.log('IndexNow: verified powerlink publication URLs ' + newPowerlinkUrls.length)
const changedRegions = JSON.parse(readFileSync('src/data/detention/regions.json','utf8')).filter(r=>recent(r.updatedAt))
for (const r of changedRegions) urls.push(`https://${HOST}/defense/warrant/${r.slug}`)
if (changedRegions.length) urls.push(`https://${HOST}/blog/detention-family-guides`)
const changedCenters = JSON.parse(readFileSync('src/data/center-card-images.json','utf8')).filter(c=>recent(c.updatedAt))
const publicRoutes=JSON.parse(readFileSync('src/data/multisite-release-routes.json','utf8'))
for (const c of changedCenters) {
 if (archiveOnly.has(c.path)||centerMoves.has(c.path)) continue
 if (process.env.ROHANDLEE_MULTISITE_RELEASE==='1'&&(/^\/centers\/(sexual-crime|financial-fraud|general-crime|asset-recovery)(?:\/|$)/.test(c.path)||publicRoutes.general[c.path]))continue
 urls.push(`https://${HOST}${c.path}`)
}
if (!key || !urls.length) {
  console.log('IndexNow: nothing to submit')
  process.exit(0)
}
urls.push(`https://${HOST}/legal-information`)
const body = JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: [...new Set(urls)] })
let finished = false
for (const endpoint of ['https://searchadvisor.naver.com/indexnow', 'https://api.indexnow.org/indexnow']) {
  if (finished) break
  try {
    const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    signal: AbortSignal.timeout(10000),
    body,
    })
    // Do not rotate endpoints in response to throttling or client errors.
    finished = res.ok || (res.status >= 400 && res.status < 500)
    console.log(`IndexNow: ${endpoint} ${res.ok ? 'accepted' : 'rejected'} ${urls.length} urls, status ${res.status}`)
  } catch (err) {
    console.log('IndexNow: failed', endpoint, err instanceof Error ? err.message : err)
  }
}
