import { NextRequest, NextResponse } from 'next/server'
import { getRandomThumbnail } from '@/lib/blog'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { getAuthorByCategory } from '@/lib/geo-prompt'
import { requireAdmin } from '@/lib/admin-auth'
import { stripEmphasis } from '@/lib/strip-emphasis'
import { BLOG_TOPIC_SUBCATEGORIES, BLOG_CENTER_CATEGORIES } from '@/data/blog-center-categories'
import { blogEditorialPrompt, editorialCheck, appendOfficialReferences } from '@/lib/blog-generation-policy'
import { isDefenseCategory, isDefenseBlogTitle, DEFENSE_TITLE_ERROR, verifyDefenseAudience } from '@/lib/blog-audience-policy'
import { DETENTION_CATEGORY, detentionFocusPrompt, isDetentionTopic } from '@/lib/detention-regions'

export const maxDuration = 180

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req)
  if (denied) return denied
  try {
    const { topic, category } = await req.json()

    if (typeof topic !== 'string' || !topic.trim() || topic.length>200) {
      return NextResponse.json({ error: '주제를 입력해주세요.' }, { status: 400 })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'API 키가 설정되지 않았습니다.' }, { status: 500 })
    }

    const cat = category || '일반'
    if (cat === DETENTION_CATEGORY && !isDetentionTopic(String(topic))) return NextResponse.json({error:'구속 대응은 인천·서울·수원·서울동부구치소 및 인근 경찰관서를 제목에 포함하세요.'},{status:400})
    if (isDefenseCategory(cat) && !isDefenseBlogTitle(topic)) return NextResponse.json({error:DEFENSE_TITLE_ERROR},{status:400})
    const author = getAuthorByCategory(cat)
    const center = [...BLOG_TOPIC_SUBCATEGORIES,...BLOG_CENTER_CATEGORIES].find(c=>c.key===cat)
    const systemPrompt = blogEditorialPrompt(cat,author,cat===DETENTION_CATEGORY?detentionFocusPrompt:'')

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      signal: AbortSignal.timeout(125_000),
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 4600,
        system: systemPrompt,
        messages: [{ role: 'user', content: `주제: ${topic}\n카테고리: ${cat}\n\n위 주제로 블로그 글 본문을 작성해주세요.` }],
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('generate-blog: Claude API error', response.status, err.substring(0, 200))
      return NextResponse.json({ error: `AI 생성 실패 (HTTP ${response.status})` }, { status: 500 })
    }

    const data = await response.json()
    const checked = editorialCheck(stripEmphasis((data.content||[]).filter((block:{type:string})=>block.type==='text').map((block:{text?:string})=>block.text||'').join('\n')),topic)
    if (!checked.content || checked.content.length<100 || data.stop_reason==='max_tokens') return NextResponse.json({error:'AI 본문 응답이 비어 있거나 완성되지 않았습니다.'},{status:503})
    const audience = await verifyDefenseAudience(apiKey, cat, topic, checked.content)
    if (audience !== 'pass') return NextResponse.json({error: audience === 'mismatch' ? '생성 본문이 형사 방어 관점과 불일치합니다. 다시 생성하세요.' : '형사 방어 관점 검수 실패. 다시 시도하세요.'},{status: audience === 'mismatch' ? 422 : 503})
    const content=appendOfficialReferences(checked.content,cat,center)
    const excerpt=checked.excerpt || topic
    const qualityWarnings=[...checked.issues,...checked.risk]

    // Generate slug from topic
    const slug = topic
      .replace(/[^\w\sㄱ-ㅎ가-힣]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .toLowerCase()
      .substring(0, 60)

    // Get thumbnail
    const { data: existing } = await supabaseAdmin
      .from('blog_posts')
      .select('thumbnail_url')
      .eq('category', cat)
    const usedUrls = (existing || []).map((p: { thumbnail_url: string | null }) => p.thumbnail_url).filter(Boolean) as string[]
    const thumbnailUrl = getRandomThumbnail(cat, usedUrls)

    // Return data for the editor to use (no JSON parsing from AI needed)
    return NextResponse.json({
      title: topic,
      slug,
      content,
      excerpt,
      tags: [cat, author.replace(' 변호사', ''), '법률사무소 로앤이'],
      meta_description: excerpt.slice(0,160),
      qualityWarnings,
      thumbnail_url: thumbnailUrl,
      author,
    })
  } catch (error) {
    console.error('generate-blog: error', error)
    const message = error instanceof Error ? error.message : '알 수 없는 오류'
    return NextResponse.json({ error: `서버 오류: ${message}` }, { status: 500 })
  }
}
