import { unstable_cache } from 'next/cache'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { type ClusterPost, type ClusterCase } from '@/lib/topic-clusters'
import { curatedClusterPosts } from '@/lib/topic-cluster-curated'

// Fetch only public link-card fields, never contact data, case bodies, or drafts.
async function fetchCatalog() {
  const [posts, cases] = await Promise.all([
    supabaseAdmin.from('blog_posts').select('slug,title,category,published_at').eq('status','published').lte('published_at',new Date().toISOString()).order('published_at',{ascending:false}).limit(1000),
    supabaseAdmin.from('success_cases').select('slug,title,center_categories,representation_side,sort_order,lawyer_ids,practice_area,offense_types').eq('published',true).limit(1000),
  ])
  if (posts.error || cases.error) throw new Error('Public topic catalog unavailable')
  return { posts: posts.data as ClusterPost[], cases: cases.data as ClusterCase[] }
}
const cachedCatalog = unstable_cache(fetchCatalog,['public-topic-cluster-catalog-v1'],{revalidate:60,tags:['topic-clusters']})
export async function getTopicCatalog() {
  try {
    const catalog = await cachedCatalog()
    return { available: true, posts: [...catalog.posts,...curatedClusterPosts()], cases: catalog.cases }
  } catch {
    return { available: false, posts: curatedClusterPosts(), cases: [] as ClusterCase[] }
  }
}
