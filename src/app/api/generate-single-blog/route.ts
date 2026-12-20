import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createHash } from 'node:crypto'
import { getRandomThumbnail } from '@/lib/blog'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { getAuthorByCategory } from '@/lib/geo-prompt'
import { requireAdmin } from '@/lib/admin-auth'
import { stripEmphasis } from '@/lib/strip-emphasis'
import { DETENTION_CATEGORY, detentionFocusPrompt, isDetentionTopic } from '@/lib/detention-regions'

export const maxDuration = 180

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req)
  if (denied) return denied
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') return NextResponse.json({ success: false, error: '요청 형식이 올바르지 않습니다.' }, { status: 400 })
  if (!body.stream) return generate(body)
  // Respond immediately and keep the mobile connection alive during the AI call.
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let disconnected = false
      const send = (value: object) => { if (!disconnected) { try { controller.enqueue(encoder.encode(JSON.stringify(value) + '\n')) } catch { disconnected = true } } }
      send({ type: 'progress' })
      const heartbeat = setInterval(() => send({ type: 'progress' }), 7000)
      void generate(body).then(async response => {
        send({ type: 'result', status: response.status, data: await response.json() })
      }).catch(() => send({ type: 'result', status: 503, data: { success: false, error: '일시적인 서버 오류', retryable: true } })).finally(() => {
        clearInterval(heartbeat)
        if (!disconnected) { try { controller.close() } catch {} }
      })
    },
  })
  return new Response(stream, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-cache, no-store, no-transform', 'X-Accel-Buffering': 'no' } })
}

async function generate(body: { topic?: string; category?: string; index?: number; title?: string; slug?: string }) {
  try {
    const { topic, category, index, title: preTitle, slug: preSlug } = body

    if (typeof topic !== 'string' || !topic.trim() || topic.length > 200) {
      return NextResponse.json({ error: '주제를 입력해주세요.' }, { status: 400 })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'API 키가 설정되지 않았습니다.' }, { status: 500 })
    }

    const cat = category || '일반'
    const author = getAuthorByCategory(cat)

    const finalTitle = (typeof preTitle === 'string' && preTitle.trim() ? preTitle.trim() : topic.trim()).slice(0, 200)
    if (cat === DETENTION_CATEGORY && !isDetentionTopic(finalTitle)) return NextResponse.json({success:false,error:'구속 대응은 인천·서울·수원·서울동부구치소 및 인근 경찰관서를 제목에 포함하세요.',retryable:false,index},{status:400})
    const rawSlug = (typeof preSlug === 'string' ? preSlug : finalTitle).toLowerCase().replace(/[^a-z0-9가-힣]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 70)
    // A deterministic suffix makes retries and collisions safe even with a lost response.
    const hash = createHash('sha256').update(cat + '\n' + finalTitle).digest('hex').slice(0, 12)
    const slug = `${rawSlug || 'legal-guide'}-${hash}`
    const findPublished = async () => supabaseAdmin.from('blog_posts')
      .select('id, title, slug, category, author')
      .eq('title', finalTitle).eq('category', cat).eq('status', 'published')
      .order('id', { ascending: false }).limit(1).maybeSingle()
    const { data: existing, error: lookupError } = await findPublished()
    if (lookupError) return NextResponse.json({ success: false, error: '기존 글 확인 실패', retryable: true, index }, { status: 503 })
    if (existing) {
      revalidatePath('/blog')
      revalidatePath('/blog/' + existing.slug)
      return NextResponse.json({ success: true, alreadyPublished: true, ...existing, index })
    }
    const { data: draft, error: draftError } = await supabaseAdmin.from('blog_posts')
      .select('title').eq('title', finalTitle).eq('category', cat).neq('status', 'published').limit(1).maybeSingle()
    if (draftError) return NextResponse.json({ success: false, error: '임시글 확인 실패', retryable: true, index }, { status: 503 })
    if (draft) return NextResponse.json({ success: true, skipped: true, reason: '동일 제목의 임시글이 있어 보존했습니다.', existingTitle: draft.title, index })

    // Claude API: request markdown content ONLY (no JSON)
    const systemPrompt = `당신은 법률사무소 로앤이의 ${author}입니다.
주어진 주제로 블로그 글 본문을 마크다운으로 작성하세요.

[작성 규칙]
${cat === DETENTION_CATEGORY ? detentionFocusPrompt : ''}
- 법조문과 절차는 정확히 확인 가능한 경우만 구체적으로 명시하고, 모르는 조문·판례 번호·성공사례를 지어내지 마세요.
- 담당 변호사와 법률사무소 명칭을 자연스럽게 소개하되 과도한 반복과 허위 성공 보장을 피하세요.
- 하단에 "## 자주 묻는 질문" Q&A 3개 추가 (질문은 "### Q. 질문" 소제목, 답변은 "A. 답변" 문단 형식)
- 글 상단에 "담당: ${author} (법률사무소 로앤이)" 추가
- 하단에 "본 글은 일반 법률 정보이며, 구체적인 사건의 판단과 결과는 사실관계에 따라 달라질 수 있습니다." 추가
- 따뜻하고 부드러운 말투 (~하셨을 거예요, ~하시면 돼요)
- 선택된 분야에 맞춰 피의자 대응과 피해자 대응을 혼동하지 말고 독자의 질문에 답하며 시작
- 소제목은 ## 사용
- 별표(**, *)를 쓰는 굵게·기울임 강조는 절대 사용하지 마세요. 강조가 필요하면 소제목(##)이나 인용(>)을 쓰세요
- 글 분량은 1500~2000자 이내로 작성하세요. 핵심 내용 위주로 간결하게.
- 마크다운 본문만 응답. JSON 금지. 코드블록으로 감싸지 마세요. 글 본문 텍스트만 응답하세요.`

    console.log('generate-single-blog: calling Claude for', topic)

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
        max_tokens: 4096,
        system: systemPrompt,
        messages: [{
          role: 'user',
          content: `주제: ${topic}\n카테고리: ${cat}\n\n위 주제로 블로그 글 본문을 작성해주세요.`,
        }],
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('generate-single-blog: Claude API error', response.status, err.substring(0, 200))
      return NextResponse.json({
        success: false,
        error: `AI 생성 실패 (HTTP ${response.status})`,
        retryable: response.status === 429 || response.status >= 500,
        index,
      }, { status: response.status === 429 || response.status >= 500 ? 503 : 400 })
    }

    const data = await response.json()
    const content = stripEmphasis(data.content?.[0]?.text || '')

    if (!content || content.length < 600 || data.stop_reason === 'max_tokens') {
      console.error('generate-single-blog: empty response for', topic)
      return NextResponse.json({
        success: false,
        error: 'AI 본문 응답이 비어 있거나 완성되지 않았습니다.',
        retryable: true,
        index,
      }, { status: 500 })
    }

    console.log('generate-single-blog: got content, length:', content.length)

    // Get unique thumbnail
    const { data: existingThumbs } = await supabaseAdmin
      .from('blog_posts')
      .select('thumbnail_url')
      .eq('category', cat)
    const usedUrls = (existingThumbs || [])
      .map((p: { thumbnail_url: string | null }) => p.thumbnail_url)
      .filter(Boolean) as string[]
    const thumbnailUrl = getRandomThumbnail(cat, usedUrls)

    // Extract excerpt from content (first non-header paragraph)
    const excerpt = content
      .split('\n')
      .filter((line: string) => line.trim() && !line.startsWith('#') && !line.startsWith('>') && !line.startsWith('작성:'))
      .slice(0, 2)
      .join(' ')
      .replace(/\*+/g, '')
      .substring(0, 200)

    const seoDesc = `${excerpt || finalTitle} | 법률사무소 로앤이`.slice(0, 160)

    // Insert into Supabase - no JSON parsing needed
    const { data: inserted, error: insertError } = await supabaseAdmin
      .from('blog_posts')
      .insert({
        title: finalTitle,
        slug,
        content,
        excerpt,
        meta_description: seoDesc,
        category: cat,
        tags: [cat, author.replace(' 변호사', ''), '법률사무소 로앤이'],
        author,
        status: 'published',
        published_at: new Date().toISOString(),
        thumbnail_url: thumbnailUrl,
        view_count: 0,
        is_featured: false,
      })
      .select('id, title, slug')
      .single()

    if (insertError) {
      // A retry or two concurrent requests may race. The unique slug prevents a duplicate.
      if (insertError.code === '23505') {
        const { data: saved } = await findPublished()
        if (saved) {
          revalidatePath('/blog')
          revalidatePath('/blog/' + saved.slug)
          return NextResponse.json({ success: true, alreadyPublished: true, ...saved, index })
        }
      }
      console.error('generate-single-blog: DB error', insertError.message)
      return NextResponse.json({
        success: false,
        error: `DB 저장 실패: ${insertError.code === '23505' ? '주소 충돌 (기존 글 보존)' : insertError.message}`,
        retryable: insertError.code !== '23505',
        index,
      }, { status: 500 })
    }

    revalidatePath('/blog')
    revalidatePath('/blog/' + inserted.slug)
    console.log('generate-single-blog: success', inserted.title)

    return NextResponse.json({
      success: true,
      title: inserted.title,
      slug: inserted.slug,
      category: cat,
      author,
      index,
    })
  } catch (error) {
    console.error('generate-single-blog: error', error)
    const message = error instanceof Error ? error.message : '알 수 없는 오류'
    return NextResponse.json({
      success: false,
      error: error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError') ? 'AI 응답 시간 초과 (재시도 가능)' : `서버 오류: ${message}`,
      retryable: true,
    }, { status: 500 })
  }
}
