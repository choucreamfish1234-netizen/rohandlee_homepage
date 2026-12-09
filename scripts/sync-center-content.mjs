// 형사 센터 페이지에 검색 의도형 본문을 넣는다.
// - h1을 "○○ 변호사" 형태의 검색 키워드로 맞춘다
// - 처벌 기준 표(#penalties)를 주요 상황 다음에, 대응 포인트(#defense-points)를 준비 자료 앞에 넣는다
// 내용은 scripts/aeo/defense-center-content.json. data-seo-content 표시로 지우고 다시 만든다(재실행해도 결과 동일).
import { readFileSync, writeFileSync } from 'node:fs'

const content = JSON.parse(readFileSync('scripts/aeo/defense-center-content.json', 'utf8'))
const routes = JSON.parse(readFileSync('src/data/renewal-routes.json', 'utf8'))
const NOTE = '법정형은 조문 기준의 일반 안내입니다. 실제 처분은 전력, 피해 정도, 피해 회복 여부 등 사건의 구체적 사정에 따라 달라집니다.'

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
// 제목에는 줄바꿈(<br/>)만 허용
const title = (s) => s.split('<br/>').map(esc).join('<br/>')
const article = ([h, p]) => `<article><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`

function penalties(c) {
  const p = c.pen
  const head = `<thead><tr>${p.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>`
  const body = p.rows.map(([first, ...rest]) => `<tr><th scope="row">${esc(first)}</th>${rest.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')
  return (
    `<section class="rich-section" data-seo-content="" id="penalties"><div class="rich-heading"><span class="eyebrow">LAW &amp; PENALTIES</span>` +
    `<h2>${title(p.title)}</h2><p>${esc(p.lead)}</p></div><div class="rich-copy">` +
    `<div class="penalty-table-wrap"><table class="penalty-table"><caption>${esc(c.short)} 법정형 (2026년 현행법 기준)</caption>${head}<tbody>${body}</tbody></table></div>` +
    `<p class="penalty-note">${esc(NOTE)}</p>${(p.extra || []).map(article).join('')}</div></section>`
  )
}

function points(c) {
  const p = c.pts
  return (
    `<section class="rich-section" data-seo-content="" id="defense-points"><div class="rich-heading"><span class="eyebrow">WHAT MATTERS FIRST</span>` +
    `<h2>${title(p.title)}</h2></div><div class="rich-copy">${p.items.map(article).join('')}</div></section>`
  )
}

function insertBefore(html, anchors, block) {
  const at = anchors.map((a) => html.indexOf(a)).find((i) => i > 0)
  return at > 0 ? html.slice(0, at) + block + html.slice(at) : html
}

let count = 0
for (const { source, destination } of routes) {
  const c = content[source]
  if (!c) continue
  const file = `public${destination}`
  let html = readFileSync(file, 'utf8')
  const before = html
  html = html.replace(/<section class="rich-section" data-seo-content=""[\s\S]*?<\/section>/g, '')
  html = html.replace(/<h1>[\s\S]*?<\/h1>/, `<h1>${esc(c.h1)}</h1>`)
  if (c.pen) {
    html = insertBefore(html, ['<section class="rich-section issue-section"', '<section class="rich-section" data-guides=""', '<section class="contact"'], penalties(c))
  }
  if (c.pts) {
    html = insertBefore(html, ['<section class="rich-section material-section"', '<section class="rich-section faq-section"', '<section class="contact"'], points(c))
  }
  if (html !== before) {
    writeFileSync(file, html)
    count++
  }
}
console.log(`center content: ${count} pages updated`)
