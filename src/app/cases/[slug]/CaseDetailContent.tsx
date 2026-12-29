import Image from 'next/image'
import Link from '@/components/PublicLink'
import { currentHref } from '@/lib/retired-centers.mjs'
import { naverRel } from '@/lib/naver-sublinks.mjs'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { type SuccessCase, CENTER_CATEGORY_OPTIONS, caseCenterPath } from '@/lib/cases'

import { SELF_DEFENSE_CASE_SLUG, SBS_EIGHT_YEAR_CASE_SLUG, DONGA_FEMALE_CASE_SLUG, caseMediaSources } from '@/lib/original-cases'
import { caseAeo } from '@/lib/case-aeo'

function LawyerLink({ name }: { name: string }) {
  const href = name === '이유림' ? '/lawyers/lee-yurim' : name === '노채은' ? '/lawyers/roh-chaeeun' : '/lawyers'
  return <Link href={href} className="font-medium underline underline-offset-4">{name} 변호사</Link>
}

export default function CaseDetailContent({ caseData }: { caseData: SuccessCase }) {
  const aeo = caseAeo(caseData)
  const isSelfDefense = caseData.slug === SELF_DEFENSE_CASE_SLUG
  const mediaSources = caseMediaSources(caseData.slug)
  const hasContent = caseData.content && caseData.content.trim().length > 0

  return (
    <section className="record-legacy py-16 sm:py-20">
      <article
        className="max-w-3xl mx-auto px-4 sm:px-6 md:px-0"
      >
        {/* Breadcrumb */}
        <nav aria-label="현재 위치" className="text-sm text-gray-500 mb-6"><ol className="flex flex-wrap gap-2"><li><Link href="/">홈</Link></li><li aria-hidden="true">/</li><li><Link href="/cases">실제 수행 사례</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-[#1B3B2F]">{caseData.tag}</li></ol></nav>

        {/* Tag Badge */}
        <span className={`inline-block text-xs font-semibold px-4 py-1.5 mb-3 ${caseData.tag_color}`}>
          {caseData.tag}
        </span>

        {/* Center Category Badges */}
        {caseData.center_categories && caseData.center_categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {caseData.center_categories.map((cat: string) => {
              const info = CENTER_CATEGORY_OPTIONS.find(o => o.value === caseCenterPath(cat))
              return info ? (
                <Link key={cat} href={info.href} className="text-[10px] font-medium px-2.5 py-1 bg-[#1B3B2F]/8 text-[#1B3B2F] rounded-full hover:bg-[#1B3B2F]/15 transition-colors">
                  {info.label}
                </Link>
              ) : null
            })}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-black leading-tight mb-6">
          {caseData.title}
        </h1>

        {/* Answer-first, server-rendered summary from the existing public record */}
        <section aria-labelledby="case-result" className="mb-9 border border-[#1B3B2F]/20 border-l-4 border-l-[#1B3B2F] bg-[#f7f8f5] p-5 sm:p-7 rounded-r-lg">
          <h2 id="case-result" className="text-xl font-bold text-[#1B3B2F] mb-4">사건 결과 한눈에 보기</h2>
          {aeo.result && <p className="text-lg sm:text-xl font-semibold text-[#1B3B2F] leading-relaxed mb-4 break-keep">{aeo.result}</p>}
          <p className="text-gray-700 leading-8 text-[17px]">{caseData.summary}</p>
          {aeo.distinction && <p className="text-sm leading-6 text-[#42574a] mt-4 border-t border-[#1B3B2F]/15 pt-4">{aeo.distinction}</p>}
          <dl className="grid gap-3 mt-5 text-sm sm:grid-cols-2">
            {caseData.representation_side && <div><dt className="font-semibold text-[#1B3B2F]">의뢰인 측</dt><dd className="mt-1">{caseData.representation_side === 'defendant' ? '피의자·피고인 측' : '피해자·권리 구제 요청 측'}</dd></div>}
            {caseData.offense_types?.length ? <div><dt className="font-semibold text-[#1B3B2F]">사건 유형</dt><dd className="mt-1">{caseData.offense_types.join(' · ')}</dd></div> : null}
            {caseData.procedure_stages?.length ? <div><dt className="font-semibold text-[#1B3B2F]">공개된 관련 절차</dt><dd className="mt-1">{caseData.procedure_stages.join(' · ')}</dd></div> : null}
            {aeo.actualLawyers.length > 0 && <div><dt className="font-semibold text-[#1B3B2F]">공개 기록상 담당 변호사</dt><dd className="mt-1 flex flex-wrap gap-2">{aeo.actualLawyers.map(name => <LawyerLink key={name} name={name}/>)}</dd></div>}
            {aeo.areaLawyer && !aeo.actualLawyers.includes(aeo.areaLawyer) && <div><dt className="font-semibold text-[#1B3B2F]">해당 분야 담당 변호사</dt><dd className="mt-1"><LawyerLink name={aeo.areaLawyer}/></dd></div>}
          </dl>
          <p className="mt-5 text-xs leading-5 text-gray-600">법률사무소 로앤이의 실제 공개 수행 기록을 기준으로 정리했습니다. 사건별 결과는 보장되지 않습니다.</p>
        </section>

        {mediaSources.length > 0 && <section aria-labelledby="case-media" className="mb-10 rounded-xl border border-[#1B3B2F]/20 bg-[#f7f8f5] p-5 sm:p-7">
          <h2 id="case-media" className="mb-3 text-xl font-bold text-[#1B3B2F]">언론에 소개된 실제 수행 사건</h2>
          <p className="mb-5 text-gray-700 leading-7 break-keep">{isSelfDefense ? '로앤이가 수행한 쌍방폭행 정당방위 사건의 방송 및 기사 자료입니다.' : caseData.slug === SBS_EIGHT_YEAR_CASE_SLUG ? 'SBS 궁금한 이야기 Y 683회(2024년 5월 3일)에서 다룬 사건입니다. 아래 방송 자료는 사건 보도에 관한 출처이며, 이후 구속 수사 전환과 징역 8년 선고는 로앤이의 실제 수행 기록 및 담당 변호사 확인을 바탕으로 정리했습니다.' : caseData.slug === DONGA_FEMALE_CASE_SLUG ? '로앤이가 해당 여성 간 성폭력 사건의 관련 동아일보 기사로 제공한 링크입니다. 송치 및 접근금지 결과는 로앤이의 공개 수행 기록을 기준으로 정리했습니다.' : '이미 처벌불원 합의서를 작성한 성범죄 피해자를 대리해 기소 및 약식명령을 이끌어낸 사건입니다.'} 사건의 구체적인 보도 내용은 아래 원문에서 확인할 수 있습니다.</p>
          <ul className="grid gap-3 sm:grid-cols-2">{mediaSources.map(source => <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col gap-2 rounded-lg border border-[#1B3B2F]/20 bg-white p-4 text-[#1B3B2F] hover:border-[#1B3B2F] focus-visible:outline focus-visible:outline-2">
              <span className="font-semibold break-keep">{source.name}</span><span className="text-sm underline underline-offset-4">{source.action} <span aria-hidden="true">↗</span></span>
            </a>
          </li>)}</ul>
        </section>}

        {caseData.image_url && <div className="record-thumbnail aspect-[16/9] overflow-hidden rounded-xl mb-12">
          <Image src={caseData.image_url} alt={isSelfDefense ? '쌍방폭행 정당방위 인정 및 불송치 사례 설명용 이미지' : caseData.tag + ' 법률사례 설명용 이미지'} width={1200} height={675} className="w-full h-full object-cover" unoptimized />
        </div>}

        <section aria-labelledby="case-issues" className="mb-12 border-y border-[#1B3B2F]/15 py-8 space-y-6">
          <h2 id="case-issues" className="text-2xl font-bold text-[#1B3B2F]">주요 쟁점과 로앤이의 조력</h2>
          {caseData.challenge && <div><h3 className="font-semibold mb-2">주요 법률 쟁점</h3><p className="leading-relaxed">{caseData.challenge}</p></div>}
          {caseData.strategy && <div><h3 className="font-semibold mb-2">실제 법률 조력</h3><p className="leading-relaxed">{caseData.strategy}</p></div>}
          {caseData.services_provided?.length ? <div><h3 className="font-semibold mb-2">공개된 수행 업무</h3><p className="leading-relaxed">{caseData.services_provided.join(' · ')}</p></div> : null}
          {!caseData.strategy && !caseData.services_provided?.length && <p className="text-gray-700 leading-relaxed">로앤이가 의뢰인을 대리한 실제 사건입니다. 구체적인 수행 내용은 공개된 사건 기록의 범위에 한정하며, 아래 법률 해설은 유사 사건에 대한 일반 안내입니다.</p>}
        </section>

        {/* Markdown Content */}
        {hasContent ? (
          <div className="case-content"><h2 className="text-2xl font-bold text-[#1B3B2F] mb-6">사건 배경 및 상세 기록</h2>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => <h2 className="text-2xl font-bold text-[#1B3B2F] mt-10 mb-5">{children}</h2>,
                h2: ({ children }) => (
                  <div className="mt-12 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-1 h-8 bg-[#1B3B2F] rounded-full" />
                      <h2 className="text-2xl font-bold text-[#1B3B2F]">{children}</h2>
                    </div>
                  </div>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold text-[#2d5a47] mt-8 mb-3 pl-4 border-l-2 border-[#1B3B2F]/30">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-gray-700 leading-8 mb-5 text-[17px] tracking-tight">
                    {children}
                  </p>
                ),
                strong: ({ children }) => (
                  <strong className="text-[#1B3B2F] font-bold bg-[#1B3B2F]/5 px-1 rounded">
                    {children}
                  </strong>
                ),
                blockquote: ({ children }) => (
                  <div className="my-6 bg-[#f8faf9] border-l-4 border-[#1B3B2F] rounded-r-lg p-5 shadow-sm">
                    <div className="text-[#1B3B2F]/80 text-[16px] leading-7 italic">
                      {children}
                    </div>
                  </div>
                ),
                ul: ({ children }) => (
                  <ul className="my-5 space-y-3 pl-2">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="my-5 space-y-3 pl-2 list-none">{children}</ol>
                ),
                li: ({ children }) => (
                  <li className="flex items-start gap-3 text-gray-700 leading-7 text-[17px]">
                    <span className="mt-2.5 w-2 h-2 bg-[#1B3B2F] rounded-full flex-shrink-0" />
                    <span>{children}</span>
                  </li>
                ),
                a: ({ href: original, children }) => {
                  const href = currentHref(original)
                  if (!href) return <>{children}</>
                  return (
                    <a href={href} className="text-[#1B3B2F] font-medium underline underline-offset-2 hover:text-[#2d5a47] transition-colors" target="_blank" rel={naverRel(href, "noopener noreferrer")}>
                      {children}
                    </a>
                  )
                },
                hr: () => (
                  <div className="my-10 flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-[#1B3B2F]/20 rounded-full" />
                    <div className="w-2 h-2 bg-[#1B3B2F]/40 rounded-full" />
                    <div className="w-2 h-2 bg-[#1B3B2F]/20 rounded-full" />
                  </div>
                ),
                img: ({ src, alt }) => (
                  <span className="block my-8">
                    <Image
                      src={src || ''}
                      alt={alt || ''}
                      width={800}
                      height={450}
                      className="w-full h-auto rounded-lg shadow-md"
                      unoptimized
                    />
                    {alt && <span className="block text-center text-xs text-gray-400 mt-2">{alt}</span>}
                  </span>
                ),
              }}
            >
              {caseData.content!}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="text-center py-10 text-gray-400 text-sm">
            <p>상세 내용이 아직 준비되지 않았습니다.</p>
          </div>
        )}

        {aeo.readingGuide && <section aria-labelledby="case-reading-guide" className="mt-12 pt-8 border-t border-[#1B3B2F]/15">
          <h2 id="case-reading-guide" className="text-2xl font-bold text-[#1B3B2F] mb-5">{aeo.readingGuide.heading}</h2>
          <div className="space-y-4">{aeo.readingGuide.paragraphs.map((paragraph, index) => <p key={index} className="text-gray-700 text-[17px] leading-8">{paragraph}</p>)}</div>
          <p className="text-xs text-gray-600 mt-4">공개된 사건 결과와 유사 사건의 일반적인 법률 안내를 구분하여 설명합니다. 구체적인 결과는 개별 사안에 따라 달라집니다.</p>
        </section>}

        {aeo.preparation && <section aria-labelledby="case-preparation" className="mt-12 pt-8 border-t border-[#1B3B2F]/15">
          <h2 id="case-preparation" className="text-2xl font-bold text-[#1B3B2F] mb-4">유사 사건에서 확인할 사항</h2>
          <p className="text-gray-700 text-[17px] leading-8">{aeo.preparation}</p>
          <p className="text-xs text-gray-600 mt-3">일반적인 법률 안내이며 이 사건에서 실제 수행한 업무를 추가로 기재한 것이 아닙니다.</p>
        </section>}
        {aeo.newFaq.length > 0 && <section aria-labelledby="case-faq" className="mt-12 pt-8 border-t border-[#1B3B2F]/15">
          <h2 id="case-faq" className="text-2xl font-bold text-[#1B3B2F] mb-6">{aeo.recordedFaq.length ? "추가로 자주 묻는 질문" : "자주 묻는 질문"}</h2>
          <dl className="space-y-6">{aeo.newFaq.map(q => <div key={q.question}><dt className="text-lg font-semibold text-[#1B3B2F] mb-2">{q.question}</dt><dd className="text-gray-700 text-[17px] leading-8">{q.answer}</dd></div>)}</dl>
        </section>}
        {aeo.sources.length > 0 && <section aria-labelledby="case-sources" className="mt-12 pt-8 border-t border-[#1B3B2F]/15">
          <h2 id="case-sources" className="text-2xl font-bold text-[#1B3B2F] mb-4">관련 법령 및 공식 출처</h2>
          <p className="text-sm leading-6 text-gray-600 mb-4">국가법령정보센터의 법령 원문입니다. 유사 사건 검토를 위한 참고 자료이며 실제 사건의 적용 조문이나 결과를 새로 단정하지 않습니다.</p>
          <ul className="list-disc pl-5 space-y-3">{aeo.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#1B3B2F] underline underline-offset-4 break-keep">{s.name} (국가법령정보센터)</a></li>)}</ul>
        </section>}

        {isSelfDefense && <section aria-labelledby="self-defense-related" className="mt-12 pt-8 border-t border-[#1B3B2F]/15">
          <h2 id="self-defense-related" className="text-2xl font-bold text-[#1B3B2F] mb-4">쌍방폭행·정당방위 관련 법률정보</h2>
          <ul className="space-y-3 text-[#1B3B2F]">
            <li><Link href="/blog/d09-self-defense-requirements" className="underline underline-offset-4">정당방위 인정 요건과 형법 제21조</Link></li>
            <li><Link href="/blog/d09-mutual-assault-police-investigation" className="underline underline-offset-4">쌍방폭행 고소 및 경찰조사 대응</Link></li>
            <li><Link href="/defense/assault" className="underline underline-offset-4">폭행·상해 사건 형사변호 안내</Link></li>
          </ul>
        </section>}

        {/* Divider */}
        <div className="my-14 flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-[#1B3B2F]/20 rounded-full" />
          <div className="w-2 h-2 bg-[#1B3B2F]/40 rounded-full" />
          <div className="w-2 h-2 bg-[#1B3B2F]/20 rounded-full" />
        </div>

        {/* Back to list */}
        <div className="mb-12">
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            성공사례 목록으로 돌아가기
          </Link>
        </div>

        {/* CTA */}
        <div className="rounded-2xl p-6 sm:p-10 text-center shadow-xl" style={{ background: "#1B3B2F", color: "#FFFFFF" }}>
          <h3 className="text-lg sm:text-xl font-bold text-white mb-3" style={{ color: "#FFFFFF" }}>비슷한 사건으로 고민 중이신가요?</h3>
          <p className="text-sm text-white mb-6 sm:mb-8 max-w-md mx-auto" style={{ color: "#FFFFFF" }}>
            상담은 레피드에서 예약하고, 기타 문의는 카카오톡으로 남겨주세요.
          </p>
          <a
            href="https://www.latpeed.com/products/vy4Pu" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-[#1B3B2F] text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-white/90 transition-colors shadow-md min-h-[48px]"
          >
            상담 예약 바로가기
          </a>
        </div>
      </article>
    </section>
  )
}
