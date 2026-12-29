import { legalDirectory } from '@/lib/legal-directory.mjs'
import type { Metadata } from 'next'
import Link from '@/components/PublicLink'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/Breadcrumb'
import { CASE_GUIDE_DATE, SITE, caseGuides, centerLabel, guideLabel, guideHref, guideDisclosure } from '@/lib/case-guides'

export const dynamicParams = false
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return caseGuides.map(g => ({slug: g.slug})) }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const g = caseGuides.find(x => x.slug === slug)
  if (!g) return {title: '안내를 찾을 수 없습니다', robots: {index: false, follow: false}}
  const title = g.title + ' | 법률사무소 로앤이'
  const description = g.summary + ' ' + (g.kind === 'precedent' ? '공개 판례 분석.' : '법령에 근거한 일반 대응 안내.')
  const url = SITE + guideHref(g)
  return {title: {absolute: title}, description, alternates: {canonical: url}, robots: {index:true,follow:true},
    authors: [{name:'법률사무소 로앤이',url:SITE}],
    openGraph:{title,description,url,type:'article',locale:'ko_KR',siteName:'법률사무소 로앤이', publishedTime: CASE_GUIDE_DATE, images:[SITE+'/og-image.png']},
    twitter:{card:'summary_large_image',title,description,images:[SITE+'/og-image.png']}}
}
export default async function Page({params}: Props) {
  const {slug} = await params
  const g = caseGuides.find(x => x.slug === slug)
  if (!g) notFound()
  const url = SITE + guideHref(g)
  const related = caseGuides.filter(x => x.slug !== g.slug && x.centers.some(c => g.centers.includes(c))).slice(0,4)
  const jsonLd = {'@context':'https://schema.org','@graph':[
    {'@type':'Article','@id':url+'#article',headline:g.title,description:g.summary,author:{'@type':'Organization',name:'법률사무소 로앤이',url:SITE},
      publisher:{'@type':'Organization',name:'법률사무소 로앤이',url:SITE}, image:SITE+'/og-image.png', datePublished:CASE_GUIDE_DATE,dateModified:CASE_GUIDE_DATE,
      articleSection:guideLabel(g),mainEntityOfPage:url,inLanguage:'ko',isAccessibleForFree:true,citation:g.sources.map(s=>s.url),about:g.centers.map(c=>({'@type':'Thing',name:centerLabel(c)}))},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'홈',item:SITE},{'@type':'ListItem',position:2,name:'판례·사건 대응 가이드',item:SITE+'/case-guides'},{'@type':'ListItem',position:3,name:g.title,item:url}]},
    {'@type':'FAQPage',mainEntity:g.faq.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
  ]}
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,'\\u003c')}} />
    <Breadcrumb items={[{name:'홈',href:'/'},{name:'판례·사건 대응 가이드',href:'/case-guides'},{name:g.title}]} />
    <article className="bg-white">
      <header className="bg-[#F6F2EA] py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-semibold text-[#1B3B2F]">{guideLabel(g)}</p>
          <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold leading-tight tracking-tight text-[#1C1C1A]">{g.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-[#1C1C1A]/75">{g.summary}</p>
          <p className="mt-5 text-sm text-[#52634c]">작성: 법률사무소 로앤이 · <time dateTime={CASE_GUIDE_DATE}>{CASE_GUIDE_DATE}</time></p>
          <p className="mt-5 border-l-4 border-[#1B3B2F] bg-white/70 p-4 text-sm leading-relaxed">{guideDisclosure(g)} 사건별 사실관계와 적용 법령에 따라 판단은 달라질 수 있습니다.</p>
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 space-y-9">
        {g.sections.map(s=><section key={s.heading}><h2 className="font-serif font-semibold text-2xl text-[#1B3B2F]">{s.heading}</h2><p className="mt-4 text-base leading-8 text-[#1C1C1A]/85">{s.text}</p></section>)}
        <section><h2 className="font-serif font-semibold text-2xl text-[#1B3B2F]">자주 묻는 질문</h2>{g.faq.map(f=><div key={f.q} className="border-b border-[#1B3B2F]/15 py-5"><h3 className="font-semibold text-lg leading-relaxed">{f.q}</h3><p className="mt-2 leading-7 text-[#1C1C1A]/80">{f.a}</p></div>)}</section>
        <section><h2 className="font-serif font-semibold text-2xl text-[#1B3B2F]">공식 참고 자료</h2><ul className="mt-4 space-y-3">{g.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-[#1B3B2F] break-words">{s.label}</a></li>)}</ul><p className="mt-3 text-sm text-[#52634c]">법령과 제도는 변경될 수 있으므로 실제 적용 시점의 규정을 확인하세요.</p></section>
        <section className="border-t border-[#1B3B2F]/20 pt-6"><h2 className="font-serif font-semibold text-xl">관련 전문센터</h2><ul className="mt-3 space-y-3">{g.centers.map(c=><li key={c}><Link className="underline underline-offset-4 text-[#1B3B2F]" href={c}>{centerLabel(c)} 안내 ↗</Link></li>)}</ul></section>
        <section className="border-t border-[#1B3B2F]/20 pt-6"><h2 className="font-serif font-semibold text-xl">관련 법률정보과 사례</h2><ul className="mt-3 space-y-3">{g.related.map(([label,href])=><li key={href}><Link href={href} className="text-[#1B3B2F] underline underline-offset-4">{label} ↗</Link></li>)}{related.map(x=><li key={x.slug}><Link href={guideHref(x)} className="text-[#1B3B2F] underline underline-offset-4">{x.title} ↗</Link></li>)}<li><Link href={legalDirectory(g.centers[0])} className="text-[#1B3B2F] underline underline-offset-4">센터별 법률정보 보기 ↗</Link></li><li><Link href="/cases" className="text-[#1B3B2F] underline underline-offset-4">로앤이의 실제 공개 사건 기록 ↗</Link></li></ul></section>
        <div className="bg-[#1B3B2F] text-white rounded-xl p-6 sm:p-8"><h2 className="text-xl font-semibold">내 사건에서 필요한 대응을 확인하세요.</h2><p className="my-4 text-sm leading-relaxed">구체적인 사실관계와 증거에 따라 판단은 다를 수 있습니다.</p><a href="https://www.latpeed.com/products/vy4Pu" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-[#1B3B2F] rounded-full font-semibold px-6 py-3">상담 예약 바로가기 ↗</a></div>
      </div>
    </article>
  </>
}
