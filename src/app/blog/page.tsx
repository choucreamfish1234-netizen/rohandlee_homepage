import { detentionGuides, guideAsPost } from '@/lib/detention-guides'
import { guideAsPost as editorialAsPost, allGuides, publishedGuides, SERIES } from '@/lib/editorial-guides'
import type { Metadata } from 'next'
import { cache } from 'react'
import { brandedTitle, SITE_URL } from '@/lib/page-metadata'
import { getBlogListView, type BlogListParams } from '@/lib/blog-list-seo'
import { getPageSeo } from '@/lib/seo'
import { supabaseAdmin } from '@/lib/supabase-admin'
import type { BlogPost } from '@/lib/blog'
import BlogListClient from './BlogListClient'
import staticIndex from '@/data/static-blog-index.json'
import powerlinkPublication from '../../../scripts/publications/powerlink-seo-20261228.json'
import { cleanPostText } from '@/lib/strip-emphasis'
import { expandedPublicBlogCategories, isEditorialGuideInPublicFilter, showDetentionGuides } from '@/lib/blog-category-filter'

export async function generateMetadata({ searchParams }: { searchParams: Promise<BlogListParams> }): Promise<Metadata> {
  const view = getBlogListView(await searchParams)
  const base = await getPageSeo('/blog', {
    title: '법률상식',
    description: '법률사무소 로앤이 법률상식. 채권추심·지급명령·가압류·강제집행 안내, 구치소 접견과 구속 가족 안내, 형사·민사 및 피해 회복에 관한 법률 정보를 전합니다.',
    ogTitle: '법률상식',
    ogDescription: '성범죄·재산범죄·학교폭력·부동산·손해배상 등 피해자를 위한 법률 정보.',
  })
  if (view.page === 1 && view.category === '전체') return base
  const listing = await getBlogListing(view.page, view.category)
  // Do not turn a transient database failure into an instruction to deindex a valid URL.
  const index = view.known && (!!listing.error || listing.posts.length > 0)
  const examples = listing.posts.slice(0, 2).map(p => p.title).filter(Boolean).join(' · ')
  const description = view.known && examples ? `법률사무소 로앤이 ${view.heading}. ${examples} 등 법률정보를 확인하세요.`.slice(0, 160) : view.description
  const canonical = SITE_URL + (view.known ? view.href : '/blog')
  const title = brandedTitle(view.heading)
  return {
    ...base,
    title: { absolute: title },
    description,
    alternates: { ...base.alternates, canonical },
    openGraph: { ...base.openGraph, title, description, url: canonical },
    twitter: { ...base.twitter, title, description },
    robots: { index, follow: true },
  }
}

export const dynamic = 'force-dynamic'

const POSTS_PER_PAGE = 12
// Regional static articles share the same publication date (without a time).
// Preserve their series order only when timestamps tie; newer database posts
// should appear above older articles in the ordinary chronological feed.
const bucheonOrder = new Map((staticIndex as BlogPost[])
  .filter(post => post.slug.startsWith('bucheon-'))
  .map((post, index) => [post.slug, index] as const))
const seoOrder = new Map(powerlinkPublication.posts.map((post, index) => [post.slug, index] as const))
const pageSizeFor = (category: string) => category === '전체' ? Math.max(POSTS_PER_PAGE, bucheonOrder.size + 4, seoOrder.size + 3) : POSTS_PER_PAGE
const kstDay = (time: number) => Math.floor((time + 9 * 60 * 60 * 1000) / 86400000)

// Load lightweight published metadata, not full article bodies. Filtering after
// merging ensures that static, curated and DB articles share one pager and count.
const getPublishedDatabasePosts = cache(async () => {
  const posts: BlogPost[] = []
  let error: { message: string } | null = null
  const batchSize = 500
  for (let offset = 0; ; offset += batchSize) {
    const result = await supabaseAdmin
      .from('blog_posts')
      .select('id, title, slug, excerpt, category, tags, thumbnail_url, author, status, view_count, published_at, created_at, updated_at', { count: 'exact' })
      .eq('status', 'published')
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('id', { ascending: false })
      .range(offset, offset + batchSize - 1)
    if (result.error) {
      error = result.error
      console.error('blog listing database error', error.message)
      break
    }
    const batch = (result.data || []) as BlogPost[]
    posts.push(...batch.map(cleanPostText))
    if (!batch.length || (result.count !== null && posts.length >= result.count) || batch.length < batchSize) break
  }
  // Recover any recent publication omitted by the paged metadata response.
  const seen = new Set(posts.map(post => post.slug))
  const missing = Array.from(seoOrder.keys()).filter(slug => !seen.has(slug))
  if (missing.length) {
    const result = await supabaseAdmin.from('blog_posts')
      .select('id, title, slug, excerpt, category, tags, thumbnail_url, author, status, view_count, published_at, created_at, updated_at')
      .eq('status', 'published').in('slug', missing)
    if (!result.error) posts.push(...((result.data || []) as BlogPost[]).map(cleanPostText))
    else error = error || result.error
  }
  return { posts, error }
})

const getBlogListing = cache(async (page: number, category: string) => {
  const { posts: database, error } = await getPublishedDatabasePosts()
  const keys = expandedPublicBlogCategories(category)
  const matches = (post: BlogPost) => category === '가상자산·코인'
    ? post.category.startsWith('가상자산·코인')
    : !keys || keys.includes(post.category)

  const editorial = publishedGuides()
  const guides = [
    ...editorial.filter(guide => isEditorialGuideInPublicFilter(category, SERIES[guide.series].category, guide.link)).map(editorialAsPost),
    ...(showDetentionGuides(category) ? detentionGuides.map(guideAsPost) : []),
  ]
  // Preserve existing editorial and DB metadata (including cover images and
  // publication dates) for the same slug. Static-only articles are included
  // directly from their Article schema, never recreated from the slug.
  const knownGuideSlugs = new Set([...allGuides, ...detentionGuides].map(g => g.slug))
  const dbSlugs = new Set(database.map(p => p.slug))
  const staticPosts = process.env.ROHANDLEE_RENEWAL_DISABLED === '1'
    ? []
    : (staticIndex as BlogPost[]).filter(p =>
      !knownGuideSlugs.has(p.slug) && !dbSlugs.has(p.slug) && matches(p))
  const bySlug = new Map<string, BlogPost>()
  for (const post of [...guides, ...database.filter(matches), ...staticPosts]) {
    if (!bySlug.has(post.slug)) bySlug.set(post.slug, post)
  }
  const dateOf = (post: BlogPost) => Date.parse(post.published_at || post.created_at || '') || 0
  const merged = Array.from(bySlug.values()).sort((a, b) => {
    const dayDiff = kstDay(dateOf(b)) - kstDay(dateOf(a))
    if (dayDiff) return dayDiff
    // Within the same calendar day, keep this editorial publication together
    // in the ordinary feed without a separate collection or pin across days.
    const aSeoRank = seoOrder.get(a.slug)
    const bSeoRank = seoOrder.get(b.slug)
    if (aSeoRank !== undefined || bSeoRank !== undefined) {
      return (aSeoRank ?? Number.MAX_SAFE_INTEGER) - (bSeoRank ?? Number.MAX_SAFE_INTEGER)
    }
    const timeDiff = dateOf(b) - dateOf(a)
    if (timeDiff) return timeDiff
    const aRank = bucheonOrder.get(a.slug)
    const bRank = bucheonOrder.get(b.slug)
    if (aRank !== undefined || bRank !== undefined) {
      return (aRank ?? Number.MAX_SAFE_INTEGER) - (bRank ?? Number.MAX_SAFE_INTEGER)
    }
    return b.id - a.id
  })
  const pageSize = pageSizeFor(category)
  const from = (page - 1) * pageSize
  return { posts: merged.slice(from, from + pageSize), totalCount: merged.length, error }
})

export default async function Page({ searchParams }: { searchParams: Promise<BlogListParams> }) {
  const { page, category, heading } = getBlogListView(await searchParams)
  const { posts, totalCount } = await getBlogListing(page, category)
  const { data: featured } = await supabaseAdmin
    .from('blog_posts')
    .select('id, title, slug, excerpt, category, thumbnail_url, view_count, published_at, created_at')
    .eq('status', 'published')
    .order('is_featured', { ascending: false })
    .order('view_count', { ascending: false })
    .limit(3)

  const totalPages = Math.ceil(totalCount / pageSizeFor(category))

  return (
    <BlogListClient
      posts={(posts as BlogPost[]) || []}
      featured={((featured as BlogPost[]) || []).map(cleanPostText)}
      currentPage={page}
      totalPages={totalPages}
      totalCount={totalCount}
      currentCategory={category}
      heading={heading}
    />
  )
}
