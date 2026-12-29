import { archiveOnly } from '@/lib/retired-centers.mjs'
import multisiteIndexable from '@/data/multisite-indexable.json'
import multisiteRoutes from '@/data/multisite-release-routes.json'
import { migratedDestination } from '@/lib/multisite-migrations'
import centerCardImages from '@/data/center-card-images.json'
import { caseGuides, CASE_GUIDE_DATE, guideHref } from '@/lib/case-guides'
import { detentionGuides } from '@/lib/detention-guides'
import { detentionRegions, detentionRegionHref, DETENTION_UPDATED } from '@/lib/detention-regions'
import { publishedGuides } from '@/lib/editorial-guides'
import renewalRoutes from '@/data/renewal-routes.json'
import { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'
import { practiceAreas } from '@/data/practice'
import { caseModifiedDate } from '@/lib/case-aeo'
import { caseAliases } from '@/lib/original-cases'
import { BANKRUPTCY_SLUG, LEGACY_BANKRUPTCY_SLUG } from '@/lib/blog-url-aliases'

const PRACTICE_LASTMOD = '2026-10-14'

// 예약 공개 글이 반영되도록 1시간마다 다시 만든다.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://lawfirmrohandlee.com'

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: PRACTICE_LASTMOD, changeFrequency: 'weekly', priority: 1 },

    // 종합 법률사무소 신규 섹션
    ...practiceAreas.flatMap((area) => [
      { url: `${baseUrl}${area.base}`, lastModified: PRACTICE_LASTMOD, changeFrequency: 'monthly' as const, priority: 0.9 },
      ...area.pages.map((p) => ({
        url: `${baseUrl}${area.base}/${p.slug}`,
        lastModified: PRACTICE_LASTMOD,
        changeFrequency: 'monthly' as const,
        priority: ['process', 'tax', 'defi'].includes(p.slug) ? 0.7 : 0.8,
      })),
    ]),
    { url: `${baseUrl}/centers`, lastModified: PRACTICE_LASTMOD, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/consultation`, lastModified: '2025-08-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/privacy`, lastModified: '2025-06-01', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: '2025-06-01', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/apps/sincerity`, lastModified: '2025-07-01', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/directions`, lastModified: '2025-06-01', changeFrequency: 'yearly', priority: 0.5 },

    { url: `${baseUrl}/centers/sexual-crime`, lastModified: '2025-08-20', changeFrequency: 'monthly', priority: 0.9 },
    ...['rape','molestation','intoxication','minors','family','hidden-camera','distribution','deepfake','online','workplace','stalking','std'].map(slug => ({
      url: `${baseUrl}/centers/sexual-crime/${slug}`,
      lastModified: '2025-08-20',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...['investigation','trial','appeal','settlement','damages','cost-recovery','false-accusation','evidence','statute-of-limitations'].map(slug => ({
      url: `${baseUrl}/centers/sexual-crime/guide/${slug}`,
      lastModified: '2025-08-20',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

    { url: `${baseUrl}/centers/financial-fraud`, lastModified: '2025-08-20', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/centers/damages`, lastModified: '2025-08-20', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/centers/divorce`, lastModified: '2025-08-20', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/centers/physical-crime`, lastModified: '2025-08-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/centers/real-estate`, lastModified: '2025-08-20', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/centers/school-violence`, lastModified: '2025-08-20', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/centers/corporate`, lastModified: '2025-08-20', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/centers/lgbtq-crime`, lastModified: '2026-10-08', changeFrequency: 'monthly', priority: 0.8 },
    ...['sexual-violence', 'dating-app', 'drug-facilitated', 'revenge-porn', 'hate-crime', 'outing-blackmail', 'guide/evidence', 'guide/privacy', 'guide/process'].map(slug => ({
      url: `${baseUrl}/centers/lgbtq-crime/${slug}`,
      lastModified: '2026-10-08',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/centers/foreign-victim`, lastModified: '2026-09-28', changeFrequency: 'monthly', priority: 0.9 },
    ...['sexual-crime', 'stalking', 'fraud', 'violence', 'rental-fraud', 'wage-theft'].map(slug => ({
      url: `${baseUrl}/centers/foreign-victim/${slug}`,
      lastModified: '2026-09-28',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...['report', 'visa', 'process'].map(slug => ({
      url: `${baseUrl}/centers/foreign-victim/guide/${slug}`,
      lastModified: '2026-09-28',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...['en', 'zh', 'vi'].flatMap(locale => [
      { url: `${baseUrl}/${locale}/foreign-victim`, lastModified: '2026-09-28', changeFrequency: 'monthly' as const, priority: 0.8 },
      ...['sexual-crime', 'stalking', 'fraud', 'violence', 'rental-fraud', 'wage-theft'].map(slug => ({
        url: `${baseUrl}/${locale}/foreign-victim/${slug}`,
        lastModified: '2026-09-28',
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
      ...['report', 'visa', 'process'].map(slug => ({
        url: `${baseUrl}/${locale}/foreign-victim/guide/${slug}`,
        lastModified: '2026-09-28',
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
    ]),

    { url: `${baseUrl}/lawyers/lee-yurim`, lastModified: '2026-12-20', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/lawyers/roh-chaeeun`, lastModified: '2026-12-20', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/lawyers`, lastModified: '2026-12-20', changeFrequency: 'monthly', priority: 0.8 },

    { url: `${baseUrl}/cases`, lastModified: PRACTICE_LASTMOD, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date().toISOString(), changeFrequency: 'daily', priority: 0.8 },
  ]

  const dynamicPages: MetadataRoute.Sitemap = [
    { url: baseUrl + '/case-guides', lastModified: CASE_GUIDE_DATE, changeFrequency: 'monthly', priority: 0.8 },
    ...caseGuides.map(g => ({ url: baseUrl + guideHref(g), lastModified: CASE_GUIDE_DATE, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${baseUrl}/blog/detention-family-guides`, lastModified: DETENTION_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    ...detentionRegions.map(r => ({ url: baseUrl + detentionRegionHref(r.slug), lastModified: DETENTION_UPDATED, changeFrequency: 'monthly' as const, priority: 0.85 })),
    ...detentionGuides.map(g => ({ url: `${baseUrl}/blog/${g.slug}`, lastModified: g.updatedAt, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...publishedGuides().map(g => ({ url: `${baseUrl}/blog/${g.slug}`, lastModified: g.publishedAt, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey)

      const { data: posts } = await supabase
        .from('blog_posts')
        .select('slug, updated_at, created_at')
        .eq('status', 'published')
        .lte('published_at', new Date().toISOString())

      if (posts) {
        const hasNewBankruptcy = posts.some(post => post.slug === BANKRUPTCY_SLUG)
        dynamicPages.push(...posts.filter(post => !(hasNewBankruptcy && post.slug === LEGACY_BANKRUPTCY_SLUG)).filter(post => post.slug !== "보이스피싱-수거책으로-몰린-의뢰인-7건-전부-불송치-합의가-아니라-혐의없음을-택한-이유").map((post) => ({
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: new Date(post.updated_at || post.created_at),
          changeFrequency: 'weekly' as const,
          priority: 0.7,
        })))
      }

      const { data: cases } = await supabase
        .from('success_cases')
        .select('slug, updated_at, created_at')
        .eq('published', true)

      if (cases) {
        dynamicPages.push(...cases.filter(c => !caseAliases[c.slug]).map((c) => ({
          url: `${baseUrl}/cases/${encodeURIComponent(c.slug)}`,
          lastModified: caseModifiedDate(c),
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        })))
      }
    }
  } catch (err) {
    console.error('Sitemap dynamic fetch error:', err)
  }

  const foreignVictimLanguages = {
    ko: `${baseUrl}/centers/foreign-victim`,
    'zh-CN': `${baseUrl}/zh/foreign-victim`,
    en: `${baseUrl}/en/foreign-victim`,
    vi: `${baseUrl}/vi/foreign-victim`,
    fr: `${baseUrl}/fr/foreign-victim`,
    ja: `${baseUrl}/ja/foreign-victim`,
    'x-default': `${baseUrl}/centers/foreign-victim`,
  }
  const updatedCaseCenters = new Set(["/centers","/administrative","/business","/centers/asset-recovery","/centers/corporate","/centers/damages","/centers/divorce","/centers/financial-fraud","/centers/foreign-victim","/centers/lgbtq-crime","/centers/physical-crime","/centers/real-estate","/centers/school-violence","/centers/sexual-crime","/civil/construction","/civil/contract","/civil/damages","/civil/divorce","/civil","/civil/inheritance","/civil/labor","/civil/loan-deposit","/civil/parenting","/civil/real-estate","/collection/alimony","/collection/construction","/collection/crypto-recovery","/collection/fraud-recovery","/collection/personal-loan","/collection/process","/collection/wage","/crypto/defi","/crypto/exchange-dispute","/crypto/ico-compliance","/crypto/listing","/crypto/seizure","/crypto/tax","/defense/assault","/defense/gambling","/defense/voice-phishing","/family","/inheritance","/labor","/real-estate","/voice-phishing/account-access","/voice-phishing/account-freeze","/voice-phishing/cash-delivery","/voice-phishing","/voice-phishing/investigation","/voice-phishing/job-scam"])
  const renewalPages: MetadataRoute.Sitemap = renewalRoutes.filter(({source}) => source !== '/centers/asset-recovery').map(({ source }) => {
    const url = baseUrl + (source === '/' ? '' : source)
    const isForeignVictimHub = Object.values(foreignVictimLanguages).includes(url)
    const cardCenter = centerCardImages.find(c => c.path === source)
    return {
      url,
      lastModified: ['/centers/news', '/centers/columns'].includes(source) ? '2026-12-29' : cardCenter?.updatedAt || (['/', '/defense', '/defense/warrant'].includes(source) ? '2026-12-20' : updatedCaseCenters.has(source) ? CASE_GUIDE_DATE : isForeignVictimHub ? '2026-10-27' : '2026-10-14'),
      changeFrequency: 'monthly',
      priority: source === '/' ? 1 : 0.8,
      ...(isForeignVictimHub ? { alternates: { languages: foreignVictimLanguages } } : {}),
    }
  })
  const pages = Array.from(new Map([...staticPages, ...dynamicPages, ...renewalPages].map(page => [page.url, page])).values())
  if(process.env.VERCEL_ENV==='production'&&process.env.ROHANDLEE_MULTISITE_RELEASE==='1') {
    const normalize=(value:string)=>value.replace(/\/$/,'')
    const indexable=new Set(multisiteIndexable.hub.map(normalize))
    const result=pages.filter(page=>{const p=new URL(page.url).pathname;return !archiveOnly.has(p)&&!migratedDestination(p)&&(!Object.prototype.hasOwnProperty.call(multisiteRoutes.hub,p)||indexable.has(normalize(page.url)))})
    const combined:MetadataRoute.Sitemap=[...result,...multisiteIndexable.hub.map(url=>({url}))]
    return Array.from(new Map(combined.map(page=>[normalize(page.url),page])).values())
  }
  return pages
}
