import { canonicalCaseSlug, normalizeOriginalCase } from '@/lib/original-cases'
import { permanentRedirect, notFound } from 'next/navigation'
import TopicClusterLinks from '@/components/TopicClusterLinks'
import { caseTopicPaths, topicForPath, type Topic } from '@/lib/topic-clusters'
import { brandedTitle } from '@/lib/page-metadata'
import { withAssignedCaseImage } from '@/lib/case-image'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { DEFAULT_CASES } from '@/lib/cases'
import type { Metadata } from 'next'
import CaseDetailContent from './CaseDetailContent'
import { findPracticeCase, practiceCases } from '@/data/practice/cases'
import { caseAreaLink } from '@/data/practice/cases'
import Link from 'next/link'

const baseUrl = 'https://lawfirmrohandlee.com'

export const revalidate = 3600
export const dynamicParams = true

interface Props {
  params: Promise<{ slug: string }>
}

async function findCaseRecord(slugOrId: string) {
  // 1. slug로 검색
  const { data: bySlug } = await supabaseAdmin
    .from('success_cases')
    .select('*')
    .eq('slug', slugOrId)
    .eq('published', true)
    .maybeSingle()

  if (bySlug) return bySlug

  // 2. id로 검색 (숫자인 경우)
  const numId = /^\d+$/.test(slugOrId) ? Number(slugOrId) : NaN
  if (!isNaN(numId)) {
    const { data: byId } = await supabaseAdmin
      .from('success_cases')
      .select('*')
      .eq('id', numId)
      .eq('published', true)
      .maybeSingle()

    if (byId) return byId
  }

  // 3. DEFAULT_CASES 폴백
  return null
}

async function findCase(slugOrId: string) {
  const record = await findCaseRecord(canonicalCaseSlug(slugOrId))
  if (!record) return null
  return withAssignedCaseImage(normalizeOriginalCase(record))
}

export async function generateStaticParams() {
  const { data: cases } = await supabaseAdmin
    .from('success_cases')
    .select('slug, id')
    .eq('published', true)

  const slugs: { slug: string }[] = []
  const seen = new Set<string>()

  for (const c of cases || []) {
    if (c.slug && typeof c.slug === 'string' && !seen.has(c.slug)) {
      slugs.push({ slug: c.slug })
      seen.add(c.slug)
    }
    const idStr = String(c.id)
    if (!seen.has(idStr)) {
      slugs.push({ slug: idStr })
      seen.add(idStr)
    }
  }

  for (const c of practiceCases) {
    if (!seen.has(c.slug)) {
      slugs.push({ slug: c.slug })
      seen.add(c.slug)
    }
  }

  for (const c of DEFAULT_CASES) {
    if (c.slug && !seen.has(c.slug)) {
      slugs.push({ slug: c.slug })
      seen.add(c.slug)
    }
  }

  return slugs
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const decodedSlug = decodeURIComponent(slug)

  const caseData = await findCase(decodedSlug)
  const practice = findPracticeCase(decodedSlug)
  if (!caseData && practice) return {title: brandedTitle(practice.category + ' 사건 대응 안내'), robots: {index:false, follow:true}}

  if (!caseData) {
    return { title: '사례를 찾을 수 없습니다', robots: { index: false, follow: false } }
  }

  const offenseStr = caseData.offense_types?.length ? caseData.offense_types.join('·') : ''
  const outcomeStr = caseData.outcome_types?.length ? caseData.outcome_types.join('·') : ''
  const autoTitle = offenseStr && outcomeStr
    ? `${offenseStr} ${outcomeStr} 사례`
    : caseData.title
  const metaTitle = brandedTitle(caseData.seo_title || autoTitle)
  const autoDesc = caseData.seo_description || (
    offenseStr
      ? `법률사무소 로앤이가 ${offenseStr} 사건에서 ${caseData.services_provided?.slice(0, 2).join(', ') || '법률 조력'}을 수행하여 ${outcomeStr || caseData.badge}을 이끌어낸 사례입니다.`
      : caseData.summary
  )
  const metaDesc = autoDesc
  const pageUrl = `${baseUrl}/cases/${caseData.slug || decodedSlug}`

  return {
    title: { absolute: metaTitle },
    description: metaDesc,
    keywords: caseData.offense_types || [],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      type: 'article',
      images: caseData.image_url ? [caseData.image_url] : [`${baseUrl}/og-image.png`],
      url: pageUrl,
      siteName: '법률사무소 로앤이',
      locale: 'ko_KR',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDesc,
      images: caseData.image_url ? [caseData.image_url] : [`${baseUrl}/og-image.png`],
    },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const decodedSlug = decodeURIComponent(slug)
  const canonicalSlug = canonicalCaseSlug(decodedSlug)
  if (canonicalSlug !== decodedSlug) permanentRedirect('/cases/' + encodeURIComponent(canonicalSlug))

  const caseData = await findCase(decodedSlug)
  const practice = findPracticeCase(decodedSlug)
  if (!caseData && practice) { const area = caseAreaLink(practice); return <section className="max-w-3xl mx-auto px-5 py-20"><h1 className="text-3xl font-semibold text-[#1B3B2F]">{practice.category} 사건 대응 안내</h1><p className="mt-5 leading-relaxed">공개된 실제 수행 기록과 확인된 판례·법률 안내를 구분하여 제공합니다. 이 주소의 종전 참고 기록은 실제 사건 결과로 확인되지 않아 공개 사례 목록에서 제외했습니다.</p><div className="mt-8 flex flex-wrap gap-6"><Link className="underline" href={area.href}>{area.label}</Link><Link className="underline" href="/case-guides">공개 판례와 대응 가이드</Link><Link className="underline" href="/cases">실제 수행 사례</Link></div></section> }

  if (!caseData) notFound()
  if (caseData.slug && caseData.slug !== decodedSlug) permanentRedirect('/cases/' + encodeURIComponent(caseData.slug))

  const ldOffenses = caseData?.offense_types?.length
    ? caseData.offense_types.map((t: string) => ({ '@type': 'Thing', name: t }))
    : undefined
  const ldAuthor = caseData?.lawyer_ids?.length
    ? caseData.lawyer_ids.map((name: string) => ({ '@type': 'Person', name, ...(name === '이유림' ? {url: `${baseUrl}/lawyers/lee-yurim`} : name === '노채은' ? {url: `${baseUrl}/lawyers/roh-chaeeun`} : {}), worksFor: { '@type': 'LegalService', name: '법률사무소 로앤이' } }))
    : { '@type': 'Organization', name: '법률사무소 로앤이' }
  const ldDesc = caseData?.seo_description || caseData?.summary || ''

  const jsonLd = caseData ? {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: caseData.seo_title || caseData.title,
    description: ldDesc,
    image: caseData.image_url,
    ...(caseData.offense_types?.length ? { keywords: caseData.offense_types.join(', ') } : {}),
    author: ldAuthor,
    articleSection: caseData.category,
    ...(caseData.result_detail ? {abstract: caseData.result_detail} : {}),
    publisher: {
      '@type': 'Organization',
      name: '법률사무소 로앤이',
      url: baseUrl,
    },
    datePublished: caseData.created_at || undefined,
    dateModified: caseData.updated_at && caseData.updated_at > '2026-12-20' ? caseData.updated_at : (caseData.seo_title ? '2026-12-20' : caseData.created_at),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/cases/${caseData.slug || decodedSlug}`,
    },
    ...(ldOffenses ? { about: ldOffenses } : {}),
    isAccessibleForFree: true,
    inLanguage: 'ko',
  } : null

  const faqBlock = caseData.content?.split('## 자주 묻는 질문\n')[1]?.split(/\n(?:## |법률 참고:|---)/)[0] || ''
  const faq = Array.from(faqBlock.matchAll(/### ([^\n]+)\n\n([\s\S]+?)(?=\n\n### |$)/g), m => ({question: m[1].trim(), answer: m[2].trim()}))
  const faqLd = faq.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(q => ({ '@type':'Question', name:q.question, acceptedAnswer:{'@type':'Answer',text:q.answer} })) } : null
  return (
    <>
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }} />}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      )}
      <CaseDetailContent slug={decodedSlug} initialCase={caseData} />
      <TopicClusterLinks topics={caseTopicPaths(caseData).map(topicForPath).filter((t):t is Topic=>!!t)} excludeCase={caseData.slug || decodedSlug} caseLawyers={caseData.lawyer_ids || []} />
    </>
  )
}
