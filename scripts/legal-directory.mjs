import { directoryPath, legalDirectory, oldListTarget } from '../src/lib/legal-directory.mjs'

// Run after host rewriting. A center must not inherit an absolute /blog URL
// from the source template. The old shared script used to append a second menu.
export function withLegalDirectory(html, source, site = 'hub') {
  const local = site !== 'hub'
  const directory = local ? directoryPath : legalDirectory(source)
  const absolute = new URL(directory, 'https://lawfirmrohandlee.com').href
  html = html.replace(/(\bsrc=["'])\/renewal\/app\.js(["'])/g, '$1/renewal/app.js?v=directory1$2')
  html = html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<a\s(?:[^"'>]|"[^"]*"|'[^']*')*>/gi, tag => {
    if (/^<script\b[^>]*application\/ld\+json/i.test(tag)) {
      return tag.replace(/("item"\s*:\s*")https:\/\/lawfirmrohandlee\.com\/blog\/?"/g, '$1' + absolute + '"')
    }
    if (!/^<a\s/i.test(tag)) return tag
    return tag.replace(/(\shref\s*=\s*)(["'])(.*?)\2/i, (match, attr, quote, href) => {
      const target = oldListTarget(href.replaceAll('&amp;', '&'), source)
      return target ? attr + quote + (local ? directoryPath : target) + quote : match
    })
  })
  // Older guide templates relied on JS for this link. Render it in the HTML
  // exactly once, ahead of the consultation button, even without JavaScript.
  return html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/i, header => {
    if (!/<nav\b/i.test(header) || /href=["'](?:https?:\/\/[^/]+)?\/legal-information\/?(?:["'?#])/.test(header)) return header
    const link = '<a href="' + directory + '">법률정보</a>'
    return header.replace(/<a\b[^>]*class=["']nav-cta["'][^>]*>|<\/nav>/i, next => link + next)
  })
}
