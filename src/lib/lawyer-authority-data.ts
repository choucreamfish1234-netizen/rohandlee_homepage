import { supabaseAdmin } from '@/lib/supabase-admin'
import { normalizeOriginalCases } from '@/lib/original-cases'
import { caseTopicPaths, topicForCategory } from '@/lib/topic-clusters'
import { type SuccessCase } from '@/lib/cases'
import { publishedGuides, SERIES } from '@/lib/editorial-guides'
import { detentionGuides } from '@/lib/detention-guides'
import { cleanPostText } from '@/lib/strip-emphasis'
import { getFallbackImage } from '@/lib/lawyer-image'
import { resolveLawyer, lawyers, type LawyerName } from '@/lib/lawyer-identity'

type PublicPost = { slug:string; title:string; category:string; author?:string|null; published_at?:string|null }
function matchesArea(c: SuccessCase, name: LawyerName) {
  const paths = caseTopicPaths(c)
  if (name === '이유림') return c.representation_side === 'victim' && paths.some(p => ['/centers/sexual-crime','/centers/physical-crime','/centers/lgbtq-crime','/centers/school-violence'].includes(p))
  if (c.representation_side === 'defendant') return true
  return c.representation_side === 'victim' && paths.some(p=>['/centers/financial-fraud','/centers/real-estate','/voice-phishing','/collection'].includes(p))
}

export async function getLawyerAuthority(name: LawyerName) {
  const now = new Date().toISOString()
  const [images, cases, posts] = await Promise.all([
    supabaseAdmin.from('lawyers').select('name,image_url').eq('name',name).limit(1),
    supabaseAdmin.from('success_cases').select('id,slug,title,summary,tag,category,badge,result_detail,lawyer_ids,representation_side,practice_area,offense_types,center_categories,sort_order,published').eq('published',true).order('sort_order').limit(1000),
    supabaseAdmin.from('blog_posts').select('slug,title,category,author,published_at').eq('status','published').lte('published_at',now).order('published_at',{ascending:false}).limit(1000),
  ])
  const image = images.data?.[0]?.image_url || getFallbackImage(name)
  const records = normalizeOriginalCases((cases.data || []) as unknown as SuccessCase[])
  const confirmed = records.filter(c=>c.lawyer_ids?.some(v=>resolveLawyer(v)===name)).slice(0,8)
  const related = records.filter(c=>!c.lawyer_ids?.length && matchesArea(c,name)).slice(0,6)
  const articles = ((posts.data || []) as PublicPost[]).map(cleanPostText).filter(p=>resolveLawyer(p.author)===name).slice(0,8)
  const relevant: PublicPost[] = ((posts.data || []) as PublicPost[]).map(cleanPostText).filter(p=>!resolveLawyer(p.author) && resolveLawyer(topicForCategory(p.category)?.author)===name).slice(0,4)
  if (name==='노채은') {
    relevant.push(...detentionGuides.filter(g=>g.publishedAt<=now).slice(0,3).map(g=>({slug:g.slug,title:g.title,category:'구속 가족 안내',published_at:g.publishedAt})))
    relevant.push(...publishedGuides('defense').slice(0,3).map(g=>({slug:g.slug,title:g.title,category:SERIES[g.series].category,published_at:g.publishedAt})))
  }
  const guides = relevant.filter((p,i)=>relevant.findIndex(x=>x.slug===p.slug)===i && !articles.some(x=>x.slug===p.slug)).slice(0,7)
  return { lawyer:lawyers[name], image, confirmed, related, articles, guides }
}
