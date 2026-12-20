'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  type BlogPost,
  getCategoryImagePool,
  formatDate,
} from '@/lib/blog'
import { PUBLIC_BLOG_CATEGORIES, PUBLIC_VICTIM_SUBCATEGORIES, publicBlogSelection, VICTIM_BLOG_KEY } from '@/lib/blog-category-filter'

function buildHref(page: number, category: string) {
  const params = new URLSearchParams()
  if (page > 1) params.set('page', String(page))
  if (category !== '전체') params.set('category', category)
  const qs = params.toString()
  return qs ? `/blog?${qs}` : '/blog'
}

export default function BlogListClient({
  posts,
  featured,
  currentPage,
  totalPages,
  totalCount,
  currentCategory,
}: {
  posts: BlogPost[]
  featured: BlogPost[]
  currentPage: number
  totalPages: number
  totalCount: number
  currentCategory: string
}) {
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const selection = publicBlogSelection(currentCategory)
  const isVictim = selection.main === VICTIM_BLOG_KEY
  const [victimExpanded, setVictimExpanded] = useState(isVictim)
  useEffect(() => { setVictimExpanded(isVictim) }, [isVictim, currentCategory])

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(timer)
  }, [search])

  const displayPosts = debouncedSearch
    ? posts.filter(p =>
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        (p.excerpt && p.excerpt.toLowerCase().includes(debouncedSearch.toLowerCase()))
      )
    : posts

  const PAGE_GROUP_SIZE = 5
  const groupStart = Math.floor((currentPage - 1) / PAGE_GROUP_SIZE) * PAGE_GROUP_SIZE + 1
  const groupEnd = Math.min(groupStart + PAGE_GROUP_SIZE - 1, totalPages)
  const visiblePages = Array.from({ length: Math.max(0, groupEnd - groupStart + 1) }, (_, i) => groupStart + i)
  const paginationArrow = 'w-9 sm:w-11 h-11 shrink-0 border border-gray-200 text-lg inline-flex items-center justify-center transition-colors'

  const showFeatured = featured.length > 0 && !debouncedSearch && currentCategory === '전체' && currentPage === 1

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-3">LEGAL INSIGHTS</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-black">법률상식</h1>
          <p className="mt-4 text-gray-500 text-sm max-w-lg mx-auto">
            법률 정보와 판례 분석, 로앤이의 이야기를 전합니다.
          </p>
        </motion.div>

        <Link href="/blog/detention-family-guides" className="block mb-10 border border-[#c5d0c1] bg-[#f3f5ee] p-6 sm:p-8 text-[#294332]">
          <span className="text-xs tracking-widest">가족을 위한 법률상식 · 30편</span>
          <span className="block text-xl sm:text-2xl font-semibold mt-3">인천·수원·서울동부구치소 안내 ↗</span>
          <span className="block mt-3 text-sm leading-6">첫 면회, 일반접견과 변호인접견, 녹음 여부와 구속 직후 준비할 일을 찾아보세요.</span>
        </Link>

        {showFeatured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-16"
          >
            <h2 className="text-sm font-semibold text-black mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#1B3B2F] rounded-full" />
              인기 글
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                  <div className="aspect-[16/10] bg-gray-100 overflow-hidden mb-4">
                    <Image
                      src={post.thumbnail_url || getCategoryImagePool(post.category)[0]}
                      alt={post.title}
                      width={800}
                      height={500}
                      priority
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-xs text-[#1B3B2F] font-medium">{post.category}</span>
                  <h3 className="mt-1 text-base font-semibold text-black group-hover:text-[#1B3B2F] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
                  )}
                  <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
                    <span>{formatDate(post.published_at || post.created_at)}</span>
                    <span>·</span>
                    <span>조회 {post.view_count}</span>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-10"
        >
          <div className="relative mb-6">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="제목 또는 내용으로 검색..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-[#1B3B2F] transition-colors"
            />
          </div>

          <nav aria-label="센터별 법률정보" className="flex flex-wrap gap-2">
            {PUBLIC_BLOG_CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={buildHref(1, cat)}
                scroll={false}
                aria-current={selection.main === cat ? 'page' : undefined}
                aria-expanded={cat === VICTIM_BLOG_KEY ? isVictim && victimExpanded : undefined}
                aria-controls={cat === VICTIM_BLOG_KEY ? 'victim-blog-subcategories' : undefined}
                onClick={() => { if (cat === VICTIM_BLOG_KEY) setVictimExpanded(true) }}
                className={`px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors min-h-[40px] inline-flex items-center gap-1.5 ${
                  selection.main === cat
                    ? 'bg-[#1B3B2F] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
                {cat === VICTIM_BLOG_KEY && (
                  <span className={`text-[11px] transition-transform ${isVictim && victimExpanded ? 'rotate-180' : ''}`} aria-hidden="true">⌄</span>
                )}
              </Link>
            ))}
          </nav>
          {isVictim && victimExpanded && (
            <div id="victim-blog-subcategories" className="mt-3 border border-gray-200 bg-white">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                <span className="text-sm font-semibold text-[#1B3B2F]">피해자 전문센터 분야 선택</span>
                <button type="button" onClick={() => setVictimExpanded(false)} className="text-xs text-gray-500 px-2 py-1" aria-label="하위 센터 접기">접기 ↑</button>
              </div>
              <nav aria-label="피해자 전문센터 하위 분야" className="max-h-56 overflow-y-auto overscroll-contain">
                {[
                  {key:VICTIM_BLOG_KEY,label:'피해자 전문센터 전체'},
                  ...PUBLIC_VICTIM_SUBCATEGORIES,
                ].map((sub) => {
                  const active = (selection.victimSub || VICTIM_BLOG_KEY) === sub.key
                  return (
                    <Link
                      key={sub.key}
                      href={buildHref(1, sub.key)}
                      scroll={false}
                      aria-current={active ? 'page' : undefined}
                      className={`flex justify-between items-center min-h-[44px] px-4 py-2.5 text-sm border-b border-gray-100 last:border-b-0 transition-colors ${active ? 'bg-[#edf2ed] text-[#1B3B2F] font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                      {sub.label}
                      {active && <span aria-hidden="true">✓</span>}
                    </Link>
                  )
                })}
              </nav>
            </div>
          )}

        </motion.div>

        <p className="text-xs text-gray-400 mb-6">
          총 {totalCount}개의 글
        </p>

        {displayPosts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-black mb-2">
              {debouncedSearch ? '검색 결과가 없습니다' : '아직 게시글이 없습니다'}
            </h3>
            <p className="text-sm text-gray-500">
              {debouncedSearch
                ? '다른 키워드로 검색해 보세요.'
                : '곧 유용한 법률 정보를 전해드리겠습니다.'}
            </p>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="wait">
                {displayPosts.map((post, i) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link href={`/blog/${post.slug}`} className="group block h-full">
                      <div className="bg-white border border-gray-100 hover:border-gray-300 transition-all duration-300 h-full flex flex-col overflow-hidden">
                        <div className="aspect-[16/10] overflow-hidden">
                          <Image
                            src={post.thumbnail_url || getCategoryImagePool(post.category)[0]}
                            alt={post.title}
                            width={800}
                            height={500}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                          <span className="text-xs text-[#1B3B2F] font-medium">{post.category}</span>
                          <h3 className="mt-1.5 text-base font-semibold text-black group-hover:text-[#1B3B2F] transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          {post.excerpt && (
                            <p className="mt-2 text-sm text-gray-500 line-clamp-2 flex-1">{post.excerpt}</p>
                          )}
                          <div className="mt-4 flex items-center gap-3 text-xs text-gray-400">
                            <span>{formatDate(post.published_at || post.created_at)}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {totalPages > 1 && (
              <nav aria-label="페이지 탐색" className="mt-12 flex justify-center items-center gap-1 sm:gap-2">
                {groupStart > 1 ? (
                  <Link
                    href={buildHref(Math.max(1, groupStart - PAGE_GROUP_SIZE), currentCategory)}
                    aria-label="이전 5개 페이지"
                    title="이전 5개 페이지"
                    className={paginationArrow + ' hover:bg-gray-50'}
                  >
                    <span aria-hidden="true">‹</span>
                  </Link>
                ) : (
                  <span aria-disabled="true" aria-label="이전 5개 페이지 없음" className={paginationArrow + ' opacity-30'}>
                    <span aria-hidden="true">‹</span>
                  </span>
                )}
                {visiblePages.map((p) => (
                  <Link
                    key={p}
                    href={buildHref(p, currentCategory)}
                    aria-current={currentPage === p ? 'page' : undefined}
                    aria-label={`${p}페이지`}
                    className={`w-9 sm:w-11 h-11 shrink-0 text-sm font-medium tabular-nums transition-colors inline-flex items-center justify-center ${
                      currentPage === p
                        ? 'bg-[#1B3B2F] text-white'
                        : 'border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {p}
                  </Link>
                ))}
                {groupEnd < totalPages ? (
                  <Link
                    href={buildHref(groupEnd + 1, currentCategory)}
                    aria-label="다음 5개 페이지"
                    title="다음 5개 페이지"
                    className={paginationArrow + ' hover:bg-gray-50'}
                  >
                    <span aria-hidden="true">›</span>
                  </Link>
                ) : (
                  <span aria-disabled="true" aria-label="다음 5개 페이지 없음" className={paginationArrow + ' opacity-30'}>
                    <span aria-hidden="true">›</span>
                  </span>
                )}
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  )
}
