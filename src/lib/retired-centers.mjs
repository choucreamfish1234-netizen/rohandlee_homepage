// Only old landing pages belong here. Never pattern-match cases, articles or news by topic.
const hub = 'https://lawfirmrohandlee.com'
const protect = 'https://rohandlee-protect.com'
const finance = 'https://rohandlee-finance.com'
const justice = 'https://rohandlee-justice.com'
const general = 'https://rohandlee-defense.com'

import {transferred,hiddenSlugs} from './defense-transfer.mjs'
export const centerMoves = new Map([
  ...transferred.map(([slug])=>['/blog/'+slug, general+'/legal-information/'+slug]),
  ['/centers', hub + '/'],
  ['/case-guides', hub + '/legal-information'],
  ['/centers/columns', hub + '/legal-information'],
  ['/centers/sexual-crime', protect + '/'],
  ['/centers/sexual-crime-blog', protect + '/legal-information'],
  ['/centers/digital-crime', protect + '/legal-information/digital-threat'],
  ['/centers/stalking', protect + '/centers/sexual-crime/stalking'],
  ['/centers/financial-fraud', finance + '/'],
  ['/centers/property-crime', finance + '/'],
  ['/centers/asset-recovery', finance + '/legal-information/recovery'],
  ['/asset-recovery', finance + '/legal-information/recovery'],
  ['/centers/lease-deposit', finance + '/legal-information/jeonse-fraud'],
  ['/centers/real-estate', finance + '/legal-information/jeonse-fraud'],
  ['/centers/general-crime', justice + '/'],
  ['/centers/physical-crime', justice + '/legal-information/assault'],
  ['/centers/school-violence', justice + '/legal-information/school-violence'],
  ['/centers/domestic-violence-divorce', justice + '/legal-information/domestic-divorce'],
  ['/centers/damages', justice + '/legal-information/damages'],
  ['/centers/it-security', justice + '/legal-information/privacy'],
  ['/centers/procedures', justice + '/legal-information/criminal-procedure'],
  ['/centers/divorce', general + '/civil/divorce'],
  ['/inheritance', general + '/civil/inheritance'],
  ['/real-estate', general + '/civil/real-estate'],
])

// No matching replacement. Keep source records for restoration, serve Gone on public routes.
// New practice pages must be opted in explicitly rather than inheriting a broad exclusion.
export const retiredForeignPaths = new Set(['en','zh','vi','centers'].flatMap(lang =>
  ['sexual-crime','stalking','fraud','violence','rental-fraud','wage-theft',
   'guide/report','guide/visa','guide/process'].map(slug => '/' + lang + '/foreign-victim/' + slug)
))

export const archiveOnly = new Set([
  ...retiredForeignPaths,
  ...hiddenSlugs.map(slug=>'/blog/'+slug),
  ...['dating-app','drug-facilitated','guide/evidence','guide/privacy','guide/process',
      'hate-crime','outing-blackmail','revenge-porn','sexual-violence'].map(slug => '/centers/lgbtq-crime/' + slug),
  '/centers/corporate', '/centers/foreign-victim', '/centers/lgbtq-crime',
  ...['en','vi','zh','fr','ja'].map(lang => '/' + lang + '/foreign-victim'),
  '/administrative', '/labor', '/civil/labor',
  '/business', '/business/compliance', '/business/contract', '/business/startup',
  '/crypto/fraud-defense', '/crypto/ico-compliance', '/crypto/seizure', '/crypto/tax',
  ...['corporate','defamation','drugs','dui','fraud','gambling','medical','sexual-offense','traffic','voice-phishing'].map(key => '/defense/' + key),
  '/voice-phishing',
  ...['account-access','account-freeze','cash-delivery','investigation','job-scam'].map(key => '/voice-phishing/' + key),
])

// Scope the link transformation to our own hosts. Keep query strings and preserve
// fragments only on pages where the target anchor is still present.
const origins = new Set([hub, protect, finance, justice, general])
// Only this canonical landing page is restored, and only on the defense domain.
export const restoredDefensePaths = new Set(['/defense/voice-phishing'])
/** @param {string | undefined} href @param {string} [siteOrigin] */
export function currentHref(href, siteOrigin = hub) {
  if (!href || !/^(?:\/(?!\/)|https?:\/\/)/i.test(href)) return href
  const internal = href.replace(/^https?:\/\/(?:www\.)?/i,'https://')
  const path = internal.replace(/^https:\/\/[^/?#]+/i,'')
  if (!origins.has(internal.slice(0,internal.length-path.length) || hub)) return href
  const key = path.split(/[?#]/,1)[0].replace(/\/$/,'')
  const linkOrigin = internal.slice(0,internal.length-path.length) || siteOrigin
  if (archiveOnly.has(key) && !(siteOrigin === general && linkOrigin === general && restoredDefensePaths.has(key))) return undefined
  const dest = centerMoves.get(key)
  if (!dest) return href
  const query = path.match(/\?[^#]*/)?.[0] || ''
  let anchor = path.split('#')[1] || ''
  if (key === '/centers/financial-fraud' && anchor === 'issues') anchor = 'bp-types'
  if (key !== '/centers' && !(key === '/centers/financial-fraud' && anchor === 'bp-types')) anchor = ''
  return dest + query + (anchor ? '#' + anchor : '')
}

export function replaceOldLinks(html, siteOrigin = hub) {
  return html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<a\s(?:[^"'>]|"[^"]*"|'[^']*')*>/gi, tag => {
    if (!/^<a\s/i.test(tag)) return tag
    return tag.replace(/(\shref\s*=\s*)(["'])(.*?)\2/i, (match, attr, quote, href) => {
      const dest = currentHref(href, siteOrigin)
      if (dest === href) return match
      return dest ? attr + quote + dest + quote : ' aria-disabled="true"'
    })
  })
}
