import Link from '@/components/PublicLink'
import { type Topic, type ClusterLink, authorProfile, topicBlogHref, topicCasesHref, selectTopicCases, selectTopicPosts } from '@/lib/topic-clusters'
import { SELF_DEFENSE_CASE_SLUG, SELF_DEFENSE_CASE_TITLE, selfDefenseCaseHref } from '@/lib/original-cases'
import { getTopicCatalog } from '@/lib/topic-cluster-data'

type Props = { topics: Topic[]; excludeBlog?: string; excludeCase?: string; author?: string; caseLawyers?: string[] }
function LinkList({ title, links }: { title: string; links: ClusterLink[] }) {
  if (!links.length) return null
  return <div><h3 className="font-semibold text-[#1B3B2F] text-base mb-3">{title}</h3>
    <ul className="divide-y divide-[#1B3B2F]/10">{links.map(link => <li key={link.href}><Link className="block py-3 text-sm leading-6 text-[#263e30] hover:underline underline-offset-4 break-keep" href={link.href}>{link.title} <span aria-hidden="true">↗</span></Link></li>)}</ul></div>
}
export default async function TopicClusterLinks({ topics, excludeBlog, excludeCase, author, caseLawyers }: Props) {
  const unique = topics.filter((t,i) => topics.findIndex(x=>x.path===t.path)===i).slice(0,3)
  if (!unique.length) return null
  const catalog = await getTopicCatalog()
  const dedupe = (links: ClusterLink[]) => links.filter((l,i)=>links.findIndex(x=>x.href===l.href)===i).slice(0,6)
  const precise = unique.filter(t=>!unique.some(other=>other.path.startsWith(t.path+'/')))
  const posts = dedupe(precise.flatMap(t=>selectTopicPosts(t,catalog.posts,excludeBlog,4)))
  const selectedCases = precise.flatMap(t=>selectTopicCases(t,catalog.cases,excludeCase,3))
  const isAssaultGuide = excludeBlog === 'd09-self-defense-requirements' || excludeBlog === 'd09-mutual-assault-police-investigation'
  const showSelfDefense = excludeCase !== SELF_DEFENSE_CASE_SLUG && (isAssaultGuide || precise.some(t=>t.path === '/defense/assault'))
    && catalog.cases.some(c=>c.slug === SELF_DEFENSE_CASE_SLUG)
  const cases = dedupe(showSelfDefense ? [{ href: selfDefenseCaseHref, title: SELF_DEFENSE_CASE_TITLE }, ...selectedCases] : selectedCases)
  const profiles = caseLawyers !== undefined ? caseLawyers.map(authorProfile) : author ? [authorProfile(author)] : unique.map(t=>authorProfile(t.author))
  const profileLinks = dedupe(profiles.filter((p):p is ClusterLink=>!!p))
  return <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 border-t border-[#1B3B2F]/15" aria-label="관련 업무와 법률자료">
    <h2 className="text-2xl sm:text-3xl font-semibold text-[#1B3B2F] break-keep">관련 업무와 법률자료</h2>
    <div className="mt-5 flex flex-wrap gap-2">{unique.map(t=><Link className="px-4 py-2 text-sm border border-[#1B3B2F]/25 text-[#1B3B2F] rounded-full" key={t.path} href={t.path}>{t.label} 안내 ↗</Link>)}</div>
    <div className="grid gap-8 sm:grid-cols-2 mt-8"><LinkList title="관련 법률정보" links={posts}/><LinkList title="로앤이 실제 수행 사례" links={cases}/></div>
    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#1B3B2F]">{unique.map(t=><Link key={t.path+'-blog'} className="underline underline-offset-4" href={topicBlogHref(t)}>{t.label} 관련 글 전체 보기</Link>)}{unique.filter(t=>selectTopicCases(t,catalog.cases,undefined,1).length>0).map(t=><Link key={t.path+'-cases'} className="underline underline-offset-4" href={topicCasesHref(t)}>{t.label} 관련 사례 전체 보기</Link>)}{profileLinks.map(p=><Link key={p.href} className="underline underline-offset-4" href={p.href}>{p.title}</Link>)}</div>
    <Link href="/consultation" className="mt-7 inline-flex items-center bg-[#1B3B2F] px-5 py-3 rounded-full text-sm text-white">상담 예약 바로가기 <span aria-hidden="true">↗</span></Link>
  </section>
}
