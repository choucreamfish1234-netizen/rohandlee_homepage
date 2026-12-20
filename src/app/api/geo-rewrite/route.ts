import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { getAuthorByCategory } from '@/lib/geo-prompt'
import { requireAdmin } from '@/lib/admin-auth'
import { stripEmphasis } from '@/lib/strip-emphasis'

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req)
  if (denied) return denied
  try {
    const { postId } = await req.json()

    if (!postId) {
      return NextResponse.json({ error: '글 ID가 필요합니다.' }, { status: 400 })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'API 키가 설정되지 않았습니다.' }, { status: 500 })
    }

    // Fetch existing post
    const { data: post, error: fetchError } = await supabaseAdmin
      .from('blog_posts')
      .select('id, title, content, category, author')
      .eq('id', postId)
      .single()

    if (fetchError || !post) {
      console.error('GEO rewrite: post fetch error', fetchError?.message, 'postId:', postId)
      return NextResponse.json({ error: '글을 찾을 수 없습니다.' }, { status: 404 })
    }

    const author = post.author || getAuthorByCategory(post.category)
    const authorName = author.replace(' 변호사', '')

    const systemPrompt = `당신은 법률사무소 로앤이의 법률정보 편집자입니다. ${author}는 기존 발행자이며 본인이라고 주장하지 마세요.
아래 블로그 글을 GEO(Generative Engine Optimization) 최적화해서 리라이트하세요.

[필수 추가 요소]
1. 원문에 없는 법조문, 판례, 수치, 기한, 사례, 사건 결론을 새로 추가하지 마세요. 원문의 법률적 의미는 보존하세요.
2. "${authorName} 변호사"는 기존 발행자이고 이름을 반복하지 마세요.
3. 글 하단에 "## 자주 묻는 질문" Q&A 3~5개 추가 (질문은 "### Q. 질문" 소제목, 답변은 "A. 답변" 문단 형식)
4. 기존 발행자 표시를 유지하되 직접 작성·감수로 꾸미지 않습니다.
5. 실제 감수나 개인적인 경험·수임을 주장하지 말고 일반 정보임을 알립니다.
6. 기존 말투와 톤 유지
7. 별표(**, *)를 쓰는 굵게·기울임 강조는 절대 사용하지 마세요.
8. 마크다운 형식으로만 응답. JSON이나 코드블록으로 감싸지 마세요. 글 내용만 응답하세요.`

    console.log('GEO rewrite: calling Claude API for post', postId, post.title)

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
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
          content: `다음 블로그 글을 GEO 최적화해서 리라이트해주세요:\n\n제목: ${post.title}\n카테고리: ${post.category}\n\n${post.content}`,
        }],
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('GEO rewrite: Claude API error', response.status, err.substring(0, 300))
      return NextResponse.json({
        error: `AI API 오류 (HTTP ${response.status}): ${err.substring(0, 100)}`,
      }, { status: 500 })
    }

    const data = await response.json()
    const rewrittenContent = data.content?.[0]?.text || ''

    if (!rewrittenContent || rewrittenContent.length < 100) {
      console.error('GEO rewrite: empty or too short response', rewrittenContent.substring(0, 200))
      return NextResponse.json({
        error: 'AI 응답이 비어있거나 너무 짧습니다.',
      }, { status: 500 })
    }

    console.log('GEO rewrite: got response, length:', rewrittenContent.length, 'for post', postId)

    // Update content directly (no JSON parsing needed)
    const { error: updateError } = await supabaseAdmin
      .from('blog_posts')
      .update({
        content: stripEmphasis(rewrittenContent),
        updated_at: new Date().toISOString(),
      })
      .eq('id', postId)

    if (updateError) {
      console.error('GEO rewrite: DB update error', updateError.message)
      return NextResponse.json({
        error: `DB 업데이트 실패: ${updateError.message}`,
      }, { status: 500 })
    }

    console.log('GEO rewrite: success for post', postId, post.title)

    return NextResponse.json({
      success: true,
      title: post.title,
      postId,
    })
  } catch (error) {
    console.error('GEO rewrite: unexpected error', error)
    const message = error instanceof Error ? error.message : '알 수 없는 오류'
    return NextResponse.json({ error: `서버 오류: ${message}` }, { status: 500 })
  }
}
