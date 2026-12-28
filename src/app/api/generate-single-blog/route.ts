import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createHash } from 'node:crypto'
import { getRandomThumbnail } from '@/lib/blog'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { getAuthorByCategory } from '@/lib/geo-prompt'
import { requireAdmin } from '@/lib/admin-auth'
import { stripEmphasis } from '@/lib/strip-emphasis'
import { BLOG_TOPIC_SUBCATEGORIES } from '@/data/blog-center-categories'
import { blogEditorialPrompt, editorialCheck, appendOfficialReferences, normalizeBlogTitle } from '@/lib/blog-generation-policy'
import { isDefenseCategory, isDefenseBlogTitle, DEFENSE_TITLE_ERROR, verifyDefenseAudience } from '@/lib/blog-audience-policy'
import { intentBodyPrompt, isConsultationIntentTitle, INTENT_TITLE_ERROR } from '@/lib/blog-intent-policy'
import { submitIndexNow } from '@/lib/indexnow'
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
    const { topic, category, index, title: preTitle } = body

    if (typeof topic !== 'string' || !topic.trim() || topic.length > 200) {
      return NextResponse.json({ error: '주제를 입력해주세요.' }, { status: 400 })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'API 키가 설정되지 않았습니다.' }, { status: 500 })
    }

    const cat = category || ''
    const specialty = BLOG_TOPIC_SUBCATEGORIES.find(c => c.key === cat)
    if (!specialty) return NextResponse.json({success:false,error:'현재 운영 중인 하위 전문분야를 선택하세요.',retryable:false,index},{status:400})
    const author = getAuthorByCategory(cat)

    const finalTitle = (typeof preTitle === 'string' && preTitle.trim() ? preTitle.trim() : topic.trim()).slice(0, 200)
    if (cat === DETENTION_CATEGORY && !isDetentionTopic(finalTitle)) return NextResponse.json({success:false,error:'구속 대응은 인천·서울·수원·서울동부구치소 및 인근 경찰관서를 제목에 포함하세요.',retryable:false,index},{status:400})
    if (isDefenseCategory(cat) && !isDefenseBlogTitle(finalTitle)) return NextResponse.json({success:false,error:DEFENSE_TITLE_ERROR,retryable:false,index},{status:400})
    if (!isConsultationIntentTitle(finalTitle)) return NextResponse.json({success:false,error:INTENT_TITLE_ERROR,retryable:false,index},{status:400})
    const rawSlug = normalizeBlogTitle(finalTitle).slice(0, 70)
    // A deterministic suffix makes retries and collisions safe even with a lost response.
    const hash = createHash('sha256').update(cat + '\n' + normalizeBlogTitle(finalTitle)).digest('hex').slice(0, 12)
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
      .select('id, title, slug, status').eq('title', finalTitle).eq('category', cat).neq('status', 'published').limit(1).maybeSingle()
    if (draftError) return NextResponse.json({ success: false, error: '임시글 확인 실패', retryable: true, index }, { status: 503 })
    if (draft) return NextResponse.json({ success: true, skipped: true, review: draft.status === 'draft', reason: draft.status === 'draft' ? '기존 임시글 보존 — 관리자에서 검토 가능' : '동일 제목의 예약글 보존', existingTitle: draft.title, id: draft.id, index })

    const systemPrompt = blogEditorialPrompt(cat, author, [cat === DETENTION_CATEGORY ? detentionFocusPrompt : '', intentBodyPrompt(cat)].filter(Boolean).join('\n'))
    let checked: ReturnType<typeof editorialCheck> | undefined
    let failure = '본문 생성 실패'
    for (let attempt=0; attempt<2; attempt++) {
      if (attempt) await new Promise(resolve=>setTimeout(resolve,3000))
      try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method:'POST', signal:AbortSignal.timeout(63_000),
          headers:{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01'},
          body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:4600,system:systemPrompt,
            messages:[{role:'user',content: '제목: '+finalTitle+'\n카테고리: '+cat+
              (attempt ? '\n이전 응답은 품질 검사 또는 통신에 실패했습니다. '+failure+'; 모든 작성 규칙을 다시 충족하세요.' : '')}]}),
        })
        if (!response.ok) {
          failure='AI 생성 실패 (HTTP '+response.status+')'
          console.warn('generate-single-blog: provider status', response.status)
          if (response.status!==429 && response.status<500) return NextResponse.json({success:false,error:failure,retryable:false,index},{status:400})
          continue
        }
        const data = await response.json() as {content?:{type?:string;text?:string}[];stop_reason?:string}
        if (data.stop_reason==='max_tokens') { failure='AI 응답이 잘렸습니다.'; continue }
        checked=editorialCheck(stripEmphasis((data.content||[]).filter(b=>b.type==='text').map(b=>b.text||'').join('\n')),finalTitle)
        if (!checked.issues.length && !checked.risk.length) break
        failure=[...checked.issues,...checked.risk].join(' / ')
        if (attempt===0) continue
      } catch {
        failure='AI 응답 지연 또는 일시적 연결 오류'
        // A prior, complete but review-required response can be saved as a draft.
      }
    }
    if (!checked || checked.issues.length) return NextResponse.json({success:false,error:failure,retryable:true,index},{status:503})
    const audience = await verifyDefenseAudience(apiKey, cat, finalTitle, checked.content)
    if (audience === 'mismatch') return NextResponse.json({success:false,error:'생성 본문이 형사 방어 관점과 불일치하여 저장하지 않았습니다. 다시 생성하세요.',retryable:true,index},{status:422})
    if (audience === 'unverified') return NextResponse.json({success:false,error:'형사 방어 관점 검수에 실패하여 저장하지 않았습니다. 다시 시도하세요.',retryable:true,index},{status:503})
    const review = checked.risk.length>0
    const content = appendOfficialReferences(checked.content, cat, specialty)
    const excerpt = checked.excerpt
    const seoDesc = (excerpt || finalTitle).slice(0,160)

    // Get unique thumbnail
    const { data: existingThumbs } = await supabaseAdmin
      .from('blog_posts')
      .select('thumbnail_url')
      .eq('category', cat)
    const usedUrls = (existingThumbs || [])
      .map((p: { thumbnail_url: string | null }) => p.thumbnail_url)
      .filter(Boolean) as string[]
    const thumbnailUrl = getRandomThumbnail(cat, usedUrls)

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
        status: review ? 'draft' : 'published',
        published_at: review ? null : new Date().toISOString(),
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
      if (insertError.code === '23505') {
        const {data:savedDraft} = await supabaseAdmin.from('blog_posts').select('id,title,status').eq('slug',slug).eq('status','draft').maybeSingle()
        if (savedDraft) return NextResponse.json({success:true,skipped:true,review:true,id:savedDraft.id,reason:'동일 검토용 임시글 보존',index})
      }
      console.error('generate-single-blog: DB error', insertError.code)
      return NextResponse.json({
        success: false,
        error: `DB 저장 실패: ${insertError.code === '23505' ? '주소 충돌 (기존 글 보존)' : insertError.message}`,
        retryable: insertError.code !== '23505',
        index,
      }, { status: 500 })
    }

    if (review) {
      return NextResponse.json({success:true,skipped:true,review:true,id:inserted.id,title:inserted.title,reason:'검토 대기: '+checked.risk.join(' / '),index})
    }
    revalidatePath('/blog')
    revalidatePath('/blog/' + inserted.slug)
    revalidatePath('/sitemap.xml')
    revalidatePath('/llms.txt')
    revalidatePath(specialty.href)
    revalidatePath(author === '노채은 변호사' ? '/lawyers/roh-chaeeun' : '/lawyers/lee-yurim')
    // Search-engine notification is best effort; the daily job also submits recent posts.
    try { await submitIndexNow(['https://lawfirmrohandlee.com/blog/'+encodeURIComponent(inserted.slug),'https://lawfirmrohandlee.com/blog']) } catch { /* publication succeeded */ }
    console.log('generate-single-blog: published', inserted.id)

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
