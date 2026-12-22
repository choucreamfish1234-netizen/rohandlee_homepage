import raw from '@/data/detention/guides.json'
import type { BlogPost } from '@/lib/blog'
import { DETENTION_CATEGORY } from '@/lib/detention-regions'

export const GUIDE_DATE = '2026-10-15T01:30:00+09:00'
export const GUIDE_BASE = 'https://lawfirmrohandlee.com'
export const detentionGuides = raw.map((guide, index) => ({
  ...guide, id: -1000 - index,
  cover: guide.cover || `/blog/detention-covers/${guide.slug}.svg`,
  publishedAt: guide.publishedAt || GUIDE_DATE,
  updatedAt: guide.updatedAt || guide.publishedAt || GUIDE_DATE,
  faq: guide.faq || [],
}))
export type DetentionGuide = typeof detentionGuides[number]
export const findDetentionGuide = (slug: string) => detentionGuides.find(g => g.slug === slug)
export function guideAsPost(g: DetentionGuide): BlogPost {
  return {
    id: g.id, title: g.title, slug: g.slug, content: g.body,
    excerpt: g.excerpt, meta_description: g.excerpt, category: DETENTION_CATEGORY,
    tags: [g.city, '접견', '구속 가족 안내'], thumbnail_url: g.cover,
    author: '노채은 변호사', status: 'published', view_count: 0,
    is_featured: false, published_at: g.publishedAt, scheduled_at: null,
    naver_content: null, naver_published: false, created_at: g.publishedAt, updated_at: g.updatedAt,
  }
}
