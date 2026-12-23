import { detentionGuides, guideAsPost } from '@/lib/detention-guides'
import { guideAsPost as editorialAsPost, publishedGuides, SERIES } from '@/lib/editorial-guides'
import type { Metadata } from 'next'
import { getPageSeo } from '@/lib/seo'
import { supabaseAdmin } from '@/lib/supabase-admin'
import type { BlogPost } from '@/lib/blog'
import BlogListClient from './BlogListClient'
import { cleanPostText } from '@/lib/strip-emphasis'
import { expandedPublicBlogCategories, isEditorialGuideInPublicFilter, showDetentionGuides } from '@/lib/blog-category-filter'

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeo('/blog', {
    title: '법률상식',
    description: '법률사무소 로앤이 법률상식. 채권추심·지급명령·가압류·강제집행 안내, 구치소 접견과 구속 가족 안내, 형사·민사 및 피해 회복에 관한 법률 정보를 전합니다.',
    ogTitle: '법률상식',
    ogDescription: '성범죄·재산범죄·학교폭력·부동산·손해배상 등 피해자를 위한 법률 정보.',
  })
}

export const dynamic = 'force-dynamic'

const POSTS_PER_PAGE = 12

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string; category?: string }> }) {
  const params = await searchParams
  const page = Math.max(1, parseInt(params.page || '1', 10) || 1)
  const category = params.category || '전체'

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
    />
  )
}
