import { transferred } from './defense-transfer.mjs'
const defenseBlogPaths = new Set(transferred.map(([slug])=>'/blog/'+slug))
// Naver Search Advisor: https://searchadvisor.naver.com/guide/faq-sublink
// Scope the exclusion to links from the victim sites. These links remain
// followable, and the Defense site's own navigation is intentionally unchanged.
const defensePath = /^\/defense(?:\/|$)/
const hub = 'https://lawfirmrohandlee.com'
const defense = 'rohandlee-defense.com'

function isDefenseLink(href) {
  if (!href || !/^(?:\/|https?:\/\/)/i.test(href)) return false
  let url
  try { url = new URL(href, hub) } catch { return false }
  const host = url.hostname.replace(/^www\./, '')
  const path = url.pathname.replace(/\/+$/, '') || '/'
  if (host === defense) return path === '/' || defensePath.test(path)
  if (host !== 'lawfirmrohandlee.com') return false
  if (defensePath.test(path) || path === '/blog/detention-family-guides') return true
  if (path === '/cases') return defensePath.test(url.searchParams.get('center') || '')
  if (path === '/blog') return url.searchParams.get('category') === '형사사건'
  return false
}

/** @param {string | undefined} href @param {string | undefined} [rel] */
export function naverRel(href, rel) {
  if (!isDefenseLink(href) || /(?:^|\s)nosublink(?:\s|$)/i.test(rel || '')) return rel
  return rel ? rel + ' nosublink' : 'nosublink'
}

// These build templates use quoted attributes. Keep other markup, link labels,
// JSON-LD, scripts, existing rel tokens and hrefs intact on repeated builds.
export function markDefenseLinks(html) {
  return html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<a\s(?:[^"'>]|"[^"]*"|'[^']*')*>/gi, tag => {
    if (!/^<a\s/i.test(tag)) return tag
    const href = tag.match(/\shref\s*=\s*(["'])(.*?)\1/i)?.[2]?.replaceAll('&amp;', '&')
    const attr = /(\srel\s*=\s*)(["'])(.*?)\2/i
    const current = tag.match(attr)?.[3]
    const next = naverRel(href, current)
    if (next === current) return tag
    return current === undefined
      ? tag.slice(0, -1) + ' rel="nosublink">'
      : tag.replace(attr, (_, prefix, q) => prefix + q + next + q)
  })
}

/** Remove direct Defense destinations on the three victim-center sites only.
 * The hub may still link to Defense; victim law articles never redirect there. */
export function isVictimDefenseDestination(href) {
  if (!href) return false
  let url
  try { url = new URL(href.replaceAll('&amp;', '&'), hub) } catch { return false }
  const host = url.hostname.replace(/^www\./, '')
  if (host === defense) return true
  if (host === 'lawfirmrohandlee.com' && url.searchParams.get('_review') === 'general') return true
  if (host !== 'lawfirmrohandlee.com') return false
  const path = url.pathname.replace(/\/+$/, '') || '/'
  return /^\/(?:defense|civil|family|collection|crypto)(?:\/|$)/.test(path) || defenseBlogPaths.has(path) || isDefenseLink(href)
}
export function removeVictimDefenseLinks(html) {
  return html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<a\b[^>]*>[\s\S]*?<\/a>/gi, anchor => {
    if (!/^<a\b/i.test(anchor)) return anchor
    const href = anchor.match(/\shref\s*=\s*(["'])(.*?)\1/i)?.[2]
    return isVictimDefenseDestination(href) ? '' : anchor
  })
}
