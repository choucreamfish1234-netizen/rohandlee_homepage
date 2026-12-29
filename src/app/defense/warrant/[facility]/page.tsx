import type { Metadata } from 'next'
import Link from '@/components/PublicLink'
import { notFound } from 'next/navigation'
import { brandedTitle, SITE_URL } from '@/lib/page-metadata'
import { detentionRegions, detentionRegionHref, DETENTION_UPDATED } from '@/lib/detention-regions'
import { detentionGuides } from '@/lib/detention-guides'

export const dynamicParams = false
type Props = { params: Promise<{facility: string}> }
export function generateStaticParams() { return detentionRegions.map(r => ({facility:r.slug})) }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {facility} = await params
  const r = detentionRegions.find(region=>region.slug===facility)
  if (!r) return {}
  const url = SITE_URL + detentionRegionHref(r.slug)
  const title = brandedTitle(r.name+' 변호사·변호인접견 | 구속 대응·'+r.area+' 유치장')
  const description = r.name+' 위치와 접견 예약, '+r.area+' 경찰서 유치장 확인, 긴급체포·구속영장실질심사·구속적부심 및 보석 상담. 로앤이 노채은 대표변호사 형사 피의자 대응 안내.'
  return {title:{absolute:title},description,alternates:{canonical:url},robots:{index:true,follow:true},openGraph:{type:'website',title,description,url,siteName:'법률사무소 로앤이',locale:'ko_KR',images:[SITE_URL+'/og-image.png']},twitter:{card:'summary_large_image',title,description,images:[SITE_URL+'/og-image.png']}}
}
export default async function Page({params}: Props) {
  const {facility}=await params
  const r=detentionRegions.find(region=>region.slug===facility)
  if(!r) notFound()
  const url=SITE_URL+detentionRegionHref(r.slug)
  const rank=(slug:string)=>slug===r.visitGuideSlug?0:slug===r.policeTopic?1:2
  const guides=detentionGuides.filter(g=>g.city===r.name).sort((a,b)=>rank(a.slug)-rank(b.slug))
  const reservation=guides.find(g=>g.slug===r.visitGuideSlug)
  const faqs=[...r.faq,{q:r.name+' 변호인접견 상담 비용과 일정은 어떻게 확인하나요?',a:'실제 수용기관·수용 여부, 사건의 진행 단계, 상담·접견 장소와 법률 조력 범위를 먼저 확인합니다. 구체적인 접견 일정과 비용은 사건 내용 및 의뢰 범위에 따라 협의하며 즉시 접견이나 특정 결과를 보장하지 않습니다.'},{q:r.name+' 변호인접견은 가족이 신청하는 일반접견과 다른가요?',a:'네. 변호인접견은 형사소송법 제34조에 따른 법률 조력의 절차입니다. 가족 일반접견은 법무부 예약 안내와 시설 운영 조건에 따릅니다. 변호인 도움을 받기 위해 반드시 일반접견을 먼저 할 필요는 없습니다.'},{q:'구속영장이 청구되었거나 이미 구속됐다면 어떤 절차를 검토하나요?',a:'구속 전 피의자심문, 수사 중 체포·구속적부심, 기소 후 보석은 각기 다른 요건과 절차가 있습니다. 영장 청구 여부, 기소 여부와 심문·재판 기일을 확인하고 기록에 맞게 검토해야 합니다.'}]
  const schema=[
    {'@context':'https://schema.org','@type':'WebPage','@id':url,name:r.name+' 변호인접견·구속 대응',description:r.note,dateModified:DETENTION_UPDATED,inLanguage:'ko-KR',isPartOf:{'@id':SITE_URL+'/#website'},publisher:{'@type':'Organization',name:'법률사무소 로앤이',url:SITE_URL},about:{'@type':'Service',name:r.name+' 및 인근 경찰서 유치장 형사 피의자 대응',provider:{'@id':SITE_URL+'/#legalservice'},areaServed:r.area}},
    {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['홈',SITE_URL],['형사사건',SITE_URL+'/defense'],['구속영장·긴급체포',SITE_URL+'/defense/warrant'],[r.name,url]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))},
    {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
  ]
  return <article className="bg-[#f7f7f2] text-[#243d31]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-12">
      <nav aria-label="현재 위치" className="text-xs sm:text-sm leading-6 text-[#5b6b5d]"><Link href="/">홈</Link> / <Link href="/defense">형사사건</Link> / <Link href="/defense/warrant">구속영장·긴급체포</Link></nav>
      <p className="mt-8 text-sm text-[#566a59]">{r.area} · 형사 피의자 대응</p>
      <h1 className="mt-3 text-3xl sm:text-5xl font-semibold leading-tight tracking-tight break-keep">{r.name} 변호사 상담<br/>변호인접견·구속 대응</h1>
      <p className="mt-5 text-base sm:text-lg leading-8 max-w-3xl break-keep">{r.note}</p>
      <div className="flex flex-col sm:flex-row gap-3 mt-6"><Link href="/consultation" className="bg-[#1b3b2f] text-white rounded-full px-6 py-3.5 text-center font-medium">상담 예약 바로가기 ↗</Link><Link href="/lawyers/roh-chaeeun" className="border border-[#1b3b2f]/40 rounded-full px-6 py-3.5 text-center">노채은 대표변호사 소개 ↗</Link></div>
      {reservation && <div className="mt-5 border border-[#bdc9bc] bg-white/70 p-4 leading-7"><p className="text-sm">가족의 일반 면회를 신청하려는 경우 법무부 예약 안내와 실제 접견 회차를 확인하세요. 변호사 상담과 별개입니다.</p><Link className="inline-block mt-2 font-semibold underline underline-offset-4" href={'/blog/'+reservation.slug}>{reservation.title} ↗</Link></div>}
      <nav aria-label="페이지 목차" className="flex flex-wrap gap-2 mt-8 text-sm">{[['facility','기관 정보'],['police','경찰서 유치장'],['procedure','구속 대응'],['guides','관련 법률정보'],['faq','자주 묻는 질문']].map(([id,label])=><a key={id} href={'#'+id} className="border border-[#becabc] px-3 py-2">{label}</a>)}</nav>
      <div className="mt-10 grid md:grid-cols-[1fr_1.2fr] gap-5">
        <section id="facility" className="border border-[#bdc9bc] bg-white/70 p-5 sm:p-7 scroll-mt-24"><h2 className="text-xl font-semibold">{r.name} 공식 기관 정보</h2><dl className="mt-5 space-y-4 text-sm leading-7"><div><dt className="text-[#627060]">주소</dt><dd className="font-medium">{r.address}</dd></div><div><dt className="text-[#627060]">기관 대표번호</dt><dd><a href={'tel:'+r.phone.replaceAll('-','')} className="underline">{r.phone}</a></dd></div><div><dt className="text-[#627060]">일반접견 예약 안내</dt><dd><a href="https://minwon.moj.go.kr/minwon/1996/subview.do" className="underline" target="_blank" rel="noopener noreferrer">법무부 온라인민원서비스 ↗</a> · 교정민원콜센터 1363</dd></div></dl><a href={r.institution} target="_blank" rel="noopener noreferrer" className="mt-5 block text-sm underline">공식 기관안내 ↗</a><p className="mt-3 text-xs text-[#627060] leading-5">주소·전화는 교정본부 기관 안내 기준입니다. 기관 운영과 접견 가능 여부는 신청 전에 확인하세요.</p></section>
        <section id="police" className="bg-[#e7ece3] p-5 sm:p-7 scroll-mt-24"><h2 className="text-xl font-semibold break-keep">{r.area} 경찰서 유치장 확인</h2><p className="mt-3 text-sm leading-7">{r.local}</p><ul className="mt-4 flex flex-wrap gap-2">{r.police.map(p=><li key={p} className="border border-[#aebfac] bg-[#f7f7f2] px-3 py-2 text-sm">{p}</li>)}</ul><p className="mt-4 text-xs leading-6 text-[#4c6452]">위 목록은 인근 경찰관서이며 유치장 운영 여부나 구치소 이송 관할을 확정하는 목록이 아닙니다. 실제 유치 장소는 담당 수사기관을 통해 확인하세요.</p><a className="text-sm underline mt-3 inline-block" href={r.policeSource} target="_blank" rel="noopener noreferrer">{r.policeLabel} ↗</a><Link href={'/blog/'+r.policeTopic} className="block mt-4 font-medium underline underline-offset-4">이 지역 경찰서 유치장 접견·체포 안내 자세히 보기 ↗</Link></section>
      </div>
      <section id="procedure" className="mt-12 scroll-mt-24"><h2 className="text-2xl sm:text-3xl font-semibold">체포부터 구속 이후까지, 단계별 대응</h2><div className="mt-5 grid sm:grid-cols-2 gap-3">{[
        ['체포 직후','현 위치와 체포 시각, 혐의, 수사 담당자, 조사 여부를 확인합니다. 영장에 의한 체포 또는 긴급체포 후 계속 구속하려면 체포 시점부터 48시간 내 구속영장 청구가 필요합니다(형사소송법 제200조의2·제200조의4).'],
        ['구속영장실질심사','법원 심문 기일을 확인하고 혐의 및 구속 사유에 관한 자료를 구분합니다. 구속 판단에는 주거, 도망·증거인멸 우려 등 구체적인 사건의 사정이 고려됩니다(제70조·제201조·제201조의2).'],
        ['구속 후 변호인접견','현재 수용기관·수용 여부·사건 진행 단계에 맞춰 변호인접견을 준비합니다. 변호인 또는 변호인이 되려는 자의 접견권은 형사소송법 제34조에서 규정합니다. 일반접견과는 별도의 절차입니다.'],
        ['구속적부심·보석 검토','체포·구속된 피의자는 적부심사를 청구할 수 있으며, 공소제기 후 구속된 피고인은 보석을 검토할 수 있습니다. 청구의 적법성과 필요성, 구체적 석방 조건을 확인합니다.'],
      ].map(([title,copy])=><div key={title} className="border-t border-[#bdc9bc] py-5"><h3 className="font-semibold text-lg">{title}</h3><p className="mt-3 leading-7 text-sm sm:text-base">{copy}</p></div>)}</div><Link href="/defense/warrant" className="text-sm underline">구속영장·긴급체포 절차 자세히 보기 ↗</Link></section>
      <section className="mt-10 p-6 sm:p-8 bg-[#183a2c] text-white"><h2 className="text-xl sm:text-2xl font-semibold">가족이 상담 전에 준비할 자료</h2><ul className="mt-4 space-y-2 text-sm leading-6 list-disc pl-5"><li>체포·구속 통지, 사건번호, 담당 수사기관 및 실제 유치·수용 장소</li><li>조사·영장실질심사·재판 일정과 확인된 혐의</li><li>주거·직업·부양관계 등 객관적 자료, 전달이 필요한 건강 정보</li><li>원본 증거와 기록: 임의 삭제·편집 또는 관련자 진술 조율을 피하세요.</li></ul><Link href="/consultation" className="inline-block mt-5 px-5 py-3 bg-[#f7f7f2] text-[#183a2c] rounded-full font-medium">상담 예약 바로가기 ↗</Link></section>
      <section id="guides" className="mt-12 scroll-mt-24"><h2 className="text-2xl sm:text-3xl font-semibold">{r.name} 관련 법률정보</h2><ul className="divide-y divide-[#cdd6ca] mt-4">{guides.map(g=><li key={g.slug}><Link href={'/blog/'+g.slug} className="block py-4 hover:underline"><h3 className="font-medium text-base sm:text-lg break-keep">{g.title} ↗</h3><p className="text-sm mt-2 leading-6 text-[#526650]">{g.excerpt}</p></Link></li>)}</ul></section>
      <section id="faq" className="mt-12 scroll-mt-24"><h2 className="text-2xl sm:text-3xl font-semibold">자주 묻는 질문</h2><div className="mt-5 divide-y divide-[#cdd6ca]">{faqs.map(f=><details key={f.q} className="py-4"><summary className="font-medium cursor-pointer leading-7">{f.q}</summary><p className="mt-3 text-sm sm:text-base leading-7">{f.a}</p></details>)}</div></section>
      <aside className="mt-10 pt-5 border-t border-[#cdd6ca] text-sm leading-7 text-[#526650]"><h2 className="font-semibold">공식 근거와 확인일</h2><ul className="mt-2"><li><a className="underline" href="https://www.corrections.go.kr/corrections/1125/subview.do" target="_blank" rel="noopener noreferrer">교정본부 전국교정기관 안내</a></li><li><a className="underline" href="https://www.law.go.kr/법령/형사소송법" target="_blank" rel="noopener noreferrer">국가법령정보센터 형사소송법</a></li><li><a className="underline" href="https://minwon.moj.go.kr/minwon/1996/subview.do" target="_blank" rel="noopener noreferrer">법무부 일반접견 예약 안내</a></li></ul><p className="mt-3">기관 안내 확인: {DETENTION_UPDATED}. 일반 법률정보이며, 사건별 결과와 접견 가능 여부를 보장하지 않습니다. 로앤이는 위 교정기관·경찰관서와 별개의 법률사무소입니다.</p></aside>
      <section className="mt-10"><h2 className="text-xl font-semibold">다른 구치소·유치장 안내</h2><div className="mt-3 flex flex-wrap gap-2">{detentionRegions.filter(other=>other.slug!==r.slug).map(other=><Link className="border border-[#bdc9bc] px-4 py-3 text-sm" key={other.slug} href={detentionRegionHref(other.slug)}>{other.name} ↗</Link>)}<Link href="/blog/detention-family-guides" className="border border-[#bdc9bc] px-4 py-3 text-sm">구속 가족 안내 전체 ↗</Link></div></section>
    </div>
  </article>
}
