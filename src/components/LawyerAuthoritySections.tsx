import Link from '@/components/PublicLink'
import { type getLawyerAuthority } from '@/lib/lawyer-authority-data'
import { commonBook, codingBook, womanChosunInterview } from '@/lib/lawyer-identity'
import { caseResult, casePath } from '@/lib/case-aeo'
import type { SuccessCase } from '@/lib/cases'

type Authority = Awaited<ReturnType<typeof getLawyerAuthority>>
function Cases({records}: {records:SuccessCase[]}) {
  return <div className="grid gap-3 sm:grid-cols-2">{records.map(c=><Link key={c.slug} href={casePath(c)} className="bg-white border border-[#1B3B2F]/15 rounded-lg p-5 hover:border-[#1B3B2F]/50">
    <p className="text-xs text-[#536b5c] font-medium mb-2">{c.tag} · {c.representation_side==='defendant'?'피의자·피고인 대응':c.representation_side==='victim'?'피해자·권리 구제':'실제 수행 사례'}</p>
    <h3 className="font-semibold text-[#1B3B2F] leading-7 break-keep">{c.title}</h3>
    {caseResult(c) && <p className="mt-2 text-sm leading-6 text-gray-600">{caseResult(c)}</p>}
  </Link>)}</div>
}
function Posts({posts}:{posts:Authority['articles']}) {
  return <ul className="divide-y divide-[#1B3B2F]/10">{posts.map(p=><li key={p.slug}><Link className="block py-4 hover:underline underline-offset-4" href={'/blog/'+encodeURIComponent(p.slug)}>
    <span className="text-xs text-gray-500">{p.category}{p.published_at ? ' · '+p.published_at.slice(0,10):''}</span>
    <span className="block text-[#1B3B2F] font-medium mt-1 leading-6">{p.title}</span>
  </Link></li>)}</ul>
}
export default function LawyerAuthoritySections({ data }: { data:Authority }) {
  const l=data.lawyer
  return <section aria-label={l.name+' 변호사 업무 및 공개 활동'} className="bg-[#f7f8f5] py-14 sm:py-20 border-y border-[#1B3B2F]/10">
    <div className="max-w-4xl mx-auto px-6 space-y-12">
      <section>
        <h2 className="text-2xl font-semibold text-[#1B3B2F] mb-4">{l.name} 대표변호사 담당 업무</h2>
        <p className="leading-7 text-gray-700 mb-5">{l.bio}</p>
        <div className="grid gap-2 sm:grid-cols-2">{l.centers.map(c=><Link key={c.href} href={c.href} className="border border-[#1B3B2F]/20 bg-white px-4 py-3 rounded-lg text-sm font-medium text-[#1B3B2F] hover:underline">{c.name} ↗</Link>)}</div>
      </section>
      {data.confirmed.length>0&&<section><h2 className="text-2xl font-semibold text-[#1B3B2F] mb-2">공개 기록상 {l.name} 변호사 수행 사례</h2><p className="text-sm text-gray-600 mb-5 leading-6">실제 수행 변호사로 이름이 기록된 사건입니다. 사건 결과는 개별 상황에 따라 달라집니다.</p><Cases records={data.confirmed}/></section>}
      {data.related.length>0&&<section><h2 className="text-xl font-semibold text-[#1B3B2F] mb-2">담당 분야의 로앤이 수행 사례</h2><p className="text-sm text-gray-600 mb-5 leading-6">법률사무소 로앤이가 수행한 관련 분야 사건입니다. 개별 수행 변호사가 공개 기록에 확인되지 않은 사례도 포함합니다.</p><Cases records={data.related}/></section>}
      <section>
        <h2 className="text-2xl font-semibold text-[#1B3B2F] mb-4">{l.name} 변호사 발행 법률정보</h2>
        {data.articles.length ? <Posts posts={data.articles}/> : <p className="text-sm text-gray-600">개인 발행자로 확인된 글이 공개되면 이곳에 표시됩니다.</p>}
        {data.guides.length>0&&<><h3 className="text-lg font-semibold text-[#1B3B2F] mt-8 mb-2">담당 분야의 로앤이 법률 안내</h3><Posts posts={data.guides}/></>}
        <Link href="/legal-information" className="inline-block text-sm text-[#1B3B2F] underline underline-offset-4 mt-4">법률정보 전체 보기</Link>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-[#1B3B2F] mb-4">자격·저서 및 외부 확인 자료</h2>
        <p className="text-gray-700 leading-7 mb-4">{l.exam} · 법률사무소 로앤이 대표변호사</p>
        <ul className="space-y-4 text-sm leading-6 text-[#1B3B2F]">
          <li><a className="underline underline-offset-4 font-medium" href={l.lawtalk} target="_blank" rel="noopener noreferrer">{l.name} 변호사 로톡 프로필</a><p className="text-gray-600">변호사 자격과 공개 경력 확인</p></li>
          <li><a className="underline underline-offset-4 font-medium" href={commonBook.publisherUrl} target="_blank" rel="noopener noreferrer">《피해자 감별사회》 출판사 저자 소개</a><p className="text-gray-600">교보문고 베스트셀러 · 이유림·노채은 공저 · 박영사 · ISBN {commonBook.isbn}</p><a className="underline underline-offset-4" href={commonBook.url} target="_blank" rel="noopener noreferrer">도서 정보 확인</a> · <a className="underline underline-offset-4" href={commonBook.kyobo} target="_blank" rel="noopener noreferrer">교보문고 도서 정보</a></li>
          <li><a className="underline underline-offset-4 font-medium" href={womanChosunInterview.url} target="_blank" rel="noopener noreferrer">{womanChosunInterview.title}</a><p className="text-gray-600">{womanChosunInterview.issue} · {womanChosunInterview.pageStart}–{womanChosunInterview.pageEnd}쪽 · {womanChosunInterview.reporter} 기자. {womanChosunInterview.description}</p><p className="text-gray-600">발행 당시의 활동 기록 · 여성조선 기사 원문 · <Link href="/centers/news" className="underline underline-offset-4">전체 언론보도</Link></p></li>
          {l.name==='이유림'&&<>
            <li><a className="underline underline-offset-4 font-medium" href={codingBook.url} target="_blank" rel="noopener noreferrer">《바이브코딩 바이블》 한국도서출판정보센터</a><p className="text-gray-600">이유림 저 · 레코드나우 · ISBN {codingBook.isbn}</p></li>
            <li><a className="underline underline-offset-4 font-medium" href="https://radio.ytn.co.kr/program/index.php?f=2&id=108373&page=1&s_hcd=01&s_mcd=0478" target="_blank" rel="noopener noreferrer">YTN 라디오 이유림 변호사 인터뷰</a></li>
            <li><a className="underline underline-offset-4 font-medium" href="https://www.joongang.co.kr/article/25420120" target="_blank" rel="noopener noreferrer">중앙일보 · 《바이브코딩 바이블》 출간 보도</a></li>
          </>}
        </ul>
      </section>
    </div>
  </section>
}
