import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from('press_articles')
      .select('id, outlet, title, url, date, image_url, display_order')
      .eq('visible', true)
      .order('display_order', { ascending: true })
    if (error) throw error
    return NextResponse.json({ articles: data ?? [] }, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    })
  } catch {
    return NextResponse.json({ articles: [], error: 'Press articles unavailable' }, { status: 503 })
  }
}
