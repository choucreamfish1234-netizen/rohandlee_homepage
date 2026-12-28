import { readFileSync } from 'node:fs'
const renewalRoutes = JSON.parse(readFileSync(new URL('./src/data/renewal-routes.json', import.meta.url), 'utf8'))
const legacyCases = JSON.parse(readFileSync(new URL('./src/data/legacy-case-routes.json', import.meta.url), 'utf8'))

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
      ...renewalRoutes.map(({ source, destination }) => ({ source: destination, destination: source, permanent: true })),
      // Keep the originally published case URLs; restore the full database-backed pages.
      ...legacyCases.staticRoutes.map(route => ({ ...route, permanent: true })),
      ...Object.entries(legacyCases.aliases).map(([alias, slug]) => ({ source: '/cases/' + alias, destination: '/cases/' + encodeURIComponent(slug), permanent: true })),
      {
        source: '/centers/property-crime',
        destination: '/centers/financial-fraud',
        permanent: true,
      },
      {
        source: '/centers/lease-deposit',
        destination: '/centers/real-estate',
        permanent: true,
      },
      {
        source: '/centers/asset-recovery',
        destination: '/collection/process',
        permanent: true,
      },
      {
        source: '/centers/bankruptcy',
        destination: '/collection/process',
        permanent: true,
      },
      // Bankruptcy article aliases are resolved only when a public destination exists (blog/[slug]).
      {
        source: '/lawyers/noh-chaeeun',
        destination: '/lawyers/roh-chaeeun',
        permanent: true,
      },
      {
        source: '/centers/it-security',
        destination: '/centers/corporate',
        permanent: true,
      },
      // 중복 블로그 글 통합 리다이렉트
      {
        source: '/blog/:slug(.*중고거래.*사기.*환불.*|.*secondhand.*fraud.*refund.*)',
        destination: '/blog/secondhand-trade-fraud-prosecution',
        permanent: true,
      },
      {
        source: '/blog/:slug(.*국선변호사.*활용.*|.*public-defender-usage.*)',
        destination: '/blog/sexual-violence-victim-public-defender',
        permanent: true,
      },
      {
        source: '/blog/:slug(.*개인회생.*신청.*자격.*가능.*|.*personal-rehabilitation-eligibility.*)',
        destination: '/blog/personal-rehabilitation-procedure',
        permanent: true,
      },
      {
        source: '/blog/:slug(.*보이스피싱.*환급.*늦지.*|.*voice-phishing.*refund.*not-late.*)',
        destination: '/blog/voice-phishing-cash-collector-punishment',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
