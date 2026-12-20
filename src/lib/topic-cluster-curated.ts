import { publishedGuides, SERIES } from '@/lib/editorial-guides'
import { detentionGuides } from '@/lib/detention-guides'
import type { ClusterPost } from '@/lib/topic-clusters'
export function curatedClusterPosts(): ClusterPost[] {
  return [
    ...publishedGuides().map(g => ({ slug: g.slug, title: g.title, category: SERIES[g.series].category, published_at: g.publishedAt, link: g.link || SERIES[g.series].centerHref })),
    ...detentionGuides.map(g => ({ slug: g.slug, title: g.title, category:'형사사건 · 구속영장·긴급체포', published_at: g.publishedAt, link:'/defense/warrant' })),
  ]
}
