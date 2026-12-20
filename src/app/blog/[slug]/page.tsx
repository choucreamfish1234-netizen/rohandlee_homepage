import { brandedTitle } from '@/lib/page-metadata'
import DetentionGuideArticle from '@/components/DetentionGuideArticle'
import EditorialGuideArticle from '@/components/EditorialGuideArticle'
import { findPublishedGuide, publishedGuides, relatedGuides, SERIES } from '@/lib/editorial-guides'
import { detentionGuides, findDetentionGuide, GUIDE_BASE } from '@/lib/detention-guides'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import type { BlogPost } from '@/lib/blog'
import BlogPostContent from './BlogPostContent'
import ViewCounter from '@/components/ViewCounter'
import { cleanPostText } from '@/lib/strip-emphasis'
import TopicClusterLinks from '@/components/TopicClusterLinks'
import { topicForCategory, topicForPath } from '@/lib/topic-clusters'

const baseUrl = 'https://lawfirmrohandlee.com'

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

export const revalidate = 3600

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
      url: `${GUIDE_BASE}/blog/${guide.slug}`, publishedTime: guide.publishedAt, modifiedTime: guide.publishedAt, authors: ['노채은 변호사'],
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
      authors: [post.author || '이유림 변호사'],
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

  // Author info mapping for JSON-LD
  const authorName = post.author || '이유림 변호사'
  const isLeeYurim = authorName.includes('이유림')
  const victimBook = {
    '@type': 'Book' as const,
    name: '피해자 감별사회',
    publisher: { '@type': 'Organization' as const, name: '박영사' },
    url: 'https://product.kyobobook.co.kr/detail/S000220843163',
  }
  const authorJsonLd = {
    '@type': 'Person' as const,
    '@id': isLeeYurim ? 'https://lawfirmrohandlee.com/lawyers/lee-yurim' : 'https://lawfirmrohandlee.com/lawyers/roh-chaeeun',
    name: isLeeYurim ? '이유림' : '노채은',
    url: isLeeYurim ? 'https://lawfirmrohandlee.com/lawyers/lee-yurim' : 'https://lawfirmrohandlee.com/lawyers/roh-chaeeun',
    jobTitle: '대표변호사',
    affiliation: {
      '@type': 'LegalService' as const,
      name: '법률사무소 로앤이',
    },
    knowsAbout: isLeeYurim
      ? ['성폭력 피해자 대리', '스토킹 피해자 대리', '디지털성범죄 피해자 대리', '피해자 권리']
      : ['보이스피싱 피해 구제', '전세사기', '개인회생', '개인파산'],
    author: isLeeYurim
      ? [victimBook, { '@type': 'Book' as const, name: '바이브코딩 바이블' }]
      : victimBook,
    ...(isLeeYurim ? {
      creator: { '@type': 'SoftwareApplication' as const, name: '진심의무게', applicationCategory: 'LegalService', url: 'https://lawfirmrohandlee.com/apps/sincerity' },
    } : {}),
  }

  // Extract FAQ from markdown content for FAQPage schema
  function extractFaqFromContent(content: string): { question: string; answer: string }[] {
    const faqs: { question: string; answer: string }[] = []
    const lines = content.split('\n')
    let currentQ = ''
    for (const line of lines) {
      // "Q: 질문"·"**Q: 질문**"(이전 형식)과 "### Q. 질문"(현재 형식)을 모두 인식한다.
      const qMatch = line.match(/^\s*(?:#{1,6}\s*)?\*{0,2}Q[:.]\s*(.+?)\**\s*$/)
      const aMatch = line.match(/^\s*\*{0,2}A[:.]\*{0,2}\s*(.+)$/)
      if (qMatch) {
        currentQ = qMatch[1].replace(/\*+/g, '').trim()
      } else if (aMatch && currentQ) {
        const answer = aMatch[1].replace(/\*+/g, '').replace(/\(.+?감수\)/g, '').trim()
        if (answer) {
          faqs.push({ question: currentQ, answer })
        }
        currentQ = ''
      }
    }
    return faqs
  }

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
    author: authorJsonLd,
    publisher: {
      '@type': 'Organization',
      name: '법률사무소 로앤이',
      url: baseUrl,
    },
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

  const faqs = extractFaqFromContent(post.content || '')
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <ViewCounter postId={post.id} />
      <BlogPostContent slug={decodedSlug} initialPost={post as BlogPost} />
      {topic && <TopicClusterLinks topics={[topic]} excludeBlog={decodedSlug} author={topic.author} />}
    </>
  )
}
