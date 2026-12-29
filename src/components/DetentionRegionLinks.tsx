import Link from '@/components/PublicLink'
import { detentionRegions, detentionRegionHref } from '@/lib/detention-regions'
export default function DetentionRegionLinks({ compact = false }: { compact?: boolean }) {
  return <section aria-label="구치소·유치장별 구속 대응" className={compact ? 'mb-10 bg-[#183a2c] text-[#f7f7f2] p-5 sm:p-8' : 'bg-[#183a2c] text-[#f7f7f2] p-6 sm:p-10'}>
    <h2 className="text-xl sm:text-3xl leading-snug font-semibold break-keep">가족이 체포·구속되었나요?</h2>
    <p className="mt-3 text-sm sm:text-base leading-7 text-[#dbe4d9]">현재 있는 구치소 또는 인근 경찰서 유치장부터 확인하세요. 형사 피의자 대응 · 노채은 대표변호사</p>
    <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">{detentionRegions.map(r=><Link className="min-w-0 flex flex-col gap-1 border border-white/30 p-3 sm:p-4 hover:bg-white/10 focus-visible:outline focus-visible:outline-2" key={r.slug} href={detentionRegionHref(r.slug)}><span className="text-sm sm:text-lg font-semibold break-keep">{r.name} <span aria-hidden="true">↗</span></span><span className="text-xs sm:text-sm text-[#dbe4d9] break-keep">{r.area}</span></Link>)}</div>
    <Link href="/defense/warrant" className="inline-block mt-5 text-sm underline underline-offset-4">구속영장·긴급체포 대응 전체 안내 ↗</Link>
  </section>
}
