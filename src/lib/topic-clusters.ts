import { legalDirectory } from '@/lib/legal-directory.mjs'
import { MAIN_BLOG_CENTER_CATEGORIES, VICTIM_BLOG_CENTER_CATEGORIES, BLOG_TOPIC_SUBCATEGORIES } from '@/data/blog-center-categories'
import { expandedPublicBlogCategories } from '@/lib/blog-category-filter'
import caseLinks from '@/data/case-center-links.json'

export type Topic = { path: string; label: string; category: string; author: string }
export type ClusterPost = { slug: string; title: string; category: string; published_at?: string | null; link?: string }
export type ClusterCase = { slug: string; title: string; center_categories?: string[] | null; representation_side?: string | null; sort_order?: number | null; lawyer_ids?: string[] | null; practice_area?: string | null; offense_types?: string[] | null }
export type ClusterLink = { href: string; title: string }

const main = MAIN_BLOG_CENTER_CATEGORIES.map(c => ({ path: c.href, label: c.label, category: c.key, author: c.author }))
const sub = BLOG_TOPIC_SUBCATEGORIES.map(c => ({
  path: c.href, label: c.label, category: c.key,
  // Keep the correct side of the matter: defense is Noh; sexual-crime victim representation is Lee.
  author: c.parentKey === '형사사건' ? '노채은 변호사' : VICTIM_BLOG_CENTER_CATEGORIES.find(v => v.href === c.href)?.author || c.author,
}))
export const topics: Topic[] = [...main, ...sub.filter(c => !main.some(m => m.path === c.path)), { path: '/defense/voice-phishing', label: '보이스피싱 연루', category: '보이스피싱', author: '노채은 변호사' }]
const alias: Record<string, string> = {
  '형사대응': '/defense', '성범죄': '/centers/sexual-crime', '재산범죄': '/centers/financial-fraud',
  '신체범죄': '/centers/physical-crime', '명예훼손': '/defense/defamation', '개인정보보호': '/centers/corporate',
  '부동산': '/centers/real-estate', '재산회복': '/collection/process', '재산회복 전담센터': '/collection/process',
  '채무구제': '/collection/process', '손해배상': '/centers/damages', '학교폭력': '/centers/school-violence',
}
const pathAlias: Record<string, string> = {
  '/centers/asset-recovery': '/collection/process', '/centers/property-crime': '/centers/financial-fraud',
  '/centers/privacy': '/centers/corporate', '/centers/lease-deposit': '/centers/real-estate',
  '/family': '/civil/divorce', '/real-estate': '/civil/real-estate', '/labor': '/civil/labor', '/inheritance': '/civil/inheritance',
}
export function normalizeCenterPath(path: string) {
  const clean = path.startsWith('/') ? path.replace(/\/$/, '') : '/centers/' + path
  return pathAlias[clean] || clean
}
export function topicForPath(path: string): Topic | undefined {
  const normalized = normalizeCenterPath(path)
  return topics.find(t => t.path === normalized) || topics.find(t => normalized.startsWith(t.path + '/') && t.path.startsWith('/centers/'))
}
export function topicForCategory(category: string): Topic | undefined {
  const exact = sub.find(t => t.category === category) || main.find(t => t.category === category)
  if (exact) return topicForPath(exact.path)
  const victim = VICTIM_BLOG_CENTER_CATEGORIES.find(t => t.key === category)
  return victim ? topicForPath(victim.href) : alias[category] ? topicForPath(alias[category]) : undefined
}
export function authorProfile(author: string): ClusterLink | undefined {
  if (author.includes('노채은')) return { title: '노채은 변호사 프로필', href: '/lawyers/roh-chaeeun' }
  if (author.includes('이유림')) return { title: '이유림 변호사 프로필', href: '/lawyers/lee-yurim' }
  if (author.includes('김주은')) return { title: '변호사 소개', href: '/lawyers' }
}
export function topicBlogHref(topic: Topic) { return legalDirectory(topic.path, topic.category) }
export function topicCasesHref(topic: Topic) { return '/cases?center=' + encodeURIComponent(topic.path) }
export function postLink(p: ClusterPost): ClusterLink { return { title: p.title, href: '/blog/' + encodeURIComponent(p.slug) } }
export function caseLink(c: ClusterCase): ClusterLink { return { title: c.title, href: '/cases/' + encodeURIComponent(c.slug) } }

const legacyLinks = caseLinks.cases as Record<string, string[]>
export function caseTopicPaths(c: ClusterCase): string[] {
  const stored = Array.isArray(c.center_categories) ? c.center_categories : []
  const paths = (stored.some(v => v.startsWith('/')) ? stored : [...stored, ...(legacyLinks[c.slug] || [])]).map(normalizeCenterPath)
  if (!paths.length && c.representation_side === 'defendant') paths.push('/defense', ...(c.offense_types?.includes('보이스피싱') ? ['/voice-phishing'] : []))
  if (!paths.length && c.representation_side === 'victim') {
    const area: Record<string,string> = { sexual_crime:'/centers/sexual-crime', digital_sex_crime:'/centers/sexual-crime', stalking:'/centers/physical-crime', physical_crime:'/centers/physical-crime', property_crime:'/centers/financial-fraud', real_estate:'/centers/real-estate', school_violence:'/centers/school-violence', damages:'/centers/damages' }
    paths.push(area[c.practice_area || ''] || '/centers')
  }
  return Array.from(new Set(paths.filter(p => !(c.representation_side === 'victim' && p.startsWith('/defense')) && !(c.representation_side === 'defendant' && p.startsWith('/centers')))))
}
export function caseMatchesTopic(c: ClusterCase, path: string) {
  if (path.startsWith('/defense') && c.representation_side === 'victim') return false
  if (path.startsWith('/centers') && c.representation_side === 'defendant') return false
  const routes = caseTopicPaths(c)
  return routes.some(p => p === path || p.startsWith(path + '/') || (path === '/defense/voice-phishing' && p.startsWith('/voice-phishing')) || (path === '/voice-phishing' && p === '/defense/voice-phishing'))
}
export function selectTopicPosts(topic: Topic, rows: ClusterPost[], excluded?: string, count = 6) {
  const keys = expandedPublicBlogCategories(topic.category) || [topic.category]
  function score(p: ClusterPost) {
    if (p.link) {
      const link = normalizeCenterPath(p.link)
      if (link === topic.path) return 4
      if (link.startsWith(topic.path + '/')) return 3
      if (topic.path === '/defense/voice-phishing' && link.startsWith('/voice-phishing')) return 3
      // Curated guides have a specific destination; don't use their broad legacy label for unrelated specialties.
      return 0
    }
    const match = topicForCategory(p.category)
    if (match?.path === topic.path) return 4
    if (match?.path.startsWith(topic.path + '/')) return 3
    if (keys.includes(p.category)) return 2
    return 0
  }
  const seen = new Set<string>()
  return rows.filter(p => p.slug && p.title && p.slug !== excluded && score(p) > 0)
    .sort((a,b) => score(b)-score(a) || (Date.parse(b.published_at || '') || 0)-(Date.parse(a.published_at || '') || 0))
    .filter(p => { if (seen.has(p.slug)) return false; seen.add(p.slug); return true }).slice(0,count).map(postLink)
}
export function selectTopicCases(topic: Topic, rows: ClusterCase[], excluded?: string, count = 4) {
  return rows.filter(c => c.slug && c.title && c.slug !== excluded && caseMatchesTopic(c,topic.path))
    .sort((a,b)=>(b.sort_order || 0)-(a.sort_order || 0)).slice(0,count).map(caseLink)
}
