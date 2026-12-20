import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import { SITE, caseGuides, guideHref, guideLabel } from '@/lib/case-guides'
const title = '공개 판례·사건 대응 가이드 | 법률사무소 로앤이'
const description = '공개 판례와 공식 법령을 바탕으로 사건별 법적 쟁점, 대응 순서, 필요한 자료를 정리한 법률 안내입니다. 로앤이의 실제 성공사례와 구분해 안내합니다.'
export const metadata: Metadata = {title:{absolute:title},description,alternates:{canonical:SITE+'/case-guides'},openGraph:{title,description,url:SITE+'/case-guides',type:'website'}}
export default function Page(){
  const itemList = {'@context':'https://schema.org','@type':'ItemList',name:'공개 판례·사건 대응 가이드',itemListElement:caseGuides.map((g,i)=>({'@type':'ListItem',position:i+1,name:g.title,url:SITE+guideHref(g)}))}
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(itemList).replace(/</g,'\\u003c')}} />
    <Breadcrumb items={[{name:'홈',href:'/'},{name:'판례·사건 대응 가이드'}]}/>
    <section className="bg-[#F6F2EA] py-12 sm:py-20"><div className="max-w-6xl mx-auto px-5 sm:px-8"><h1 className="font-serif font-semibold text-4xl sm:text-5xl text-[#1B3B2F]">공개 판례와 사건 대응 가이드</h1><p className="mt-6 max-w-3xl leading-7 text-[#1C1C1A]/75">{description}</p><Link className="mt-5 inline-block text-[#1B3B2F] underline underline-offset-4" href="/cases">실제 사건 기록 보기 ↗</Link></div></section>
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">{caseGuides.map(g=><Link className="block border-t border-[#1B3B2F]/40 pt-5 pb-4 hover:text-[#45664b]" key={g.slug} href={guideHref(g)}><p className="text-xs font-semibold text-[#52634c]">{guideLabel(g)}</p><h2 className="text-xl font-serif font-semibold leading-relaxed mt-3">{g.title}</h2><p className="text-sm leading-7 mt-3 text-[#1C1C1A]/70">{g.summary}</p><span className="text-sm mt-4 inline-block text-[#1B3B2F] underline underline-offset-4">자세히 보기 ↗</span></Link>)}</section>
  </>
}
