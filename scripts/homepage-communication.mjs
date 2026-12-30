import {withKakaoExcerpts} from './kakao-excerpts.mjs'

// Use the same speech bubble as the floating Kakao contact link.
// This decorative mark does not create another chat link.
const bubble = '<svg aria-hidden="true" width="78%" height="78%" viewBox="0 0 28 28"><path fill="currentColor" d="M14 4C8.477 4 4 7.477 4 11.667c0 2.7 1.737 5.067 4.36 6.433-.14.507-.9 3.267-.933 3.5 0 0-.02.167.087.233.107.067.233.033.233.033.307-.043 3.56-2.327 4.12-2.733.7.1 1.413.2 2.133.2 5.523 0 10-3.477 10-7.667S19.523 4 14 4z"/></svg>'
const badge = '<span class="bp-contact-icon bp-kakao-badge" aria-hidden="true">' + bubble + '</span>'

// Remove only the Lawtalk carousel and its adjacent source note. The chat
// carousel uses the same classes, and Lawtalk News is a separate press outlet.
function withoutLawtalkReviews(html) {
  const id = html.indexOf('id="bp-lawtalk-rail"')
  if (id < 0) return html
  const start = html.lastIndexOf('<div class="bp-review-carousel"', id)
  const end = html.indexOf('</section>', id)
  const block = html.slice(start, end)
  const note = block.match(/<p class="bp-communication-note">[^<]*<\/p>/)
  if (start < 0 || end < 0 || !note || block.includes('id="bp-chat-rail"')) {
    throw new Error('Unexpected Lawtalk review markup')
  }
  return html.slice(0, start) + html.slice(start + note.index + note[0].length)
}

export function withHomepageCommunication(html) {
  html = withoutLawtalkReviews(html)
  if (!html.includes('bp-kakao-badge')) {
    html = html.replace(/<span class="bp-contact-icon"[^>]*>24h<\/span>(?=\s*<h3>카카오톡 단체방)/,
      original => '<div class="bp-contact-badges">' + badge + original + '</div>')
  }
  if (!html.includes('/renewal/homepage-communication.css')) {
    html = html.replace('</head>', '<link rel="stylesheet" href="/renewal/homepage-communication.css?v=1"></head>')
  }
  return withKakaoExcerpts(html)
}
