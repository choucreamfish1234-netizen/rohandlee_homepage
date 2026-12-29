// Scope mobile assets to the general practice site and its original detail pages.
export function withGeneralMobile(html) {
  if (html.includes('/renewal/general-mobile.css')) return html
  return html.replace('</head>', '<link rel="stylesheet" href="/renewal/general-mobile.css?v=1"/><script defer src="/renewal/general-mobile.js?v=1"></script></head>')
}
