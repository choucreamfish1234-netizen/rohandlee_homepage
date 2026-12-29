import { centerMoves, archiveOnly } from './src/lib/retired-centers.mjs'
import { readFileSync } from 'node:fs'
const renewalRoutes = JSON.parse(readFileSync(new URL('./src/data/renewal-routes.json', import.meta.url), 'utf8'))
const legacyCases = JSON.parse(readFileSync(new URL('./src/data/legacy-case-routes.json', import.meta.url), 'utf8'))

const released = process.env.VERCEL_ENV === 'production' && process.env.ROHANDLEE_MULTISITE_RELEASE === '1'
const general = 'https://rohandlee-defense.com'
const protect = 'https://rohandlee-protect.com'
const routes = JSON.parse(readFileSync(new URL('./src/data/multisite-release-routes.json', import.meta.url), 'utf8'))
const aliases = { '/home': '/', ...Object.fromEntries(centerMoves) }
function canonical(path) {
 if (path === '/blog') return '/legal-information'
 if (!released) return path
 if (aliases[path]) return aliases[path]
 if (path.startsWith('/centers/sexual-crime/') && !path.includes('/guide/') && routes.protect[path]) return protect + path
 if (/^\/(?:defense|civil|family|collection|crypto)(?:\/|$)/.test(path) && routes.general[path]) return general + path
 return path
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  async rewrites() {
    return { beforeFiles: process.env.ROHANDLEE_RENEWAL_DISABLED === '1' ? [] : renewalRoutes.filter(route => route.source !== '/blog' && route.source !== '/consultation'), afterFiles: [], fallback: [] }
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          ...(process.env.VERCEL_ENV === 'preview' ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      ...renewalRoutes.filter(({source})=>source!=='/home' && !(released && archiveOnly.has(source) && source.startsWith('/blog/'))).map(({source,destination})=>({source:destination,destination:canonical(source),statusCode:301})),
      // Keep the originally published case URLs; restore the full database-backed pages.
      ...legacyCases.staticRoutes.map(route => ({ ...route, statusCode: 301 })),
      ...Object.entries(legacyCases.aliases).map(([alias, slug]) => ({ source: '/cases/' + alias, destination: '/cases/' + encodeURIComponent(slug), statusCode: 301 })),
      ...(released ? [
        ...Array.from(centerMoves, ([source,destination]) => ({source,destination,statusCode:301})),
        {source:'/renewal/sitemap.xml',destination:'https://lawfirmrohandlee.com/sitemap.xml',statusCode:301},
        {source:'/renewal/robots.txt',destination:'https://lawfirmrohandlee.com/robots.txt',statusCode:301},
      ] : [
        {source:'/centers/property-crime',destination:'/centers/financial-fraud',statusCode:301},
        {source:'/centers/lease-deposit',destination:'/centers/real-estate',statusCode:301},
        {source:'/centers/asset-recovery',destination:'/collection/process',statusCode:301},
        {source:'/centers/it-security',destination:'/centers/corporate',statusCode:301},
      ]),
      {
        source: '/centers/bankruptcy',
        destination: '/blog/'+encodeURIComponent('개인파산-면책까지의-과정-쉽게-정리'),
        statusCode: 301,
      },
      // Bankruptcy article aliases are resolved only when a public destination exists (blog/[slug]).
      {
        source: '/lawyers/noh-chaeeun',
        destination: '/lawyers/roh-chaeeun',
        statusCode: 301,
      },
      // Redirect only obsolete English aliases. Keep existing Korean articles on their own URLs.
      {
        source: '/blog/:slug(.*secondhand.*fraud.*refund.*|secondhand-trade-fraud-prosecution)',
        destination: '/blog/'+encodeURIComponent('중고거래-사기-당했을-때-환불받는-방법'),
        statusCode: 301,
      },
      {
        source: '/blog/:slug(.*public-defender-usage.*|sexual-violence-victim-public-defender)',
        destination: '/blog/'+encodeURIComponent('성범죄-피해자-국선변호사-제도-완벽-가이드'),
        statusCode: 301,
      },
      {
        source: '/blog/:slug(.*personal-rehabilitation-eligibility.*|personal-rehabilitation-procedure)',
        destination: '/blog/'+encodeURIComponent('개인회생-신청-자격과-절차-총정리'),
        statusCode: 301,
      },
      {
        source: '/blog/:slug(.*보이스피싱.*환급.*늦지.*|.*voice-phishing.*refund.*not-late.*)',
        destination: released ? 'https://rohandlee-finance.com/legal-information/voice-phishing' : '/blog/voice-phishing-cash-collector-punishment',
        statusCode: 301,
      },
    ]
  },
};

export default nextConfig;
