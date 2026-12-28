import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { requireAdmin } from '@/lib/admin-auth'
import { BLOG_TOPIC_SUBCATEGORIES } from '@/data/blog-center-categories'
import { DETENTION_CATEGORY, detentionFocusPrompt, isDetentionTopic } from '@/lib/detention-regions'
import { similarBlogTitles, normalizeBlogTitle } from '@/lib/blog-generation-policy'
import { blogAudiencePrompt, isDefenseCategory, isDefenseBlogTitle } from '@/lib/blog-audience-policy'
import { publishedGuides } from '@/lib/editorial-guides'
import { allocateIntentCategories, intentKeywordHint, intentTitlePrompt, isConsultationIntentTitle } from '@/lib/blog-intent-policy'
import { detentionGuides } from '@/lib/detention-guides'

export const maxDuration = 180

type Topic = { title: string; category: string; author: string }
type TopicSlot = { category: string; author: string; keywordHint: string }
type AnthropicResponse = {
  content?: Array<{ type?: string; text?: string }>
  stop_reason?: string
}

const TOTAL_TOPICS = 30
const BATCH_SIZE = 10

function getTitles(raw: string, expectedCount: number): string[] {
  const cleaned = raw.replace(/```(?:json)?/gi, '').trim()
  const candidates = [cleaned]
  const objectStart = cleaned.indexOf('{')
  const objectEnd = cleaned.lastIndexOf('}')
  const arrayStart = cleaned.indexOf('[')
  const arrayEnd = cleaned.lastIndexOf(']')
  if (objectStart >= 0 && objectEnd > objectStart) candidates.push(cleaned.slice(objectStart, objectEnd + 1))
  if (arrayStart >= 0 && arrayEnd > arrayStart) candidates.push(cleaned.slice(arrayStart, arrayEnd + 1))

  for (const candidate of candidates) {
    try {
      const parsed: unknown = JSON.parse(candidate)
      const list = Array.isArray(parsed)
        ? parsed
        : parsed && typeof parsed === 'object' && 'titles' in parsed
          ? (parsed as { titles?: unknown }).titles
          : null
      if (Array.isArray(list)) {
        const titles = list.map((item: unknown) =>
          typeof item === 'string' ? item :
          item && typeof item === 'object' && 'title' in item && typeof (item as { title: unknown }).title === 'string'
            ? (item as { title: string }).title : ''
        ).map(title => title.replace(/^\s*[\d]+[.)]\s*/, '').trim())
        if (titles.length === expectedCount && titles.every(title => title.length >= 12)) return titles
      }
    } catch {
      // A fenced or annotated reply may still contain readable numbered lines.
    }
  }

  // Numbered lines are accepted only if all requested slots are present once.
  // Never treat explanatory prose as a title or shift a title into another specialty.
  const numbered = new Map<number, string>()
  for (const line of cleaned.split('\n')) {
    const match = line.match(/^\s*(\d+)[.)]\s+(.+?)\s*$/)
    if (!match) continue
    const index = Number(match[1])
    const title = match[2].replace(/^["'“”]+|["'“”]+$/g, '').trim()
    if (index < 1 || index > expectedCount || numbered.has(index) || title.length < 12 || /[{}\[\]]/.test(title)) return []
    numbered.set(index, title)
  }
  return numbered.size === expectedCount
    ? Array.from({ length: expectedCount }, (_, index) => numbered.get(index + 1)!)
    : []
}

async function generateBatch(
  apiKey: string,
  slots: TopicSlot[],
  existingTitles: string[],
  batchNumber: number,
  signal: AbortSignal,
): Promise<Topic[]> {
  const requests = slots.map((slot, i) => `${i + 1}. [${slot.category}] 검색형 법률 블로그 제목 하나. ${slot.keywordHint}`).join('\n')
  const audiences = Array.from(new Set(slots.map(slot => slot.category))).map(category => {
    const rule = blogAudiencePrompt(category)
    return rule ? '[' + category + ']\n' + rule : ''
  }).filter(Boolean).join('\n\n')
  const previous = existingTitles.slice(-180).map(title => `- ${title}`).join('\n')

  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: attempt === 0 ? 1800 : 2600,
        system: `당신은 한국 법률사무소의 블로그 편집자입니다.
아래 분야별로 검색 의도가 구체적인 법률 블로그 제목을 생성합니다.
${intentTitlePrompt}
카테고리가 독자를 결정합니다. 형사사건 하위 분야는 피의자·피고인·피고소인 및 가족의 방어·대응만, 피해자 전문센터 하위 분야는 피해자 관점만 생성하세요. 실제 판례나 성공 결과는 지어내지 마세요.\n${audiences}
반드시 JSON 객체 {"titles":["제목1","제목2",...]}만 출력하세요.
titles는 요청된 순서대로 정확히 ${slots.length}개의 문자열이어야 합니다.
카테고리·작성자 값은 출력하지 마세요. 서버가 원래 선택한 값을 직접 적용합니다.
제목은 25~65자 내외로 구체적이고 서로 중복되지 않게 작성하세요.
검색자의 역할과 구체적인 질문을 반영하세요. 서로 다른 상황·절차·증거·주의사항을 다루고, 단어만 바꾼 제목은 금지합니다. 확인되지 않은 결과·수치·판례·사례·상단 노출 보장 표현은 금지합니다.
'형사사건 · 구속영장·긴급체포' 슬롯에만 다음 규칙을 적용하세요: ${detentionFocusPrompt}`,
        messages: [{
          role: 'user',
          content: `다음 순서대로 각 분야에 대해 제목을 하나씩 작성하세요. 정확히 ${slots.length}개입니다.\n${requests}\n\n이미 게시된 제목 (가능한 한 피하세요):\n${previous}`,
        }],
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('generate-topics: provider failure', {
        batch: batchNumber, status: response.status, attempt: attempt + 1,
        detail: errorText.slice(0, 250),
      })
      if (attempt === 0 && (response.status === 429 || response.status >= 500) && !signal.aborted) {
        await new Promise(resolve => setTimeout(resolve, 1200))
        continue
      }
      throw new Error(`AI 호출 실패 (HTTP ${response.status}, ${batchNumber}번째 묶음)`)
    }

    const data = await response.json() as AnthropicResponse
    const raw = (data.content || []).filter(block => block.type === 'text').map(block => block.text || '').join('\n')
    const titles = getTitles(raw, slots.length)

    if (titles.length === slots.length) {
      const valid = slots.flatMap((slot, index) => {
        const title = titles[index].slice(0, 160)
        if (!isConsultationIntentTitle(title)) return []
        if (isDefenseCategory(slot.category) && !isDefenseBlogTitle(title)) return []
        if (slot.category === DETENTION_CATEGORY && !isDetentionTopic(title)) return []
        return [{ title, category: slot.category, author: slot.author }]
      })
      // Preserve valid slots. The existing refill loop regenerates rejected slots in their original specialty.
      if (valid.length) return valid
    }

    console.warn('generate-topics: incomplete batch', {
      batch: batchNumber, received: titles.length, expected: slots.length,
      stopReason: data.stop_reason, attempt: attempt + 1, rawLength: raw.length,
    })
  }
  throw new Error(`${batchNumber}번째 묶음에서 AI가 필요한 제목 수 또는 독자 관점 조건을 충족하지 못했습니다. 다시 시도해 주세요.`)
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req)
  if (denied) return denied

  const body = await req.json().catch(() => ({})) as { categories?: unknown; stream?: boolean }
  if (!body.stream) return generateTopics(body)
  const encoder = new TextEncoder()
  return new Response(new ReadableStream<Uint8Array>({
    start(controller) {
      let disconnected = false
      const send = (value: object) => { if (!disconnected) { try { controller.enqueue(encoder.encode(JSON.stringify(value) + '\n')) } catch { disconnected = true } } }
      send({ type: 'progress' })
      const heartbeat = setInterval(() => send({ type: 'progress' }), 7000)
      void generateTopics(body).then(async response => {
        send({ type: 'result', status: response.status, data: await response.json() })
      }).catch(() => send({ type: 'result', status: 503, data: { success: false, error: '일시적인 서버 오류' } })).finally(() => {
        clearInterval(heartbeat)
        if (!disconnected) { try { controller.close() } catch {} }
      })
    },
  }), { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-cache, no-store, no-transform', 'X-Accel-Buffering': 'no' } })
}

async function generateTopics(body: { categories?: unknown }) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json({ success: false, error: 'AI API 키가 설정되지 않았습니다.' }, { status: 500 })
    }

    const selected = Array.isArray(body.categories) ? body.categories : []
    const allowed = new Map(BLOG_TOPIC_SUBCATEGORIES.map(category => [category.key, category]))
    const selectedKeys = Array.from(new Set(selected.filter((key): key is string => typeof key === 'string')))
      .filter(key => allowed.has(key))

    if (!selectedKeys.length) {
      return NextResponse.json({ success: false, error: '생성할 하위 전문분야를 하나 이상 선택해 주세요.' }, { status: 400 })
    }

    const existingTitles = [...detentionGuides.map(g=>g.title), ...publishedGuides().map(g=>g.title)]
    // Include drafts and scheduled posts. Page through the database rather than silently truncating at the API's 1000-row limit.
    for (let offset=0;;offset+=500) {
      const {data:existing,error:dbError}=await supabaseAdmin.from('blog_posts').select('title').order('id',{ascending:true}).range(offset,offset+499)
      if (dbError) return NextResponse.json({success:false,error:'기존 블로그 제목을 불러오지 못했습니다.'},{status:503})
      existingTitles.push(...(existing||[]).map(post=>post.title))
      if (!existing || existing.length<500) break
    }
    // Do not assign unselected specialties. Favor high-intent practice areas.
    const chosenKeys = allocateIntentCategories(selectedKeys, TOTAL_TOPICS)
    const occurrences = new Map<string, number>()
    const slots: TopicSlot[] = chosenKeys.map((key, index) => {
      const occurrence = occurrences.get(key) || 0
      occurrences.set(key, occurrence + 1)
      return {
        category: key,
        author: allowed.get(key)?.author || '이유림 변호사',
        keywordHint: intentKeywordHint(key, occurrence, index),
      }
    })

    const batches = Array.from(
      { length: Math.ceil(TOTAL_TOPICS / BATCH_SIZE) },
      (_, i) => slots.slice(i * BATCH_SIZE, (i + 1) * BATCH_SIZE),
    )

    // A provider timeout or temporary rate limit must not discard other completed batches.
    const signal = AbortSignal.timeout(130_000)
    const settled = await Promise.allSettled(
      batches.map((batch, i) => generateBatch(apiKey, batch, existingTitles, i + 1, signal)),
    )
    const generated = settled.flatMap(result => result.status === 'fulfilled' ? result.value : [])
    const batchErrors = settled.flatMap((result, index) => result.status === 'rejected'
      ? [`${index + 1}번째 묶음: ${signal.aborted && result.reason instanceof Error && (result.reason.name === 'TimeoutError' || result.reason.name === 'AbortError') ? 'AI 응답 시간 초과' : result.reason instanceof Error ? result.reason.message : 'AI 요청 실패'}`]
      : [])

    const used = new Set(existingTitles.map(normalizeBlogTitle))
    const seenTitles = [...existingTitles]
    const accept = (title: string) => {
      const key = normalizeBlogTitle(title)
      if (!key || used.has(key) || seenTitles.some(old=>similarBlogTitles(old,title))) return false
      used.add(key); seenTitles.push(title); return true
    }
    const topics: Topic[] = []
    for (const topic of generated) {
      if (!accept(topic.title)) continue
      topics.push(topic)
    }

    // Refill missing slots (provider failure or duplicate titles) in the same requested specialty.
    // Avoid shifting the category/author assignments or silently returning 29 instead of 30.
    for (let refill = 0; refill < 2 && topics.length < TOTAL_TOPICS && !signal.aborted; refill++) {
      const remaining = new Map<string, number>()
      for (const t of topics) remaining.set(t.category, (remaining.get(t.category) || 0) + 1)
      const missing = slots.filter(slot => {
        const count = remaining.get(slot.category) || 0
        if (!count) return true
        remaining.set(slot.category, count - 1)
        return false
      })
      const extraBatches = Array.from({ length: Math.ceil(missing.length / BATCH_SIZE) }, (_, i) => missing.slice(i * BATCH_SIZE, (i + 1) * BATCH_SIZE))
      const results = await Promise.allSettled(extraBatches.map((batch, i) => generateBatch(apiKey, batch, [...existingTitles, ...topics.map(t => t.title)], 4 + refill * 3 + i, signal)))
      for (const result of results) {
        if (result.status !== 'fulfilled') continue
        for (const topic of result.value) {
          if (!accept(topic.title)) continue
          topics.push(topic)
        }
      }
    }

    if (!topics.length) {
      return NextResponse.json({
        success: false,
        error: batchErrors.length ? batchErrors.join(' / ') : 'AI가 기존 글과 다른 새 주제를 생성하지 못했습니다. 다시 시도해 주세요.',
      }, { status: 502 })
    }

    return NextResponse.json({
      success: true,
      topics,
      existingCount: existingTitles.length,
      requestedCount: TOTAL_TOPICS,
      warning: topics.length < TOTAL_TOPICS
        ? `30개 중 ${topics.length}개 생성 완료. ${batchErrors.length ? batchErrors.join(' / ') : '중복·낮은 상담 의도 또는 독자 관점 불일치 제목 제외'}`
        : undefined,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : '알 수 없는 오류'
    console.error('generate-topics: failure', message)
    return NextResponse.json({ success: false, error: message }, { status: 502 })
  }
}
