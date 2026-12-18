'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

interface PressArticle {
  id: string
  outlet: string
  title: string
  url: string
  date: string
  image_url: string | null
  display_order: number
}


// Requested editorial coverage. The article headline is used only where verified;
// otherwise we label the original article without inventing a headline or date.
const featuredPressArticles: PressArticle[] = [
  { id: 'press-025-3546950', outlet: '중앙일보', title: '중앙일보 보도 기사', url: 'https://n.news.naver.com/article/025/0003546950?sid=103', date: '', image_url: null, display_order: 1 },
  { id: 'press-469-945762', outlet: '한국일보', title: '한국일보 보도 기사', url: 'https://n.news.naver.com/article/469/0000945762?sid=102', date: '', image_url: null, display_order: 2 },
  { id: 'press-mega-20260626', outlet: '메가경제', title: '이미 써준 합의서도 되돌릴 수 있다, 강압에 의한 처벌불원 합의는 효력 없어', url: 'https://m.megaeconomy.co.kr/news/newsview.php?ncode=1065594117161228', date: '2026.06.26', image_url: null, display_order: 3 },
  { id: 'press-008-5376828', outlet: '머니투데이', title: '머니투데이 보도 기사', url: 'https://n.news.naver.com/article/008/0005376828?sid=102', date: '', image_url: null, display_order: 4 },
  { id: 'press-052-2341253', outlet: 'YTN', title: 'YTN 보도 기사', url: 'https://n.news.naver.com/article/052/0002341253?sid=102', date: '', image_url: null, display_order: 5 },
  { id: 'press-025-3516175', outlet: '중앙일보', title: '중앙일보 보도 기사', url: 'https://n.news.naver.com/article/025/0003516175?sid=103', date: '', image_url: null, display_order: 6 },
]

export default function PressSection() {
  const [articles, setArticles] = useState<PressArticle[]>(featuredPressArticles)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    async function fetchArticles() {
      const { data } = await supabase
        .from('press_articles')
        .select('id, outlet, title, url, date, image_url, display_order')
        .eq('visible', true)
        .order('display_order', { ascending: true })
      if (data?.length) {
        setArticles(() => {
          const seen = new Set(featuredPressArticles.map((a) => a.url))
          return [...featuredPressArticles, ...data.filter((a) => !seen.has(a.url))]
        })
      }
    }
    fetchArticles()
  }, [])

  if (articles.length === 0) return null

  const showSlider = articles.length >= 3

  return (
    <section className="bg-[#FAFAFA] py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center mb-12"
      >
        <p className="eyebrow text-center">Press</p>
        <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1C1C1A] mt-4">
          언론이 찾는 로펌, 로앤이
        </h2>
        <p className="text-sm text-gray-500 mt-3">
          주요 언론사가 법률 전문가 의견을 구할 때 로앤이를 찾습니다
        </p>
      </motion.div>

      {showSlider ? (
        <>
          <div
            ref={scrollRef}
            className="overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          >
            <div
              className="flex gap-6 px-4 md:px-8 lg:px-16 pb-4"
              style={{ width: 'max-content' }}
            >
              {articles.map((article, i) => (
                <ArticleCard key={article.id} article={article} index={i} />
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-3 mt-6">
            <button
              onClick={() => scrollRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-900 transition"
            >
              &larr;
            </button>
            <button
              onClick={() => scrollRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-900 transition"
            >
              &rarr;
            </button>
          </div>
        </>
      ) : (
        <div className="flex justify-center gap-6 px-4 md:px-8 lg:px-16">
          {articles.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      )}
    </section>
  )
}

function ArticleCard({
  article,
  index,
}: {
  article: PressArticle
  index: number
}) {
  const isExternal = article.url.startsWith('http')
  const cardContent = (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 h-full">
      {article.image_url ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={article.image_url}
          alt={article.title}
          className="w-full aspect-video object-cover"
          loading="lazy"
          width={640}
          height={360}
        />
      ) : (
        <div className="w-full aspect-video bg-[#1B3B2F] flex items-center justify-center">
          <span className="text-white text-sm font-semibold">{article.outlet}</span>
        </div>
      )}
      <div className="p-5">
        <p className="text-sm font-semibold text-[#1B3B2F]">{article.outlet}</p>
        <h3 className="text-lg font-medium text-gray-900 mt-2 line-clamp-2">
          {article.title}
        </h3>
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-gray-400">{article.date || "언론보도"}</span>
          <span className="text-sm text-[#1B3B2F]">기사 보기 &rarr;</span>
        </div>
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="flex-shrink-0 w-[280px] md:w-[320px] snap-start"
    >
      {isExternal ? (
        <a href={article.url} target="_blank" rel="noopener noreferrer" className="block h-full">
          {cardContent}
        </a>
      ) : (
        <Link href={article.url} className="block h-full">
          {cardContent}
        </Link>
      )}
    </motion.div>
  )
}
