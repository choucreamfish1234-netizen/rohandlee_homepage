import { extractBlogFaq, hasEditorialNotice } from '@/lib/blog-generation-policy'
import { articleAuthor, articleAuthorLabel, firmEntity, resolveLawyer } from '@/lib/lawyer-identity'
import { brandedTitle } from '@/lib/page-metadata'
import DetentionGuideArticle from '@/components/DetentionGuideArticle'
import EditorialGuideArticle from '@/components/EditorialGuideArticle'
import { findPublishedGuide, publishedGuides, relatedGuides, SERIES } from '@/lib/editorial-guides'
import { detentionGuides, findDetentionGuide, GUIDE_BASE } from '@/lib/detention-guides'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { notFound, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import { cache } from 'react'
import { BANKRUPTCY_SLUG, LEGACY_BANKRUPTCY_SLUG, bankruptcyCanonicalSlug } from '@/lib/blog-url-aliases'
import type { BlogPost } from '@/lib/blog'
import BlogPostContent from './BlogPostContent'
import ViewCounter from '@/components/ViewCounter'
import { cleanPostText } from '@/lib/strip-emphasis'
import TopicClusterLinks from '@/components/TopicClusterLinks'
import { topicForCategory, topicForPath } from '@/lib/topic-clusters'

const legacyVoiceCaseSlug = "보이스피싱-수거책으로-몰린-의뢰인-7건-전부-불송치-합의가-아니라-혐의없음을-택한-이유"
const baseUrl = 'https://lawfirmrohandlee.com'

const resolvePublicBankruptcyAlias = cache(async (slug: string) => {
  if (slug !== LEGACY_BANKRUPTCY_SLUG && slug !== BANKRUPTCY_SLUG) return slug
  const { data, error } = await supabaseAdmin.from('blog_posts')
    .select('slug').in('slug', [LEGACY_BANKRUPTCY_SLUG, BANKRUPTCY_SLUG])
    .eq('status', 'published').lte('published_at', new Date().toISOString())
  if (error) return slug
  return bankruptcyCanonicalSlug(slug, (data || []).map(post => post.slug))
})

function extractPlainText(content: string): string {
  return content
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[(.+?)\]\(.*?\)/g, '$1')
    .replace(/^>\s*/gm, '')
    .replace(/^[-*]\s+/gm, '')
    .replace(/^(\d+)\.\s+/gm, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/---+/g, '')
    .replace(/\n{2,}/g, '\n')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildDescription(post: { seo_description?: string | null; meta_description?: string | null; excerpt?: string | null; content?: string | null; title?: string }): string {
  const candidates = [
    post.seo_description,
    post.meta_description,
    post.excerpt,
  ]

  for (const c of candidates) {
    if (c && c.trim().length >= 40) return c.trim().substring(0, 160)
  }

  if (post.content) {
    let plain = extractPlainText(post.content)
    if (post.title) {
      const titleEscaped = post.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      plain = plain.replace(new RegExp('^' + titleEscaped + '\\s*'), '')
    }
    const sentences = plain.split(/(?<=[.!?다요죠니까])\s+/)
    let desc = ''
    for (const s of sentences) {
      if (s.trim().length < 10) continue
      if ((desc + ' ' + s).trim().length > 160) break
      desc = (desc + ' ' + s).trim()
      if (desc.length >= 80) break
    }
    if (desc.length >= 40) return desc
    if (plain.length > 0) return plain.substring(0, 160)
  }

  return '법률사무소 로앤이 법률상식에서 자세한 내용을 확인하세요.'
}

// Legal articles can be corrected at any time; cap stale content even if on-demand invalidation fails.
export const revalidate = 60

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const { data: posts } = await supabaseAdmin
    .from('blog_posts')
    .select('slug')
    .eq('status', 'published')

  return [...publishedGuides(), ...detentionGuides, ...(posts || [])].map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const decodedSlug = decodeURIComponent(slug)
  if (decodedSlug === legacyVoiceCaseSlug) return { alternates: { canonical: baseUrl + '/cases/voicephishing-not-guilty' } }
  const canonicalSlug = await resolvePublicBankruptcyAlias(decodedSlug)
  if (canonicalSlug !== decodedSlug) return { alternates: { canonical: `${baseUrl}/blog/${encodeURIComponent(canonicalSlug)}` } }
  const collection = findPublishedGuide(decodedSlug)
  if (collection) {
    const image = `${GUIDE_BASE}${collection.cover}`
    return {
      title: { absolute: brandedTitle(collection.title) }, description: collection.excerpt,
      keywords: [collection.keyword, SERIES[collection.series].category, '법률사무소 로앤이'],
      alternates: { canonical: `${GUIDE_BASE}/blog/${collection.slug}` },
      openGraph: { type: 'article', title: brandedTitle(collection.title), description: collection.excerpt,
        url: `${GUIDE_BASE}/blog/${collection.slug}`, publishedTime: collection.publishedAt,
        images: [{ url: image, width: 1200, height: 630, alt: collection.title }] },
      twitter: { card: 'summary_large_image', title: brandedTitle(collection.title), description: collection.excerpt, images: [image] },
      robots: { index: true, follow: true },
    }
  }
  const guide = findDetentionGuide(decodedSlug)
  if (guide) return {
    title: { absolute: brandedTitle(guide.title) }, description: guide.excerpt,
    alternates: { canonical: `${GUIDE_BASE}/blog/${guide.slug}` },
    openGraph: { type: 'article', title: brandedTitle(guide.title), description: guide.excerpt,
      url: `${GUIDE_BASE}/blog/${guide.slug}`, publishedTime: guide.publishedAt, modifiedTime: guide.updatedAt, authors: ['법률사무소 로앤이'],
      images: [{ url: `${GUIDE_BASE}${guide.cover}`, width: 1200, height: 630, alt: guide.title }] },
    twitter: { card: 'summary_large_image', title: brandedTitle(guide.title), description: guide.excerpt, images: [`${GUIDE_BASE}${guide.cover}`] },
    robots: { index: true, follow: true },
  }

  let { data: post } = await supabaseAdmin
    .from('blog_posts')
    .select('*')
    .eq('slug', decodedSlug)
    .eq('status', 'published')
    .maybeSingle()

  post = cleanPostText(post)

  if (!post) {
    return {
      title: '게시글을 찾을 수 없습니다',
      robots: { index: false, follow: false },
    }
  }

  const description = buildDescription(post)
  const title = brandedTitle(post.seo_title || post.title)

  const pageUrl = `${baseUrl}/blog/${decodedSlug}`
  const ogImage = post.thumbnail_url
    ? { url: post.thumbnail_url, width: 1200, height: 630, alt: post.title }
    : { url: `${baseUrl}/og-image.png`, width: 1200, height: 630, alt: '법률사무소 로앤이' }

  return {
    title: { absolute: title },
    description,
    keywords: [],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url: pageUrl,
      siteName: '법률사무소 로앤이',
      locale: 'ko_KR',
      publishedTime: post.published_at || post.created_at,
      modifiedTime: post.updated_at || post.published_at || post.created_at,
      authors: [hasEditorialNotice(post.content) ? '법률사무소 로앤이' : articleAuthorLabel(post.author)],
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const decodedSlug = decodeURIComponent(slug)
  if (decodedSlug === legacyVoiceCaseSlug) permanentRedirect('/cases/voicephishing-not-guilty')
  const canonicalSlug = await resolvePublicBankruptcyAlias(decodedSlug)
  if (canonicalSlug !== decodedSlug) permanentRedirect(`/blog/${encodeURIComponent(canonicalSlug)}`)
  const guide = findDetentionGuide(decodedSlug)
  if (guide) { const topic = topicForPath('/defense/warrant'); return <><DetentionGuideArticle guide={guide} />{topic && <TopicClusterLinks topics={[topic]} excludeBlog={guide.slug} />}</> }
  const collection = findPublishedGuide(decodedSlug)
  if (collection) { const topic = topicForPath(collection.link || SERIES[collection.series].centerHref); return <><EditorialGuideArticle guide={collection} related={relatedGuides(collection)} series={SERIES[collection.series]} />{topic && <TopicClusterLinks topics={[topic]} excludeBlog={collection.slug} />}</> }


  let { data: post } = await supabaseAdmin
    .from('blog_posts')
    .select('*')
    .eq('slug', decodedSlug)
    .eq('status', 'published')
    .maybeSingle()

  post = cleanPostText(post)

  if (!post) {
    notFound()
  }

  const postDescription = buildDescription(post)

  // Match the stored byline; a practice-area lead is not automatically an author.
  const authorJsonLd = articleAuthor(post.author)

  const topic = topicForCategory(post.category)
  const aboutTopic = topic?.label || (() => {
    switch (post.category) {
      case '성범죄': return '성범죄 피해자 법률 상담'
      case '재산범죄': return '금융사기 피해 법률 상담'
      case '신체범죄': return '신체범죄 피해 법률 상담'
      case '부동산': return '부동산 피해 법률 상담'
      case '학교폭력': return '학교폭력 피해 법률 상담'
      case '손해배상': return '손해배상 법률 상담'
      case '재산회복': return '재산회복 법률 상담'
      case '개인정보보호': return '개인정보보호 법률 상담'
      default: return '법률 상담'
    }
  })()

  const pageUrl = `${baseUrl}/blog/${decodedSlug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    author: hasEditorialNotice(post.content) ? firmEntity() : authorJsonLd,
    ...(hasEditorialNotice(post.content) ? { citation: [...(post.content||'').matchAll(/\]\((https:\/\/(?:www\.law\.go\.kr|www\.corrections\.go\.kr)\/[^)]+)\)/g)].map(m=>m[1]) } : {}),
    publisher: firmEntity(),
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.created_at,
    image: post.thumbnail_url || undefined,
    description: postDescription,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    about: {
      '@type': 'Thing',
      name: aboutTopic,
    },
    isAccessibleForFree: true,
    inLanguage: 'ko',
  }

  const faqs = extractBlogFaq(post.content || '')
  const faqJsonLd = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <ViewCounter postId={post.id} />
      <BlogPostContent slug={decodedSlug} initialPost={decodedSlug==='stalking-report-protection-order'
        ? {...post,content:post.content?.replace(/(?:https:\/\/lawfirmrohandlee\.com)?(?:\/blog\/)?기존-게시물-URL을-발행-후-입력/g,'https://rohandlee-protect.com/legal-information/sexual-assault-access-ban')} as BlogPost
        : post as BlogPost} />
      {topic && <TopicClusterLinks topics={[topic]} excludeBlog={decodedSlug} author={resolveLawyer(post.author) || topic.author} />}
    </>
  )
}
