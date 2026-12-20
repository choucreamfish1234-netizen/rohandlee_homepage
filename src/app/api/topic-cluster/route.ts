import { NextRequest, NextResponse } from 'next/server'
import { topicForPath, selectTopicPosts, selectTopicCases } from '@/lib/topic-clusters'
import { getTopicCatalog } from '@/lib/topic-cluster-data'
export const dynamic = 'force-dynamic'
export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get('center') || ''
  const topic = topicForPath(path)
  if (!topic || topic.path !== path) return NextResponse.json({error:'Unknown center'},{status:404})
  const catalog = await getTopicCatalog()
  if (!catalog.available) return NextResponse.json({error:'Unavailable'},{status:503})
  return NextResponse.json({ posts:selectTopicPosts(topic,catalog.posts), cases:selectTopicCases(topic,catalog.cases) },{headers:{'Cache-Control':'public, max-age=30, s-maxage=60'}})
}
