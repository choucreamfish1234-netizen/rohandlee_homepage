// 형사·보이스피싱 센터 페이지에 해당 분야 형사대응 칼럼 링크 섹션을 넣는다.
// 칼럼 → 센터 링크만 있던 구조를 센터 → 칼럼으로도 연결해 주제 클러스터를 만든다.
// 공개 시각(publishedAt)이 지난 글만 넣고, data-guides 표시로 이전 결과를 지운 뒤 다시 만든다(재실행해도 결과 동일).
import { readFileSync, writeFileSync } from 'node:fs'

const guides = JSON.parse(readFileSync('src/data/defense/guides.json', 'utf8'))
const routes = JSON.parse(readFileSync('src/data/renewal-routes.json', 'utf8'))
const content = JSON.parse(readFileSync('scripts/aeo/defense-center-content.json', 'utf8'))
const now = Date.now()
const live = guides.filter((g) => !g.publishedAt || Date.parse(g.publishedAt) <= now)

// 모든 센터에 보충으로 붙일 기본 절차 칼럼(앞에서부터 사용)
const GENERAL = [
  '경찰 출석요구서 받았을 때',
  '경찰조사 변호사 선임',
  '진술거부권 행사 방법',
  '피의자신문조서 수정',
  '경찰조사 변호인 참여',
  '고소당했을 때 고소 내용',
  '경찰조사 회사에 알려지나',
  '경찰 의견서 작성법',
]
const MIN = 6
const MAX = 10

const vp = (g) => g.link === '/voice-phishing' || g.link.startsWith('/voice-phishing/')
const TARGETS = {
  '/defense': { name: '형사사건', pick: (g) => g.link === '/defense', max: 12 },
  '/defense/voice-phishing': { name: '보이스피싱 연루', pick: vp },
  '/voice-phishing': { name: '보이스피싱 연루', pick: vp },
}
for (const g of live) {
  if (g.link !== '/defense' && !TARGETS[g.link]) TARGETS[g.link] = { pick: (x) => x.link === g.link }
}

const escapeHtml = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

function selectGuides(route, target) {
  let list = live.filter(target.pick)
  // 보이스피싱 하위 페이지는 같은 하위 분야 글을 앞에 둔다
  if (route.startsWith('/voice-phishing/')) {
    list = [...list, ...live.filter((g) => vp(g) && g.link !== route)]
  }
  const max = target.max || MAX
  if (list.length < MIN) {
    for (const key of GENERAL) {
      const g = live.find((x) => x.title.startsWith(key))
      if (g && !list.includes(g)) list.push(g)
      if (list.length >= MIN) break
    }
  }
  return [...new Set(list)].slice(0, max)
}

function section(name, items) {
  const cards = items
    .map((g) => `<article><h3><a href="/blog/${encodeURIComponent(g.slug)}">${escapeHtml(g.title)}</a></h3><p>${escapeHtml(g.excerpt)}</p></article>`)
    .join('')
  return (
    `<section class="rich-section" data-guides="" id="guides"><div class="rich-heading"><span class="eyebrow">GUIDES FOR YOUR NEXT STEP</span>` +
    `<h2>${escapeHtml(name)},<br/>조사 전에 읽어보세요.</h2><p>수사를 받는 분이 자주 묻는 질문을 절차별로 정리했습니다.</p></div>` +
    `<div class="rich-copy">${cards}<p><a class="text-link" href="/blog?category=${encodeURIComponent('형사대응')}">형사대응 칼럼 전체 보기 ↗</a></p></div></section>`
  )
}

let count = 0
for (const { source, destination } of routes) {
  // 전용 칼럼이 없는 형사 센터(예: 의료사건)는 기본 절차 칼럼으로 채운다
  const target = TARGETS[source] || (source.startsWith('/defense/') ? { pick: () => false } : null)
  if (!target) continue
  const file = `public${destination}`
  let html = readFileSync(file, 'utf8')
  const before = html
  html = html.replace(/<section class="rich-section" data-guides=""[\s\S]*?<\/section>/g, '')
  html = html.replace(/<a data-guides="" href="#guides">[^<]*<\/a>/g, '')
  const items = selectGuides(source, target)
  if (items.length) {
    // h1은 "○○ 변호사"이므로 짧은 분야명을 쓴다(없으면 브레드크럼 마지막 항목)
    const crumb = (html.match(/<div class="breadcrumb">([\s\S]*?)<\/div>/)?.[1] ?? '').split('/').pop().replace(/<[^>]+>/g, '').trim()
    const name = target.name || content[source]?.short || crumb
    const anchors = ['<section class="case-section"', '<aside class="content-sources"', '<section class="related-centers"', '<section class="contact"']
    const at = anchors.map((a) => html.indexOf(a)).find((i) => i > 0)
    if (at > 0) {
      // 목차(section-nav)는 모바일에서 세로로 고정 노출되므로 항목을 늘리지 않는다
      html = html.slice(0, at) + section(name, items) + html.slice(at)
    }
  }
  if (html !== before) {
    writeFileSync(file, html)
    count++
  }
}
console.log(`center guides: ${count} pages updated`)
