import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageSeo } from '@/lib/seo'
import Breadcrumb from '@/components/Breadcrumb'
import { JsonLd } from '@/components/practice/shared'
import CasesList from './CasesList'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { normalizeOriginalCases } from '@/lib/original-cases'
import { withAssignedCaseImage } from '@/lib/case-image'
import type { SuccessCase } from '@/lib/cases'
import { topicForPath, caseMatchesTopic } from '@/lib/topic-clusters'

export const revalidate = 3600
export async function generateMetadata(): Promise<Metadata> {
  return getPageSeo('/cases', {
    title: '실제 수행 성공사례 | 형사·민사·피해자 대리',
    description: '법률사무소 로앤이의 실제 공개 수행 사례. 보이스피싱 불송치·불기소, 성범죄 피해자 대리, 전세보증금 회수, 폭행 정당방위, 퇴직금, 학교폭력 등 사건별 대응과 절차 결과를 확인하세요.',
  })
}

export default async function Page({searchParams}: {searchParams: Promise<{center?: string}>}) {
  const {center} = await searchParams
  const selectedTopic = typeof center === 'string' ? topicForPath(center) : undefined
  let records: SuccessCase[] = []
  try {
    const { data } = await supabaseAdmin.from('success_cases').select('*').eq('published',true).order('sort_order',{ascending:true})
    if (data) records = normalizeOriginalCases(data).map(withAssignedCaseImage)
  } catch { /* The public list can recover on the client. */ }
  const itemList = {'@context':'https://schema.org','@type':'ItemList',name:'법률사무소 로앤이 실제 수행 사례',itemListElement:(selectedTopic ? records.filter(c=>caseMatchesTopic(c,selectedTopic.path)) : records).map((c,i)=>({'@type':'ListItem',position:i+1,name:c.title,url:'https://lawfirmrohandlee.com/cases/'+encodeURIComponent(c.slug)}))}
  return <>
    <JsonLd data={itemList} />
    <Breadcrumb items={[{name:'홈',href:'/'},{name:'성공사례'}]} />
    <section className="records-hero bg-[#F6F2EA] pt-10 sm:pt-16 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7"><p className="eyebrow">CASE RECORDS</p><h1 className="mt-6 font-serif text-4xl sm:text-6xl font-semibold text-[#1C1C1A] tracking-tight">결과에 이르는<br/>과정.</h1></div>
        <div className="lg:col-span-5"><p className="text-sm sm:text-base text-[#1C1C1A]/65 leading-relaxed">실제 공개 사건 기록에서 확인할 수 있는 쟁점과 대응, 절차 결과를 정리했습니다. 사건별 결과는 사실관계와 입증자료에 따라 다릅니다.</p></div>
      </div>
    </section>
    <CasesList initialCases={records} initialCenter={selectedTopic?.path} />
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 border-t border-[#1B3B2F]/15"><h2 className="text-2xl font-serif font-semibold text-[#1B3B2F]">공개 판례와 사건 대응 가이드</h2><p className="mt-3 text-sm leading-relaxed">공식 판례 분석과 일반 법률 안내는 실제 수임 사례와 구분하여 제공합니다.</p><Link className="mt-4 inline-block font-semibold underline underline-offset-4 text-[#1B3B2F]" href="/case-guides">판례·사건 대응 가이드 전체 보기 ↗</Link></section>
  </>
}
