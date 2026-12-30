// Older pages normally add Kakao at runtime. Supply the same markup up front
// so the two links also work without JavaScript.
const fallbackChat = '<a class="renewal-kakao" href="https://pf.kakao.com/_YxgWxcn/chat" target="_blank" rel="noopener noreferrer" aria-label="기타 문의 · 카카오톡 (새 창)"><span class="renewal-kakao-label">기타 문의</span><svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28"><path fill="currentColor" d="M14 4C8.477 4 4 7.477 4 11.667c0 2.7 1.737 5.067 4.36 6.433-.14.507-.9 3.267-.933 3.5 0 0-.02.167.087.233.107.067.233.033.233.033.307-.043 3.56-2.327 4.12-2.733.7.1 1.413.2 2.133.2 5.523 0 10-3.477 10-7.667S19.523 4 14 4z"/></svg></a>'
const booking = 'https://www.latpeed.com/products/vy4Pu'
const quick = '<a class="rl-quick-booking" href="' + booking + '" target="_blank" rel="noopener noreferrer" aria-label="빠른상담신청 · 레피드 전화 및 방문상담 예약 (새 창)">빠른상담신청<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4M5 4h11v11"/></svg></a>'

export function withConsultationShortcuts(html) {
  if (html.includes('class="rl-shortcuts"')) return html
  const anchor = /<a\b[^>]*\bclass=["']renewal-kakao["'][^>]*>[\s\S]*?<\/a>/i
  const group = chat => '<div class="rl-shortcuts" role="group" aria-label="상담 및 문의">' + quick + chat + '</div>'
  const page = anchor.test(html)
    ? html.replace(anchor, group)
    : html.replace(/<\/body>/i, () => group(fallbackChat) + '</body>')
  return page.replace('</head>', '<link rel="stylesheet" href="/renewal/consultation-shortcuts.css?v=1"></head>')
}
