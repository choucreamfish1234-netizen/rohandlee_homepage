import { naverRel } from '@/lib/naver-sublinks.mjs'
import NextLink from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'
import { migratedDestination } from '@/lib/multisite-migrations'

type Props = ComponentPropsWithoutRef<'a'> & { href: string }

// Static release and archive pages are HTML documents, not App Router flight endpoints.
// Keep app navigation for database-backed articles, cases and the booking flow.
export default function PublicLink({ href, rel, ...attrs }: Props) {
  const path = href.split(/[?#]/, 1)[0]
  const moved = migratedDestination(path)
  const target = moved ? moved + href.slice(path.length) : href
  const relation = naverRel(target, rel)
  if (moved) return <a {...attrs} rel={relation} href={target} />
  if (/^\/(?:cases|blog|consultation)(?:\/|$)/.test(path)) {
    return <NextLink {...attrs} rel={relation} href={href} />
  }
  return <a {...attrs} rel={relation} href={href} />
}
