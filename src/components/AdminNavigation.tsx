'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'

const ADMIN_TABS = [
  { id: 'dashboard', label: '블로그 관리' },
  { id: 'consultations', label: '상담 관리' },
  { id: 'paid-consultations', label: '유료 상담' },
  { id: 'cases', label: '성공사례' },
  { id: 'press', label: '언론보도' },
  { id: 'webtoon', label: '인스타툰' },
  { id: 'lawyers', label: '변호사 관리' },
  { id: 'seo', label: 'SEO 관리' },
  { id: 'analytics', label: '방문자 분석' },
] as const

type AdminTab = typeof ADMIN_TABS[number]['id']

export default function AdminNavigation({
  active,
  newConsultationCount = 0,
}: {
  active: AdminTab
  newConsultationCount?: number
}) {
  const wrapper = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const [hasOverflow, setHasOverflow] = useState(false)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const syncScroll = useCallback(() => {
    const el = scroller.current
    if (!el || !wrapper.current || !row.current) return
    setHasOverflow(row.current.scrollWidth > wrapper.current.clientWidth + 1)
    setCanLeft(el.scrollLeft > 1)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  useEffect(() => {
    syncScroll()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncScroll) : null
    if (wrapper.current) observer?.observe(wrapper.current)
    if (scroller.current) observer?.observe(scroller.current)
    if (row.current) observer?.observe(row.current)
    window.addEventListener('resize', syncScroll)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', syncScroll)
    }
  }, [syncScroll])

  // Keep the selected tab visible when jumping directly to any admin page.
  useEffect(() => {
    const el = scroller.current
    const selected = row.current?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!el || !selected) return
    const bounds = el.getBoundingClientRect()
    const item = selected.getBoundingClientRect()
    if (item.left < bounds.left) el.scrollLeft += item.left - bounds.left
    else if (item.right > bounds.right) el.scrollLeft += item.right - bounds.right
    syncScroll()
  }, [active, hasOverflow, syncScroll])

  function scrollTabs(direction: -1 | 1) {
    const el = scroller.current
    if (el) el.scrollBy({ left: Math.max(100, el.clientWidth * 0.75) * direction, behavior: 'smooth' })
  }

  return (
    <div ref={wrapper} className="flex min-w-0 w-full max-w-full items-center gap-1 mb-6 border-b border-gray-200">
      {hasOverflow && (
        <button type="button" aria-label="이전 관리자 메뉴" disabled={!canLeft}
          onClick={() => scrollTabs(-1)}
          className="shrink-0 w-8 h-11 flex items-center justify-center rounded text-[#1B3B2F] text-2xl hover:bg-gray-100 disabled:opacity-30 disabled:cursor-default">
          <span aria-hidden="true">‹</span>
        </button>
      )}
      <nav ref={scroller} aria-label="관리자 메뉴" onScroll={syncScroll}
        className="flex-1 min-w-0 overflow-x-auto overflow-y-hidden"
        style={{ WebkitOverflowScrolling: 'touch', overscrollBehaviorX: 'contain', scrollbarWidth: 'thin' }}>
        <div ref={row} className="flex items-stretch gap-6 w-max min-w-full">
          {ADMIN_TABS.map(({ id, label }) => (
            <Link key={id} href={`/admin/${id}`} aria-current={active === id ? 'page' : undefined}
              className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 min-h-[44px] py-3 text-sm transition-colors border-b-2 ${active === id
                ? 'font-semibold text-[#1B3B2F] border-[#1B3B2F]'
                : 'text-gray-500 hover:text-[#1B3B2F] border-transparent'}`}>
              {label}
              {id === 'consultations' && newConsultationCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 text-[10px] font-bold text-white bg-red-500 rounded-full">
                  {newConsultationCount > 99 ? '99+' : newConsultationCount}
                </span>
              )}
            </Link>
          ))}
        </div>
      </nav>
      {hasOverflow && (
        <button type="button" aria-label="다음 관리자 메뉴" disabled={!canRight}
          onClick={() => scrollTabs(1)}
          className="shrink-0 w-8 h-11 flex items-center justify-center rounded text-[#1B3B2F] text-2xl hover:bg-gray-100 disabled:opacity-30 disabled:cursor-default">
          <span aria-hidden="true">›</span>
        </button>
      )}
    </div>
  )
}
