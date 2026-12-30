// Only the homepage highlights get the success-story label. The full archive
// keeps its original case names, summaries, outcomes, URLs and disclaimers.
function successHighlights(section) {
  return section
    .replace('실제 수행 기록으로 확인해요.', '로앤이의 성공사례')
    .replace('대표 사례 3건을 먼저 만나보세요.', '대표 성공사례 3건을 먼저 만나보세요.')
    .replace(/(?:로앤이 )?전체 수행 사례 ↗/, '전체 성공사례 보기 ↗')
}

// These homepage blocks are flat siblings. Keep their contents intact when moving them.
function block(html, id) {
  const match = html.match(new RegExp('<section\\b[^>]*\\bid=["\u0027]' + id + '["\u0027][^>]*>[\\s\\S]*?</section>', 'i'))
  if (!match || match[0].includes('<section', 1)) throw new Error('Unexpected homepage block: ' + id)
  return match[0]
}

export function withHomepageLayout(html, site) {
  if (site !== 'general') {
    const highlights = block(html, 'bp-proof')
    html = html.replace(highlights, () => successHighlights(highlights))
  }
  if (site === 'hub') return html
  // The general site uses bp-guides for legal information. The three victim
  // centers have a separate procedure guide which stays in its original place.
  const legal = block(html, site === 'general' ? 'bp-guides' : 'bp-legal')
  const cases = block(html, 'cases')
  return html.replace(legal, '').replace(cases, () => cases + legal)
}
