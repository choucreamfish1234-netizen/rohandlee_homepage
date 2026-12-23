import { detentionGuides, guideAsPost } from '@/lib/detention-guides'
import { guideAsPost as editorialAsPost, publishedGuides, SERIES } from '@/lib/editorial-guides'
import type { Metadata } from 'next'
import { cache } from 'react'
import { brandedTitle, SITE_URL } from '@/lib/page-metadata'
import { getBlogListView, type BlogListParams } from '@/lib/blog-list-seo'
import { getPageSeo } from '@/lib/seo'
import { supabaseAdmin } from '@/lib/supabase-admin'
import type { BlogPost } from '@/lib/blog'
import BlogListClient from './BlogListClient'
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

// Share the database listing between metadata and page rendering in one request.
const getBlogListing = cache(async (page: number, category: string) => {

  let query = supabaseAdmin
    .from('blog_posts')
    .select('id, title, slug, excerpt, category, tags, thumbnail_url, author, status, view_count, published_at, created_at, updated_at', { count: 'exact' })
    .eq('status', 'published')
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('id', { ascending: false })

  const categoryKeys = expandedPublicBlogCategories(category)
  if (category === '가상자산·코인') {
    // Match the parent and all namespaced subcategories directly, including newly added ones.
    query = query.like('category', '가상자산·코인%')
  } else if (categoryKeys) {
    query = categoryKeys.length === 1 ? query.eq('category', categoryKeys[0]) : query.in('category', categoryKeys)
  }

  const guides = [
    ...publishedGuides().filter(guide => isEditorialGuideInPublicFilter(category, SERIES[guide.series].category, guide.link)).map(editorialAsPost),
    ...(showDetentionGuides(category) ? detentionGuides.map(guideAsPost) : []),
  ]
  const from = (page - 1) * POSTS_PER_PAGE
  // Merge both sources by publication date instead of placing all guides before new articles.
  // At most guides.length earlier database posts can be displaced by curated guides.
  const dbFrom = Math.max(0, from - guides.length)
  query = query.range(dbFrom, from + POSTS_PER_PAGE - 1)
  const { data: databasePosts, count, error } = await query
  if (error) console.error('blog listing database error', error.message)
  const dateOf = (post: BlogPost) => post.published_at ? (Date.parse(post.published_at) || 0) : 0
  const posts = [...guides, ...((databasePosts as BlogPost[] | null) || []).map(cleanPostText)]
    .sort((a, b) => dateOf(b) - dateOf(a) || b.id - a.id)
    .slice(from - dbFrom, from - dbFrom + POSTS_PER_PAGE)
  const totalCount = (count || 0) + guides.length
  return { posts, totalCount, error }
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

  const totalPages = Math.ceil(totalCount / POSTS_PER_PAGE)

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
