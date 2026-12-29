import { legalDirectory } from '@/lib/legal-directory.mjs'
import { firmEntity, lawyerReference } from '@/lib/lawyer-identity'
import GuideConsultationButton from './GuideConsultationButton'
import Link from '@/components/PublicLink'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { detentionGuides, GUIDE_BASE, type DetentionGuide } from '@/lib/detention-guides'
import { detentionRegionForCity, detentionRegionHref } from '@/lib/detention-regions'

export default function DetentionGuideArticle({ guide }: { guide: DetentionGuide }) {
  const related = detentionGuides.filter(g => g.city === guide.city && g.slug !== guide.slug)
  const region = detentionRegionForCity(guide.city)
  const reservation = region && detentionGuides.find(g => g.slug === region.visitGuideSlug)
  const isReservation = reservation?.slug === guide.slug
  const url = `${GUIDE_BASE}/blog/${guide.slug}`
  const schema = {
    '@context': 'https://schema.org', '@type': 'Article', headline: guide.title,
    description: guide.excerpt, datePublished: guide.publishedAt, dateModified: guide.updatedAt,
    author: firmEntity(),
    publisher: firmEntity(),
    mentions: lawyerReference('노채은'),
    mainEntityOfPage: url, inLanguage: 'ko-KR', image: `${GUIDE_BASE}${guide.cover}`,
    citation: guide.sources.map(s => s.url),
  }
  return <article className="bg-[#f7f7f2] text-[#263c30] px-5 py-12 sm:py-20">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    {guide.faq.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:guide.faq.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}).replace(/</g, '\\u003c') }} />}
    <div className="max-w-3xl mx-auto">
      <nav aria-label="현재 위치" className="text-sm text-[#526559] mb-10"><Link href="/">홈</Link> / <Link href={legalDirectory('/defense')}>법률정보</Link> / <Link href="/blog/detention-family-guides">구속 가족 안내</Link></nav>
      <p className="text-sm tracking-widest mb-4">{guide.city} · 가족을 위한 안내</p>
      <h1 className="text-[2rem] sm:text-5xl font-semibold leading-[1.35] tracking-tight break-keep">{guide.title}</h1>
      <p className="mt-6 text-lg leading-8 text-[#46594d]">{guide.excerpt}</p>
      <p className="text-sm text-[#59695d] mt-6">발행: 법률사무소 로앤이 · 발행 담당 <Link className="underline" href="/lawyers/roh-chaeeun">노채은 대표변호사</Link> · <time dateTime={guide.publishedAt}>{guide.publishedAt.slice(0,10)}</time>{guide.updatedAt !== guide.publishedAt && <> · 수정 <time dateTime={guide.updatedAt}>{guide.updatedAt.slice(0,10)}</time></>}</p>
      {isReservation && region && <section className="mt-6 border border-[#afc1ae] p-5 bg-white/80">
        <h2 className="font-semibold text-lg mb-3">{region.name} 일반접견 예약 바로가기</h2>
        <p className="text-sm leading-7">{region.address} · 기관 대표번호 <a className="underline" href={'tel:'+region.phone.replaceAll('-','')}>{region.phone}</a></p>
        <p className="text-sm leading-7">일반접견 접수: 평일 08:30~16:00 · 실제 접견 시간은 예약 회차 확인</p>
        <div className="flex flex-col sm:flex-row gap-2 mt-4"><a className="bg-[#1b3b2f] text-white py-3 px-4 rounded-full text-center font-medium" href="https://minwon.moj.go.kr/minwon/1996/subview.do" target="_blank" rel="noopener noreferrer">법무부 일반접견 공식 예약 안내 ↗</a><a href="tel:1363" className="border border-[#afc1ae] rounded-full py-3 px-4 text-center">교정민원콜센터 1363</a></div>
        <p className="mt-3 text-xs leading-6">기관 일반접견 예약과 로앤이의 변호사 상담 예약은 별개입니다.</p>
      </section>}
      {reservation && !isReservation && <Link href={'/blog/'+reservation.slug} className="block mt-5 border border-[#afc1ae] p-4 font-medium bg-white/70">{reservation.title} ↗</Link>}
      {region && <Link href={detentionRegionHref(region.slug)} className="block mt-5 border border-[#afc1ae] p-4 font-medium bg-white/70">{region.name} 변호사 상담·변호인접견·구속 대응 바로가기 ↗</Link>}
      <img src={guide.cover} alt={`${guide.city} 가족 안내: ${guide.title}`} width="1200" height="630" className="w-full h-auto my-10" />
      <div className="prose prose-lg max-w-none prose-headings:text-[#263c30] prose-headings:tracking-tight prose-h2:text-2xl prose-h2:mt-12 prose-p:leading-[1.9] prose-li:leading-[1.9] prose-strong:text-[#183b29] text-[#384c40] break-keep">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
          h1: ({ children }) => typeof children === 'string' && children.replace(/\s+/g, ' ').trim() === guide.title.replace(/\s+/g, ' ').trim()
            ? null : <h2>{children}</h2>,
        }}>{guide.body}</ReactMarkdown>
      </div>
      {guide.faq.length > 0 && <section className="mt-12" aria-label="자주 묻는 질문"><h2 className="text-2xl font-semibold mb-4">{guide.city} 접견예약 자주 묻는 질문</h2><div className="divide-y divide-[#cdd6ca]">{guide.faq.map(f=><div key={f.q} className="py-5"><h3 className="font-semibold text-lg leading-7">{f.q}</h3><p className="mt-3 leading-7 text-[#46594d]">{f.a}</p></div>)}</div></section>}
      <aside className="mt-12 border-t border-[#ced6cc] pt-8 text-sm leading-7 text-[#526559]">
        <h2 className="font-semibold text-base mb-3">공식 자료와 확인 기준</h2>
        <ul>{guide.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s.label} ↗</a></li>)}</ul>
        <p className="mt-4">{guide.updatedAt.slice(0,10)} 기준의 공식 안내를 바탕으로 정리했습니다. 운영 조건은 변경될 수 있으므로 방문·신청 전 기관의 최신 안내를 확인하세요. 사건별 법률 판단은 구체적인 기록과 상황에 따라 달라집니다.</p>
      </aside>
      <section className="my-12 bg-[#253f31] p-7 sm:p-10 text-[#f7f7f2]">
        <h2 className="text-2xl font-medium">가족의 상황을 함께 정리하겠습니다.</h2>
        <p className="mt-4 leading-7">현재 수용기관과 사건 단계, 예정된 조사·재판 일정을 알려주세요.</p>
        <GuideConsultationButton />
      </section>
      <section aria-label="함께 읽을 글"><h2 className="text-2xl mb-5">{guide.city} 관련 안내</h2><ul className="divide-y divide-[#d7ded3]">{related.slice(0, 4).map(g => <li key={g.slug}><Link href={`/blog/${g.slug}`} className="block py-4 leading-7">{g.title} ↗</Link></li>)}</ul><Link href="/blog/detention-family-guides" className="inline-block mt-6 underline underline-offset-4">네 구치소·인근 유치장 안내 모두 보기</Link></section>
    </div>
  </article>
}
