// Keep the short homepage highlights distinct from the searchable archive.
function successHighlights(section) {
  return section
    .replace('실제 수행 기록으로 확인해요.', '로앤이의 성공사례')
    .replace('대표 사례 3건을 먼저 만나보세요.', '대표 성공사례 3건을 먼저 만나보세요.')
    .replace(/(?:로앤이 )?전체 수행 사례 ↗/, '전체 성공사례 보기 ↗')
}

// Apply the same label to navigation, section headings and search metadata.
// Do not rewrite case narratives, outcomes, legal articles or quoted messages.
export function withSuccessCaseLabels(html) {
  const rename = text => text.replace(/(?:실제[ \t]*)?수행[ \t]*사례/g, '성공사례')
  return html
    .replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, head => rename(head)
      .replaceAll('"name":"성공사례","alternateName":"성공사례"', '"name":"성공사례"'))
    .replace(/(<(?:a|h[1-3]|span|button|summary)\b[^>]*>)([^<]+)/gi,
      (_, tag, label) => tag + rename(label).replace('센터 전체 사례 ↗', '센터 전체 성공사례 ↗'))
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
