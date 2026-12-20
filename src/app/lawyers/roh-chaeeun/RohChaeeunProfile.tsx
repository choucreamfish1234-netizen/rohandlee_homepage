'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'

const practiceAreas = [
  { title: '형사 피의자·피고인 대응', desc: '경찰 출석요구, 검찰 수사, 성범죄·사기·마약·음주운전 등 형사 혐의 대응과 형사재판 변호.' },
  { title: '구속영장·변호인접견 대응', desc: '체포·구속 단계, 영장실질심사 및 수사·재판 단계의 방어권 행사에 필요한 법률 조력.' },
  { title: '사기 피해 대리', desc: '투자사기, 중고거래사기, 코인사기 등 모든 유형의 사기 피해자를 대리하여 형사 고소부터 피해금 회수까지.' },
  { title: '횡령·배임 피해 대리', desc: '회사 자금 횡령, 업무상 배임 피해자를 대리하여 증거 확보, 고소, 손해배상 청구.' },
  { title: '보이스피싱 피해 대리', desc: '보이스피싱 피해자를 대리하여 계좌 동결, 피해금 환급, 민사 손해배상 소송.' },
  { title: '전세사기 피해 대리', desc: '전세사기 피해자를 대리하여 가압류, 형사 고소, 보증금 반환 소송.' },
]

const career = [
  '중앙대학교 졸업',
  '경북대학교 법학전문대학원 졸업',
  '변호사시험 합격',
  '대법원 국선변호인',
  '한국소비자원 소송지원 변호사',
  '법률사무소 로앤이 공동대표',
  '인천지방변호사회',
  '《피해자 감별사회》 공동저자 (박영사)',
]

export default function RohChaeeunProfile({ profileImage, children }: { profileImage:string; children:ReactNode }) {
  return (
    <>
      <section className="min-h-[50vh] flex flex-col items-center justify-center px-5 bg-[#FAFAFA]">
        <motion.div initial={false}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 rounded-full overflow-hidden bg-gray-200">
            <Image
              src={profileImage}
              alt="노채은 변호사"
              width={160}
              height={160}
              priority
              unoptimized
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs tracking-[0.3em] text-[#1B3B2F] uppercase mb-3">대표변호사</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-black">노채은 대표변호사</h1>
          <p className="mt-4 text-sm sm:text-base text-gray-500 leading-relaxed max-w-xl mx-auto">
            형사 피의자·피고인 대응과 금융사기 피해자 대리를 모두 담당합니다. 경찰조사·검찰 수사·구속영장 대응, 사기·횡령·배임·보이스피싱·전세사기 피해 지원.
            <br />
            《피해자 감별사회》(박영사) 공동저자.
          </p>
        </motion.div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-3 text-center">전문 분야</h2>
            <p className="text-center text-sm text-gray-500 mb-12">형사 피의자 방어와 금융사기 피해자 권리 구제를 사건의 입장에 따라 구분하여 수행합니다.</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {practiceAreas.map((area, i) => (
              <ScrollReveal key={area.title} delay={i * 0.1}>
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 h-full">
                  <h3 className="text-base font-bold text-black mb-2">{area.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{area.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {children}

      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-black mb-8 text-center">이력</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <ul className="space-y-3">
              {career.map(item => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-[#1B3B2F] rounded-full mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 sm:py-24" style={{ backgroundColor: '#f7faf9' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-black mb-6 text-center">저서</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-black mb-2">《피해자 감별사회》</h3>
              <p className="text-sm text-gray-500 mb-3">박영사 | 이유림·노채은 공저</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                왜 피해자가 오히려 의심받는가. 법정에서 피해자에게 쏟아지는 질문들의 구조적 문제를 분석하고,
                피해자의 권리를 지키기 위한 법적·사회적 과제를 제시합니다.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-xl font-bold text-black mb-6 text-center">담당 센터</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: '금융사기 피해자 전담센터', href: '/centers/financial-fraud' },
              { name: '형사 피의자 대응센터', href: '/defense' },
              { name: '구속영장·구속 대응', href: '/defense/warrant' },
              { name: '채권추심센터', href: '/collection' },
              { name: '부동산 피해 전담센터', href: '/centers/real-estate' },
              { name: '손해배상 전담센터', href: '/centers/damages' },
            ].map(center => (
              <Link key={center.href} href={center.href} className="block p-4 border border-gray-100 rounded-lg hover:border-[#1B3B2F]/30 transition-colors">
                <span className="text-sm font-medium text-black">{center.name} &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#1B3B2F] text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-2xl sm:text-3xl font-bold">형사사건 및 금융사기 피해 상담</h2>
            <p className="mt-6 text-sm sm:text-base text-white/80 leading-relaxed">
              피의자 방어부터 금융사기 피해 고소와 피해금 회수까지, 사건에 맞는 법률 대응을 검토합니다.
              <br />
              노채은 변호사가 끝까지 함께합니다.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#1B3B2F] text-sm font-medium rounded-full hover:bg-gray-100 transition-colors min-h-[48px]"
              >
                상담 예약 바로가기
              </Link>
              <a
                href="tel:032-207-8788"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-white/30 text-white text-sm font-medium rounded-full hover:bg-white/10 transition-colors min-h-[48px]"
              >
                032-207-8788
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
