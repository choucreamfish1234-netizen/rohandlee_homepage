import { publishedGuides, SERIES } from '@/lib/editorial-guides'
import { detentionGuides, GUIDE_DATE } from '@/lib/detention-guides'
import type { ClusterPost } from '@/lib/topic-clusters'
export function curatedClusterPosts(): ClusterPost[] {
  return [
    ...publishedGuides().map(g => ({ slug: g.slug, title: g.title, category: SERIES[g.series].category, published_at: g.publishedAt, link: g.link || SERIES[g.series].centerHref })),
    ...detentionGuides.map(g => ({ slug: g.slug, title: g.title, category:'법률정보', published_at: GUIDE_DATE, link:'/defense/warrant' })),
  ]
}
