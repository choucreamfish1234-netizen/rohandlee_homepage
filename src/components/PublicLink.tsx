import NextLink from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'
import { migratedDestination } from '@/lib/multisite-migrations'

type Props = ComponentPropsWithoutRef<'a'> & { href: string }

// Static release and archive pages are HTML documents, not App Router flight endpoints.
// Keep app navigation for database-backed articles, cases and the booking flow.
export default function PublicLink({ href, ...attrs }: Props) {
  const path = href.split(/[?#]/, 1)[0]
  const moved = migratedDestination(path)
  if (moved) return <a {...attrs} href={moved + href.slice(path.length)} />
  if (/^\/(?:cases|blog|consultation)(?:\/|$)/.test(path)) {
    return <NextLink {...attrs} href={href} />
  }
  return <a {...attrs} href={href} />
}
