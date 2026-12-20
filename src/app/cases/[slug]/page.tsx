import publishedCaseSummaries from '@/data/published-case-summaries.json'
import CaseContextLinks from '@/components/practice/CaseContextLinks'
import { brandedTitle } from '@/lib/page-metadata'
import { withAssignedCaseImage } from '@/lib/case-image'
import { absoluteCaseImage } from '@/lib/case-image'
import { practiceCaseImage } from '@/lib/practice-case-image'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { DEFAULT_CASES } from '@/lib/cases'
import type { Metadata } from 'next'
import CaseDetailContent from './CaseDetailContent'
import { findPracticeCase, practiceCases } from '@/data/practice/cases'
import PracticeCaseDetail from '@/components/practice/PracticeCaseDetail'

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
    .maybeSingle()

  if (bySlug) return bySlug

  // 2. id로 검색 (숫자인 경우)
  const numId = parseInt(slugOrId)
  if (!isNaN(numId)) {
    const { data: byId } = await supabaseAdmin
      .from('success_cases')
      .select('*')
      .eq('id', numId)
      .maybeSingle()

    if (byId) return byId
  }

  // 3. DEFAULT_CASES 폴백
  return DEFAULT_CASES.find(c => c.slug === slugOrId || String(c.id) === slugOrId) || null
}

async function findCase(slugOrId: string) {
  const record = await findCaseRecord(slugOrId)
  if (!record) return null
  const summary = (publishedCaseSummaries as Record<string, string>)[record.slug]
  const isPhoneDefense = ['voicephishing-not-guilty', '보이스피싱-아르바이트에-속아-피의자가-된-의뢰인-혐의없음-불기소-결정-변호사-추천'].includes(record.slug)
  const isAssaultDefense = record.slug === '쌍방폭행-사건-정당방위-인정-불송치-성공사례'
  return withAssignedCaseImage({ ...record, ...(summary && !record.content ? {content:summary} : {}), ...((isPhoneDefense || isAssaultDefense) ? {representation_side:'defendant'} : {}), ...(record.slug==='voicephishing-not-guilty' ? {badge:'7건 불송치(혐의없음)',outcome_types:['불송치']} : {}), ...(isAssaultDefense ? {badge:'불송치(죄가안됨)'} : {}), ...(isPhoneDefense && record.slug!=='voicephishing-not-guilty' ? {badge:'불기소(증거불충분)',outcome_types:['불기소']} : {}) })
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

  const practice = findPracticeCase(decodedSlug)
  if (practice) {
    const url = `${baseUrl}/cases/${practice.slug}`
    return {
      title: { absolute: brandedTitle(practice.title) },
      description: `${practice.summary}. 결과: ${practice.result}. 법률사무소 로앤이 대응 사례.`,
      keywords: [practice.category, `${practice.category} 변호사`],
      twitter: { card: 'summary_large_image', title: brandedTitle(practice.title), description: practice.summary, images: [absoluteCaseImage(practiceCaseImage(practice).src)] },
      alternates: { canonical: url },
      openGraph: {
        title: brandedTitle(practice.title),
        description: practice.summary,
        type: 'article',
        url,
        siteName: '법률사무소 로앤이',
        locale: 'ko_KR',
        images: [{ url: absoluteCaseImage(practiceCaseImage(practice).src), alt: practiceCaseImage(practice).alt }],
      },
    }
  }

  const caseData = await findCase(decodedSlug)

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

  const practice = findPracticeCase(decodedSlug)
  if (practice) return <><PracticeCaseDetail c={practice} /><CaseContextLinks slug={practice.slug} /></>

  const caseData = await findCase(decodedSlug)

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
    publisher: {
      '@type': 'Organization',
      name: '법률사무소 로앤이',
      url: baseUrl,
    },
    datePublished: caseData.created_at || undefined,
    dateModified: caseData.updated_at || caseData.created_at || undefined,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/cases/${caseData.slug || decodedSlug}`,
    },
    ...(ldOffenses ? { about: ldOffenses } : {}),
    isAccessibleForFree: true,
    inLanguage: 'ko',
  } : null

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <CaseDetailContent slug={decodedSlug} initialCase={caseData} />
      {caseData && <CaseContextLinks slug={caseData.slug || decodedSlug} />}
    </>
  )
}
