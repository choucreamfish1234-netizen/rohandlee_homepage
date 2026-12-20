import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { normalizeOriginalCase, canonicalCaseSlug } from '@/lib/original-cases'

export const dynamic = 'force-dynamic'

interface RouteContext {
  params: Promise<{ slug: string }>
}

export async function GET(_req: NextRequest, context: RouteContext) {
  const { slug } = await context.params
  const decodedSlug = canonicalCaseSlug(decodeURIComponent(slug))

  try {
    // 1. slug로 검색
    const { data: bySlug } = await supabaseAdmin
      .from('success_cases')
      .select('*')
      .eq('slug', decodedSlug)
      .eq('published', true)
      .maybeSingle()

    if (bySlug) {
      return NextResponse.json({ case: normalizeOriginalCase(bySlug), source: 'database' })
    }

    // 2. id로 검색 (숫자인 경우)
    const numId = /^\d+$/.test(decodedSlug) ? Number(decodedSlug) : NaN
    if (!isNaN(numId)) {
      const { data: byId } = await supabaseAdmin
        .from('success_cases')
        .select('*')
        .eq('id', numId)
        .eq('published', true)
        .maybeSingle()

      if (byId) {
        return NextResponse.json({ case: normalizeOriginalCase(byId), source: 'database' })
      }
    }
  } catch {
    // DB not available
  }

  return NextResponse.json({ case: null }, { status: 404 })
}
