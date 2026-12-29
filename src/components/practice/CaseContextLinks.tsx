import { legalDirectory } from '@/lib/legal-directory.mjs'
import Link from '@/components/PublicLink'
import { centersForCase, guidesForCase, guideHref, guideLabel } from '@/lib/case-guides'

export default function CaseContextLinks({slug}:{slug:string}) {
  const centers = centersForCase(slug)
  const guides = guidesForCase(slug)
  if (!centers.length && !guides.length) return null
  return <section className="max-w-4xl mx-auto px-5 sm:px-8 py-10 border-t border-[#1B3B2F]/15" aria-label="관련 전문센터와 안내">
    <h2 className="font-serif font-semibold text-2xl text-[#1B3B2F]">관련 전문센터 및 법률 안내</h2>
    <ul className="mt-5 space-y-3">{centers.map(c=><li key={c.href}><Link className="underline underline-offset-4 text-[#1B3B2F]" href={c.href}>{c.label} ↗</Link></li>)}
      {guides.map(g=><li key={g.slug}><Link className="underline underline-offset-4 text-[#1B3B2F]" href={guideHref(g)}>{guideLabel(g)} · {g.title} ↗</Link></li>)}
      <li><Link className="underline underline-offset-4 text-[#1B3B2F]" href={legalDirectory(centers[0]?.href)}>관련 법률정보 보기 ↗</Link></li>
    </ul></section>
}
