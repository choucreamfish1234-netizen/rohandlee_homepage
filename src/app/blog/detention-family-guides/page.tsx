import { legalDirectory } from '@/lib/legal-directory.mjs'
import { getCuratedMetadata } from '@/lib/page-metadata'
import Link from '@/components/PublicLink'
import type { Metadata } from 'next'
import { detentionGuides } from '@/lib/detention-guides'
import { detentionRegions, detentionRegionHref } from '@/lib/detention-regions'
import DetentionRegionLinks from '@/components/DetentionRegionLinks'

export const metadata: Metadata = getCuratedMetadata('/blog/detention-family-guides')!
export default function Page() {
  return <section className="bg-[#f7f7f2] text-[#294332] py-10 sm:py-20 px-5"><div className="max-w-5xl mx-auto">
    <nav aria-label="현재 위치" className="text-sm"><Link href="/defense/warrant">구속영장·긴급체포 대응</Link> / <Link href={legalDirectory('/defense')}>법률정보</Link></nav>
    <h1 className="mt-8 text-3xl sm:text-5xl leading-snug tracking-tight font-semibold break-keep">구치소 접견·유치장 대응.<br/>가족을 위한 법률정보.</h1>
    <p className="mt-5 text-base sm:text-lg leading-8 max-w-3xl">인천·서울·수원·서울동부구치소와 각 지역 인근 경찰서의 유치 장소 확인, 접견과 생활 지원, 사건 대응 준비를 {detentionGuides.length}개의 질문으로 정리했습니다. 형사 피의자 대응 담당 노채은 대표변호사.</p>
    <div className="mt-7"><DetentionRegionLinks compact/></div>
    <nav aria-label="지역별 글 바로가기" className="flex flex-wrap gap-2 mt-6">{detentionRegions.map(r=><a key={r.slug} href={'#facility-'+r.slug} className="border border-[#adbeaa] px-4 py-2 rounded-full text-sm">{r.name} 글 ↓</a>)}</nav>
    {detentionRegions.map(r=>{const guides=detentionGuides.filter(g=>g.city===r.name).sort((a,b)=>Number(b.slug===r.visitGuideSlug)-Number(a.slug===r.visitGuideSlug));return <section key={r.slug} id={'facility-'+r.slug} className="mt-12 scroll-mt-24"><div className="flex items-center justify-between flex-wrap gap-3 pb-5 border-b border-[#c3cdbf]"><h2 className="text-2xl sm:text-3xl font-semibold">{r.name} <span className="text-sm font-normal ml-2">{guides.length}편</span></h2><Link className="text-sm underline underline-offset-4" href={detentionRegionHref(r.slug)}>구속·접견 전담 안내 ↗</Link></div><ol className="divide-y divide-[#d8ded3]">{guides.map(g=><li key={g.slug}><Link href={'/blog/'+g.slug} className="block py-5 group"><h3 className="text-lg leading-7 font-medium group-hover:underline">{g.title}</h3><p className="text-sm leading-7 text-[#52664f] mt-2">{g.excerpt}</p></Link></li>)}</ol></section>})}
  </div></section>
}
