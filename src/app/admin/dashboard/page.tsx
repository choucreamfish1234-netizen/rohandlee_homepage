'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { type BlogPost, getAllPosts, getAdminStats, deletePost, updatePost, formatDate } from '@/lib/blog'
import { supabase } from '@/lib/supabase'
import { BLOG_TOPIC_CENTERS, BLOG_TOPIC_SUBCATEGORIES, BLOG_TOPIC_CATEGORY_KEYS, getCenterBlogAuthor } from '@/data/blog-center-categories'

interface GeneratedTopic {
  title: string
  category: string
  author: string
  status?: 'pending' | 'generating' | 'done' | 'error' | 'skipped'
  error?: string
  slug?: string
  reviewId?: number
}

const CENTER_CATEGORIES = BLOG_TOPIC_SUBCATEGORIES

function getAuthorByCategory(category: string): string {
  return getCenterBlogAuthor(category) || '이유림 변호사'
}

function generateSlug(title: string): string {
  return title
    .replace(/[^\w\sㄱ-ㅎ가-힣]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .toLowerCase()
    .substring(0, 60)
}

interface BulkResult {
  type: 'done' | 'error' | 'skipped'
  index: number
  topic: string
  title?: string
  slug?: string
  category?: string
  author?: string
  error?: string
  reason?: string
  existingTitle?: string
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [stats, setStats] = useState({ total: 0, published: 0, draft: 0, totalViews: 0 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [deleting, setDeleting] = useState<number | null>(null)
  const [newConsultationCount, setNewConsultationCount] = useState(0)

  // Bulk generation state
  const [bulkRunning, setBulkRunning] = useState(false)
  const [bulkTotal, setBulkTotal] = useState(0)
  const [bulkCompleted, setBulkCompleted] = useState(0)
  const [bulkErrors, setBulkErrors] = useState(0)
  const [bulkSkipped, setBulkSkipped] = useState(0)
  const [bulkCurrent, setBulkCurrent] = useState('')
  const [bulkResults, setBulkResults] = useState<BulkResult[]>([])
  const [bulkDone, setBulkDone] = useState(false)
  const bulkLogRef = useRef<HTMLDivElement>(null)
  const stopRef = useRef(false)

  // Thumbnail re-assign state
  const [thumbnailUpdating, setThumbnailUpdating] = useState(false)
  const [thumbnailResult, setThumbnailResult] = useState('')

  // Naver content bulk generation state
  const [naverUpdating, setNaverUpdating] = useState(false)
  const [naverResult, setNaverResult] = useState('')
  const [naverTotal, setNaverTotal] = useState(0)
  const [naverCompleted, setNaverCompleted] = useState(0)
  const [naverErrors, setNaverErrors] = useState(0)
  const [naverCurrent, setNaverCurrent] = useState('')
  const [naverFailedList, setNaverFailedList] = useState<{ id: number; title: string; error: string }[]>([])

  // GEO rewrite state
  const [geoRewriting, setGeoRewriting] = useState(false)
  const [geoPostId, setGeoPostId] = useState<number | null>(null)
  const [geoResult, setGeoResult] = useState('')
  const [geoBulkRunning, setGeoBulkRunning] = useState(false)
  const [geoBulkTotal, setGeoBulkTotal] = useState(0)
  const [geoBulkCompleted, setGeoBulkCompleted] = useState(0)
  const [geoBulkErrors, setGeoBulkErrors] = useState(0)
  const [geoBulkCurrent, setGeoBulkCurrent] = useState('')
  const geoBulkStopRef = useRef(false)

  // AI topic generation state
  const [generatedTopics, setGeneratedTopics] = useState<GeneratedTopic[]>([])
  const [topicGenerating, setTopicGenerating] = useState(false)
  const [queueRestored, setQueueRestored] = useState(false)
  const [existingPostCount, setExistingPostCount] = useState<number>(0)
  const [showCategoryPicker, setShowCategoryPicker] = useState(false)
  const [expandedTopicCenters, setExpandedTopicCenters] = useState<Set<string>>(new Set())
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set())

  // Delete all state
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deletingAll, setDeletingAll] = useState(false)

  // SEO optimization state
  const [selectedPosts, setSelectedPosts] = useState<Set<number>>(new Set())
  const [seoOptimizing, setSeoOptimizing] = useState(false)
  const [seoPostId, setSeoPostId] = useState<number | null>(null)
  const [seoBulkRunning, setSeoBulkRunning] = useState(false)
  const [seoBulkTotal, setSeoBulkTotal] = useState(0)
  const [seoBulkCompleted, setSeoBulkCompleted] = useState(0)
  const [seoBulkErrors, setSeoBulkErrors] = useState(0)
  const [seoBulkCurrent, setSeoBulkCurrent] = useState('')
  const seoBulkStopRef = useRef(false)
  const [seoResult, setSeoResult] = useState('')
  // Before/after comparison modal
  const [showSeoModal, setShowSeoModal] = useState(false)
  const [seoPreview, setSeoPreview] = useState<{
    postId: number
    original: { title: string; content: string; description: string | null; tags: string[] }
    optimized: { title: string; content: string; description: string; tags: string[] }
  } | null>(null)
  const [seoApplying, setSeoApplying] = useState(false)

  // Persist the work list so a mobile browser refresh does not lose completed work.
  useEffect(() => {
    try {
      const raw = localStorage.getItem('rohandlee-blog-generation-queue-v2')
      const parsed = raw ? JSON.parse(raw) : []
      if (Array.isArray(parsed)) {
        const restored: GeneratedTopic[] = parsed.slice(0, 30)
          .filter((t: GeneratedTopic) => t && typeof t.title === 'string' && typeof t.category === 'string')
          .map((t: GeneratedTopic) => ({ ...t, status: t.status === 'generating' ? 'pending' : t.status || 'pending' }))
        setGeneratedTopics(restored)
        setBulkTotal(restored.length)
        setBulkCompleted(restored.filter(t => t.status === 'done').length)
        setBulkSkipped(restored.filter(t => t.status === 'skipped').length)
        setBulkErrors(restored.filter(t => t.status === 'error').length)
        if (restored.length) { setBulkDone(true); setBulkCurrent('저장된 생성 목록') }
      }
    } catch { /* Storage can be disabled by the browser. */ }
    setQueueRestored(true)
  }, [])
  useEffect(() => {
    if (!queueRestored) return
    try { localStorage.setItem('rohandlee-blog-generation-queue-v2', JSON.stringify(generatedTopics)) } catch {}
  }, [queueRestored, generatedTopics])

  async function fetchExistingPostCount() {
    try {
      const { data: existing } = await supabase
        .from('blog_posts')
        .select('title')
        .eq('status', 'published')

      setExistingPostCount(existing?.length || 0)
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('admin_authenticated') !== 'true') {
      router.push('/admin')
      return
    }
    fetchData()
    fetchExistingPostCount()
  }, [router])

  async function fetchData() {
    setLoading(true)
    try {
      const [postsResult, statsResult] = await Promise.all([getAllPosts(), getAdminStats()])
      setPosts(postsResult.posts)
      setStats(statsResult)
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }

    try {
      const res = await fetch('/api/consultations?count=new')
      const data = await res.json()
      setNewConsultationCount(data.count || 0)
    } catch {
      // ignore
    }

    fetchExistingPostCount()
  }

  async function handleDelete(id: number) {
    if (!confirm('정말 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) return
    setDeleting(id)
    const { error } = await deletePost(id)
    if (!error) {
      setPosts((prev) => prev.filter((p) => p.id !== id))
      setStats((prev) => ({ ...prev, total: prev.total - 1 }))
      fetch('/api/revalidate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paths: ['/blog'] }),
      }).catch(() => {})
    }
    setDeleting(null)
  }

  async function toggleNaverPublished(post: BlogPost) {
    const newValue = !post.naver_published
    const { error } = await updatePost(post.id, { naver_published: newValue } as Partial<BlogPost>)
    if (!error) {
      setPosts((prev) =>
        prev.map((p) => p.id === post.id ? { ...p, naver_published: newValue } : p)
      )
    }
  }

  async function handleDeleteAll() {
    setDeletingAll(true)
    try {
      const res = await fetch('/api/delete-all-blogs', { method: 'DELETE' })
      if (res.ok) {
        setPosts([])
        setStats({ total: 0, published: 0, draft: 0, totalViews: 0 })
        setShowDeleteModal(false)
      } else {
        const data = await res.json()
        alert(`삭제 실패: ${data.error}`)
      }
    } catch {
      alert('삭제 중 오류가 발생했습니다.')
    } finally {
      setDeletingAll(false)
    }
  }

  async function handleThumbnailReassign() {
    if (thumbnailUpdating) return
    if (!confirm('모든 블로그 글의 썸네일을 다양한 이미지로 재할당합니다. 진행하시겠습니까?')) return

    setThumbnailUpdating(true)
    setThumbnailResult('')
    try {
      const res = await fetch('/api/update-blog-thumbnails', { method: 'POST' })
      const data = await res.json()
      if (res.ok) {
        setThumbnailResult(data.message)
        fetchData()
      } else {
        setThumbnailResult(`오류: ${data.error}`)
      }
    } catch {
      setThumbnailResult('썸네일 업데이트 중 오류가 발생했습니다.')
    } finally {
      setThumbnailUpdating(false)
    }
  }

  async function handleNaverBulkGenerate() {
    if (naverUpdating) return
    if (!confirm('네이버 콘텐츠가 없는 모든 블로그 글에 대해 네이버용 HTML을 생성합니다. 진행하시겠습니까?')) return

    setNaverUpdating(true)
    setNaverResult('')
    setNaverCompleted(0)
    setNaverErrors(0)
    setNaverCurrent('')
    setNaverFailedList([])

    try {
      // 1. Fetch posts without naver_content from client side
      const { data: postsToUpdate, error: fetchErr } = await supabase
        .from('blog_posts')
        .select('id, title')
        .eq('status', 'published')
        .or('naver_content.is.null,naver_content.eq.')
        .order('created_at', { ascending: true })

      if (fetchErr) {
        // Column might not exist
        setNaverResult(`DB 오류: ${fetchErr.message}. naver_content 컬럼이 없을 수 있습니다.`)
        setNaverUpdating(false)
        return
      }

      const targetPosts = postsToUpdate || []
      if (targetPosts.length === 0) {
        setNaverResult('업데이트할 글이 없습니다. (모든 글에 네이버 콘텐츠가 이미 있음)')
        setNaverUpdating(false)
        return
      }

      setNaverTotal(targetPosts.length)

      // 2. Process 1 by 1
      let successCount = 0
      let errorCount = 0
      const failed: { id: number; title: string; error: string }[] = []

      for (let i = 0; i < targetPosts.length; i++) {
        const post = targetPosts[i]
        setNaverCurrent(`${i + 1}/${targetPosts.length} - ${post.title}`)

        try {
          const res = await fetch('/api/update-single-naver', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ postId: post.id }),
          })
          const data = await res.json()

          if (res.ok && data.success) {
            successCount++
            setNaverCompleted(successCount)
          } else {
            errorCount++
            setNaverErrors(errorCount)
            failed.push({ id: post.id, title: post.title, error: data.error || '알 수 없는 오류' })
            setNaverFailedList([...failed])
          }
        } catch (err) {
          errorCount++
          setNaverErrors(errorCount)
          failed.push({ id: post.id, title: post.title, error: err instanceof Error ? err.message : '네트워크 오류' })
          setNaverFailedList([...failed])
        }

        // Wait 1 second between requests
        if (i < targetPosts.length - 1) {
          await sleep(1000)
        }
      }

      setNaverCurrent('')
      setNaverResult(`${successCount}개 성공, ${errorCount}개 실패 (총 ${targetPosts.length}개)`)
      fetchData()
    } catch {
      setNaverResult('네이버 콘텐츠 생성 중 오류가 발생했습니다.')
    } finally {
      setNaverUpdating(false)
    }
  }

  function sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  async function generateWithRetry(topic: string, category: string, index: number, title: string, slug: string) {
    type Result = { id?: number; review?: boolean; success?: boolean; skipped?: boolean; alreadyPublished?: boolean; retryable?: boolean; error?: string; title?: string; slug?: string; category?: string; author?: string; reason?: string; existingTitle?: string }
    let lastError = '네트워크 오류'
    for (let attempt = 0; attempt < 3; attempt++) {
      if (attempt > 0) {
        if (stopRef.current) throw new Error('중지됨 — 다시 시작할 수 있습니다.')
        setBulkCurrent(`일시 오류로 재시도 중 (${attempt + 1}/3): ${title}`)
        await sleep(2500 * (attempt + 1))
      }
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 185_000)
      try {
        const res = await fetch('/api/generate-single-blog', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, category, index, title, slug, stream: true }),
          signal: controller.signal,
          cache: 'no-store',
        })
        let data: Result | undefined
        let status = res.status
        if (res.headers.get('content-type')?.includes('application/x-ndjson') && res.body) {
          const reader = res.body.getReader()
          const decoder = new TextDecoder()
          let buffer = ''
          while (true) {
            const { done, value } = await reader.read()
            buffer += decoder.decode(value, { stream: !done })
            const lines = buffer.split('\n')
            buffer = lines.pop() || ''
            if (done && buffer.trim()) lines.push(buffer)
            for (const line of lines) {
              if (!line.trim()) continue
              const event = JSON.parse(line)
              if (event.type === 'result') {
                data = event.data as Result
                status = event.status
              }
            }
            if (done) break
          }
        } else {
          data = await res.json().catch(() => undefined) as Result | undefined
        }
        if (data?.success) return data
        if (status===401 || status===403) { stopRef.current = true; return {success:false,error:'관리자 로그인 만료 — 다시 로그인 후 이어서 생성하세요.'} }
        lastError = data?.error || `서버 응답 중단 (HTTP ${status})`
        const retryable = !data || data.retryable === true || (data.retryable !== false && [408, 429, 502, 503, 504].includes(status))
        if (!retryable) return data || { success: false, error: lastError }
      } catch (err) {
        lastError = err instanceof Error && err.name === 'AbortError' ? '응답 시간 초과' : '연결이 끊겼습니다. 저장 여부를 재확인합니다.'
      } finally {
        clearTimeout(timeout)
      }
    }
    return { success: false, error: lastError + ' (실패한 주제만 다시 시작 가능)' } as Result
  }

  function handleBulkGenerateClick() {
    if (bulkRunning || topicGenerating) return
    if (generatedTopics.some(t => t.status !== 'done' && t.status !== 'skipped') && !confirm('미완료 주제가 있습니다. 새 목록을 만들면 기존 미완료 목록은 교체됩니다. 계속하시겠습니까?')) return
    setSelectedCategories(new Set())
    setShowCategoryPicker(true)
  }

  async function handleBulkGenerate(categories: string[]) {
    if (bulkRunning || topicGenerating) return
    setShowCategoryPicker(false)

    // === 1단계: AI 주제 생성 ===
    setTopicGenerating(true)
    setGeneratedTopics([])
    setBulkResults([])
    setBulkDone(false)
    setBulkCurrent('주제 생성 중...')

    try {
      const res = await fetch('/api/generate-topics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categories, stream: true }),
        cache: 'no-store',
      })
      let data: { success?: boolean; topics?: GeneratedTopic[]; warning?: string; error?: string } = {}
      if (res.headers.get('content-type')?.includes('application/x-ndjson') && res.body) {
        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''
        while (true) {
          const { done, value } = await reader.read()
          buffer += decoder.decode(value, { stream: !done })
          const lines = buffer.split('\n')
          buffer = lines.pop() || ''
          if (done && buffer.trim()) lines.push(buffer)
          for (const line of lines) {
            if (!line.trim()) continue
            const event = JSON.parse(line)
            if (event.type === 'result') data = event.data
          }
          if (done) break
        }
      } else {
        data = await res.json().catch(() => ({ success: false, error: `서버 응답 오류 (HTTP ${res.status})` }))
      }

      if (!res.ok || !data.success || !Array.isArray(data.topics) || data.topics.length === 0) {
        alert(`주제 생성 실패: ${data.error || '알 수 없는 오류'}`)
        setTopicGenerating(false)
        setBulkCurrent('')
        return
      }

      const topics: GeneratedTopic[] = data.topics.map((t: { title: string; category: string; author: string }) => ({
        ...t,
        status: 'pending' as const,
      }))

      setGeneratedTopics(topics)
      setTopicGenerating(false)

      // 확인 메시지
      if (!confirm(`${data.warning ? `${data.warning}\n\n` : ''}AI가 ${topics.length}개 주제를 생성했습니다. 본문 생성 및 자동 게시를 시작하시겠습니까? (검토가 필요한 글은 임시저장됩니다.) (글당 1~2분 정도, 연결 중단 시 이어서 생성할 수 있습니다.)`)) {
        setBulkCurrent('')
        return
      }

      await runTopics(topics)
    } catch (err) {
      alert(`오류 발생: ${err instanceof Error ? err.message : '알 수 없는 오류'}`)
      setTopicGenerating(false)
      setBulkRunning(false)
      setBulkCurrent('')
    }
  }

  async function runTopics(topics: GeneratedTopic[]) {
    if (bulkRunning) return
    setBulkRunning(true)
    setBulkDone(false)
    setBulkCompleted(topics.filter(t => t.status === 'done').length)
    setBulkErrors(0)
    setBulkSkipped(topics.filter(t => t.status === 'skipped').length)
    setBulkTotal(topics.length)
    setBulkCurrent('본문 생성 시작...')
    setBulkResults([])
    setGeneratedTopics(topics.map(t => t.status === 'done' || t.status === 'skipped' ? t : {...t, status: 'pending', error: undefined}))
    stopRef.current = false
    try {
      for (let i = 0; i < topics.length; i++) {
        if (stopRef.current) {
          setBulkCurrent('중지됨')
          // Mark remaining as pending
          setGeneratedTopics((prev) => prev.map((t, idx) =>
            idx >= i && t.status === 'pending' ? { ...t, status: 'pending' as const } : t
          ))
          break
        }

        const topic = topics[i]
        if (topic.status === 'done' || topic.status === 'skipped') continue
        const title = topic.title
        const slug = generateSlug(title)
        const category = topic.category
        const author = topic.author || getAuthorByCategory(category)

        // Mark current topic as generating
        setGeneratedTopics((prev) => prev.map((t, idx) =>
          idx === i ? { ...t, status: 'generating' as const } : t
        ))
        setBulkCurrent(`${title} (${author})`)

        try {
          const data = await generateWithRetry(title, category, i, title, slug)

          if (data.skipped) {
            setBulkSkipped((prev) => prev + 1)
            setGeneratedTopics((prev) => prev.map((t, idx) =>
              idx === i ? { ...t, status: 'skipped' as const, error: data.reason, reviewId: data.review ? data.id : undefined } : t
            ))
            setBulkResults((prev) => [...prev, {
              type: 'skipped',
              index: i,
              topic: title,
              category,
              author,
              reason: data.reason,
              existingTitle: data.existingTitle,
            }])
          } else if (data.success) {
            setBulkCompleted((prev) => prev + 1)
            setGeneratedTopics((prev) => prev.map((t, idx) =>
              idx === i ? { ...t, status: 'done' as const, slug: data.slug, error: undefined } : t
            ))
            setBulkResults((prev) => [...prev, {
              type: 'done',
              index: i,
              topic: title,
              title: data.title,
              slug: data.slug,
              category: data.category,
              author: data.author,
            }])
          } else {
            setBulkErrors((prev) => prev + 1)
            setGeneratedTopics((prev) => prev.map((t, idx) =>
              idx === i ? { ...t, status: 'error' as const, error: data.error || '알 수 없는 오류' } : t
            ))
            setBulkResults((prev) => [...prev, {
              type: 'error',
              index: i,
              topic: title,
              category,
              author,
              error: data.error || '알 수 없는 오류',
            }])
          }
        } catch (err) {
          setBulkErrors((prev) => prev + 1)
          const errorMsg = err instanceof Error ? err.message : '네트워크 오류 (타임아웃)'
          setGeneratedTopics((prev) => prev.map((t, idx) =>
            idx === i ? { ...t, status: 'error' as const, error: errorMsg } : t
          ))
          setBulkResults((prev) => [...prev, {
            type: 'error',
            index: i,
            topic: title,
            category,
            author,
            error: errorMsg,
          }])
        }

        // Scroll log to bottom
        setTimeout(() => {
          bulkLogRef.current?.scrollTo({ top: bulkLogRef.current.scrollHeight, behavior: 'smooth' })
        }, 100)

        // Briefly pace requests
        if (i < topics.length - 1 && !stopRef.current) {
          await sleep(2500)
        }
      }

    } finally {
      setBulkDone(true)
      setBulkCurrent(stopRef.current ? '중지됨 — 미완료 주제 이어서 생성 가능' : '생성 종료')
      setBulkRunning(false)
      void fetchData()
    }
  }

  function handleStopGeneration() {
    stopRef.current = true
    setBulkCurrent('중지 요청됨...')
  }

  async function handleGeoRewrite(postId: number) {
    if (geoRewriting) return
    setGeoRewriting(true)
    setGeoPostId(postId)
    setGeoResult('')
    try {
      const res = await fetch('/api/geo-rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setGeoResult(`"${data.title}" GEO 리라이트 완료`)
        fetchData()
      } else {
        setGeoResult(`오류: ${data.error}`)
      }
    } catch {
      setGeoResult('GEO 리라이트 중 오류가 발생했습니다.')
    } finally {
      setGeoRewriting(false)
      setGeoPostId(null)
    }
  }

  async function handleGeoBulkRewrite() {
    if (geoBulkRunning) return
    if (!confirm('모든 게시된 블로그 글을 GEO 규칙에 맞게 리라이트합니다. 원본이 덮어쓰여집니다. 진행하시겠습니까?')) return

    setGeoBulkRunning(true)
    setGeoBulkCompleted(0)
    setGeoBulkErrors(0)
    setGeoResult('')
    geoBulkStopRef.current = false

    try {
      const { data: targetPosts } = await supabase
        .from('blog_posts')
        .select('id, title')
        .eq('status', 'published')
        .order('created_at', { ascending: true })

      const targets = targetPosts || []
      if (targets.length === 0) {
        setGeoResult('리라이트할 글이 없습니다.')
        setGeoBulkRunning(false)
        return
      }

      setGeoBulkTotal(targets.length)
      let successCount = 0
      let errorCount = 0

      for (let i = 0; i < targets.length; i++) {
        if (geoBulkStopRef.current) {
          setGeoBulkCurrent('중지됨')
          break
        }

        const post = targets[i]
        setGeoBulkCurrent(`${i + 1}/${targets.length} - ${post.title}`)

        try {
          const res = await fetch('/api/geo-rewrite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ postId: post.id }),
          })
          const data = await res.json()
          if (res.ok && data.success) {
            successCount++
            setGeoBulkCompleted(successCount)
          } else {
            errorCount++
            setGeoBulkErrors(errorCount)
          }
        } catch {
          errorCount++
          setGeoBulkErrors(errorCount)
        }

        if (i < targets.length - 1 && !geoBulkStopRef.current) {
          await sleep(3000)
        }
      }

      setGeoBulkCurrent('')
      setGeoResult(`GEO 리라이트 완료: ${successCount}개 성공, ${errorCount}개 실패`)
      fetchData()
    } catch {
      setGeoResult('GEO 리라이트 중 오류가 발생했습니다.')
    } finally {
      setGeoBulkRunning(false)
    }
  }

  // ── SEO 최적화 핸들러 ──
  function toggleSelectPost(id: number) {
    setSelectedPosts((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleSelectAll() {
    if (selectedPosts.size === filteredPosts.length) {
      setSelectedPosts(new Set())
    } else {
      setSelectedPosts(new Set(filteredPosts.map((p) => p.id)))
    }
  }

  async function handleSeoOptimize(postId: number) {
    if (seoOptimizing || seoBulkRunning) return
    if (!confirm('기존 글을 SEO 규칙에 맞게 수정합니다. 진행할까요?')) return

    setSeoOptimizing(true)
    setSeoPostId(postId)
    setSeoResult('')
    try {
      const res = await fetch('/api/optimize-blog-seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setSeoPreview(data)
        setShowSeoModal(true)
      } else {
        setSeoResult(`오류: ${data.error}`)
      }
    } catch {
      setSeoResult('SEO 최적화 중 오류가 발생했습니다.')
    } finally {
      setSeoOptimizing(false)
      setSeoPostId(null)
    }
  }

  async function handleSeoBulkOptimize() {
    const ids = Array.from(selectedPosts)
    if (ids.length === 0) {
      alert('글을 선택해주세요.')
      return
    }
    if (!confirm(`선택한 ${ids.length}개 글을 SEO 최적화합니다. 진행할까요?`)) return

    setSeoBulkRunning(true)
    setSeoBulkTotal(ids.length)
    setSeoBulkCompleted(0)
    setSeoBulkErrors(0)
    setSeoBulkCurrent('')
    setSeoResult('')
    seoBulkStopRef.current = false

    let successCount = 0
    let errorCount = 0

    for (let i = 0; i < ids.length; i++) {
      if (seoBulkStopRef.current) {
        setSeoBulkCurrent('중지됨')
        break
      }

      const id = ids[i]
      const post = posts.find((p) => p.id === id)
      setSeoBulkCurrent(`${i + 1}/${ids.length} - ${post?.title || id}`)

      try {
        // Generate optimized content
        const res = await fetch('/api/optimize-blog-seo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ postId: id }),
        })
        const data = await res.json()

        if (res.ok && data.success) {
          // Auto-apply in bulk mode
          const applyRes = await fetch('/api/optimize-blog-seo', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              postId: id,
              title: data.optimized.title,
              content: data.optimized.content,
              description: data.optimized.description,
              tags: data.optimized.tags,
            }),
          })
          const applyData = await applyRes.json()
          if (applyData.success) {
            successCount++
            setSeoBulkCompleted(successCount)
          } else {
            errorCount++
            setSeoBulkErrors(errorCount)
          }
        } else {
          errorCount++
          setSeoBulkErrors(errorCount)
        }
      } catch {
        errorCount++
        setSeoBulkErrors(errorCount)
      }

      // Rate limit: 5초 간격
      if (i < ids.length - 1 && !seoBulkStopRef.current) {
        await sleep(5000)
      }
    }

    setSeoBulkCurrent('')
    setSeoResult(`SEO 최적화 완료: ${successCount}개 성공, ${errorCount}개 실패 (총 ${ids.length}개)`)
    setSeoBulkRunning(false)
    setSelectedPosts(new Set())
    fetchData()
  }

  async function handleSeoApply() {
    if (!seoPreview) return
    setSeoApplying(true)
    try {
      const res = await fetch('/api/optimize-blog-seo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postId: seoPreview.postId,
          title: seoPreview.optimized.title,
          content: seoPreview.optimized.content,
          description: seoPreview.optimized.description,
          tags: seoPreview.optimized.tags,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSeoResult('수정 완료!')
        setShowSeoModal(false)
        setSeoPreview(null)
        fetchData()
      } else {
        setSeoResult(`적용 실패: ${data.error}`)
      }
    } catch {
      setSeoResult('적용 중 오류가 발생했습니다.')
    } finally {
      setSeoApplying(false)
    }
  }

  const filteredPosts = search
    ? posts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()) || p.category.includes(search))
    : posts

  const statusLabel = (status: string) => {
    switch (status) {
      case 'published': return { text: '게시됨', color: 'bg-emerald-50 text-emerald-700' }
      case 'draft': return { text: '임시저장', color: 'bg-gray-100 text-gray-600' }
      case 'scheduled': return { text: '예약', color: 'bg-blue-50 text-blue-700' }
      default: return { text: status, color: 'bg-gray-100 text-gray-600' }
    }
  }

  const bulkProcessed = bulkCompleted + bulkErrors + bulkSkipped

  return (
    <div className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Navigation Tabs */}
      <div className="flex items-center gap-6 mb-6 border-b border-gray-200 pb-3">
        <span className="text-sm font-semibold text-[#1B3B2F] border-b-2 border-[#1B3B2F] pb-3 -mb-3">
          블로그 관리
        </span>
        <Link
          href="/admin/consultations"
          className="relative text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors pb-3 -mb-3"
        >
          상담 관리
          {newConsultationCount > 0 && (
            <span className="absolute -top-1 -right-5 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-red-500 rounded-full">
              {newConsultationCount > 99 ? '99+' : newConsultationCount}
            </span>
          )}
        </Link>
        <Link
          href="/admin/paid-consultations"
          className="text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors pb-3 -mb-3"
        >
          유료 상담
        </Link>
        <Link
          href="/admin/cases"
          className="text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors pb-3 -mb-3"
        >
          성공사례
        </Link>
        <Link
          href="/admin/press"
          className="text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors pb-3 -mb-3"
        >
          언론보도
        </Link>
        <Link
          href="/admin/webtoon"
          className="text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors pb-3 -mb-3"
        >
          인스타툰
        </Link>
        <Link
          href="/admin/lawyers"
          className="text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors pb-3 -mb-3"
        >
          변호사 관리
        </Link>
        <Link
          href="/admin/seo"
          className="text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors pb-3 -mb-3"
        >
          SEO 관리
        </Link>
        <Link
          href="/admin/analytics"
          className="text-sm text-gray-500 hover:text-[#1B3B2F] transition-colors pb-3 -mb-3"
        >
          방문자 분석
        </Link>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-black">블로그 관리</h1>
          <p className="text-sm text-gray-500 mt-1">게시글을 관리하고 새로운 글을 작성하세요.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/write"
            className="px-4 py-2.5 bg-[#1B3B2F] text-white text-sm font-medium hover:bg-[#1B3B2F]/90 transition-colors"
          >
            + 새 글 작성
          </Link>
          <button
            onClick={() => {
              sessionStorage.removeItem('admin_authenticated'); fetch('/api/admin/logout', { method: 'POST' })
              router.push('/admin')
            }}
            className="px-4 py-2.5 border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            로그아웃
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: '전체 글', value: stats.total, color: 'text-black' },
          { label: '게시됨', value: stats.published, color: 'text-emerald-600' },
          { label: '임시저장', value: stats.draft, color: 'text-gray-500' },
          { label: '총 조회수', value: stats.totalViews.toLocaleString(), color: 'text-blue-600' },
        ].map((stat) => (
          <div key={stat.label} className="p-5 border border-gray-100 bg-white">
            <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Bulk Actions */}
      <div className="mb-8 p-6 border border-gray-200 bg-gray-50 rounded-lg">
        <h2 className="text-sm font-bold text-black mb-3">SEO 블로그 대량 생성 (AI 자동 주제)</h2>
        <p className="text-xs text-gray-500 mb-4">
          AI가 기존 글과 중복되지 않는 새로운 주제 30개를 자동 생성한 뒤, 각 주제별 본문을 작성합니다.
          센터별 담당 발행자, 핵심 답변, FAQ, 공식 법령 자료가 자동 적용됩니다. 검토가 필요한 법률 수치·판례 등은 임시저장됩니다.
        </p>
        <div className="flex flex-wrap items-center gap-4 mb-4 text-xs">
          <span className="px-3 py-1.5 bg-white border border-gray-200 rounded font-medium text-gray-700">
            현재 블로그 글: <span className="text-black font-bold">{existingPostCount}개</span>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleBulkGenerateClick}
            disabled={bulkRunning || topicGenerating}
            className="px-5 py-2.5 bg-[#1B3B2F] text-white text-sm font-medium hover:bg-[#1B3B2F]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded"
          >
            {topicGenerating ? '주제 생성 중...' : bulkRunning ? '본문 생성 중...' : '30개 생성'}
          </button>
          {!bulkRunning && !topicGenerating && generatedTopics.some(t => t.status !== 'done' && t.status !== 'skipped') && (
            <button onClick={() => runTopics(generatedTopics)} className="px-5 py-2.5 border border-[#1B3B2F] text-[#1B3B2F] text-sm font-medium rounded">
              미완료·실패 주제 이어서 생성
            </button>
          )}
          {bulkRunning && (
            <button
              onClick={handleStopGeneration}
              className="px-5 py-2.5 bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors rounded"
            >
              중지
            </button>
          )}
          <button
            onClick={handleThumbnailReassign}
            disabled={bulkRunning || thumbnailUpdating}
            className="px-5 py-2.5 border border-[#1B3B2F] text-[#1B3B2F] text-sm font-medium hover:bg-[#1B3B2F]/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded"
          >
            {thumbnailUpdating ? '재할당 중...' : '블로그 썸네일 재할당'}
          </button>
          <button
            onClick={handleNaverBulkGenerate}
            disabled={bulkRunning || naverUpdating}
            className="px-5 py-2.5 border border-green-600 text-green-700 text-sm font-medium hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded"
          >
            {naverUpdating ? '생성 중...' : '네이버 콘텐츠 일괄 생성'}
          </button>
          <button
            onClick={() => setShowDeleteModal(true)}
            disabled={bulkRunning}
            className="px-5 py-2.5 border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded"
          >
            기존 글 전체 삭제
          </button>
        </div>
        {thumbnailResult && (
          <p className="mt-3 text-xs text-gray-600">{thumbnailResult}</p>
        )}
        {/* Naver progress */}
        {naverUpdating && naverTotal > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-600 rounded-full transition-all duration-300"
                  style={{ width: `${((naverCompleted + naverErrors) / naverTotal) * 100}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-black whitespace-nowrap">
                {naverCompleted + naverErrors} / {naverTotal}
              </span>
            </div>
            <p className="text-xs text-gray-500 animate-pulse">{naverCurrent}</p>
          </div>
        )}
        {naverResult && (
          <p className="mt-3 text-xs text-gray-600 font-medium">{naverResult}</p>
        )}
        {naverFailedList.length > 0 && (
          <div className="mt-2 text-xs text-red-500 space-y-1">
            {naverFailedList.map((f) => (
              <p key={f.id}>- [{f.id}] {f.title}: {f.error}</p>
            ))}
          </div>
        )}

        {/* AI Generated Topics Preview */}
        {(topicGenerating || generatedTopics.length > 0) && (
          <div className="mt-5">
            <h3 className="text-xs font-bold text-gray-700 mb-2">
              {topicGenerating ? (
                <span className="animate-pulse">AI 주제 생성 중...</span>
              ) : (
                `AI 생성 주제 (${generatedTopics.length}개)`
              )}
            </h3>
            {generatedTopics.length > 0 && (
              <div className="max-h-72 overflow-y-auto border border-gray-200 bg-white rounded text-xs divide-y divide-gray-100">
                {generatedTopics.map((t, i) => (
                  <div key={i} className={`px-3 py-2.5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between ${
                    t.status === 'error' ? 'bg-red-50' :
                    t.status === 'skipped' ? 'bg-amber-50' :
                    t.status === 'done' ? 'bg-emerald-50/30' :
                    t.status === 'generating' ? 'bg-blue-50' : ''
                  }`}>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex-shrink-0 w-5 text-center">
                        {t.status === 'done' ? (
                          <span className="text-emerald-500">&#10003;</span>
                        ) : t.status === 'error' ? (
                          <span className="text-red-500">&#10007;</span>
                        ) : t.status === 'skipped' ? (
                          <span className="text-amber-500">&#8722;</span>
                        ) : t.status === 'generating' ? (
                          <span className="text-blue-500 animate-spin inline-block">&#9696;</span>
                        ) : (
                          <span className="text-gray-300">{i + 1}</span>
                        )}
                      </span>
                      <span className={`break-words ${t.status === 'done' ? 'font-medium text-black' : t.status === 'error' ? 'text-red-600' : 'text-gray-700'}`}>
                        {t.title}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0 pl-7 sm:pl-0">
                      <span className="text-gray-500">{t.category}</span>
                      <span className="text-gray-400">{t.author}</span>
                      {t.error && (t.status === 'error' || t.status === 'skipped') && (
                        <span className="text-red-600 break-words">{t.error}</span>
                      )}
                      {t.status === 'skipped' && t.reviewId && <Link href={'/admin/write?id='+t.reviewId} className="text-amber-800 underline font-medium">검토용 글 열기</Link>}
                      {t.status === 'done' && t.slug && <Link href={'/blog/' + encodeURIComponent(t.slug)} target="_blank" className="text-[#1B3B2F] underline font-medium">공개 글 보기</Link>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Progress UI */}
        {(bulkRunning || bulkDone) && (
          <div className="mt-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1B3B2F] rounded-full transition-all duration-500"
                  style={{ width: `${bulkTotal > 0 ? (bulkProcessed / bulkTotal) * 100 : 0}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-black whitespace-nowrap">
                {bulkProcessed} / {bulkTotal}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mb-3">
              <span className="text-emerald-600 font-medium">공개 게시: {bulkCompleted}</span>
              {bulkSkipped > 0 && <span className="text-amber-600 font-medium">검토 대기·중복: {bulkSkipped}</span>}
              {bulkErrors > 0 && <span className="text-red-500 font-medium">실패: {bulkErrors}</span>}
              {bulkRunning && <span className="animate-pulse">생성 중: {bulkCurrent}</span>}
              {bulkDone && <span className="text-[#1B3B2F] font-semibold">{bulkCurrent}</span>}
            </div>

            <div
              ref={bulkLogRef}
              className="max-h-64 overflow-y-auto border border-gray-200 bg-white rounded text-xs divide-y divide-gray-100"
            >
              {bulkResults.map((r, i) => (
                <div key={i} className={`px-4 py-2.5 flex items-center justify-between ${r.type === 'error' ? 'bg-red-50' : r.type === 'skipped' ? 'bg-amber-50' : ''}`}>
                  {r.type === 'done' ? (
                    <>
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-emerald-500 flex-shrink-0">&#10003;</span>
                        <span className="font-medium text-black truncate">{r.title}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                        <span className="text-gray-400">{r.category}</span>
                        <span className="text-gray-400">{r.author}</span>
                      </div>
                    </>
                  ) : r.type === 'skipped' ? (
                    <>
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-amber-500 flex-shrink-0">&#8722;</span>
                        <span className="text-amber-700 truncate">{r.topic}</span>
                      </div>
                      <span className="text-amber-500 flex-shrink-0 ml-3">{r.reason}</span>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-red-500 flex-shrink-0">&#10007;</span>
                        <span className="text-red-600 truncate">{r.topic}</span>
                      </div>
                      <span className="text-red-400 flex-shrink-0 ml-3">{r.error}</span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Book Cover Image Setting */}
      <div className="mb-8 p-6 border border-gray-200 bg-gray-50 rounded-lg">
        <h2 className="text-sm font-bold text-black mb-3">《피해자 감별사회》 표지 이미지</h2>
        <p className="text-xs text-gray-500 mb-4">성범죄센터 페이지에 표시될 책 표지 이미지를 업로드하세요.</p>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (!file) return
              try {
                const formData = new FormData()
                formData.append('file', file)
                const uploadRes = await fetch('/api/upload-image', { method: 'POST', body: formData })
                const uploadData = await uploadRes.json()
                if (uploadData.error) { alert(uploadData.error); return }
                await fetch('/api/site-settings', {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ key: 'book_cover_image', value: uploadData.url }),
                })
                alert('표지 이미지가 업로드되었습니다.')
              } catch { alert('업로드 실패') }
            }}
            className="text-xs"
          />
        </div>
      </div>

      {/* GEO Rewrite Section */}
      <div className="mb-8 p-6 border border-purple-200 bg-purple-50/50 rounded-lg">
        <h2 className="text-sm font-bold text-purple-900 mb-1">GEO 리라이트</h2>
        <p className="text-xs text-purple-600 mb-4">
          기존 블로그 글에 법조문 인용, Entity Linking, Q&A 섹션을 추가하여 AI 검색엔진 최적화를 강화합니다.
          새로 생성하는 글에는 자동 적용됩니다.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleGeoBulkRewrite}
            disabled={geoBulkRunning || bulkRunning}
            className="px-5 py-2.5 bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded"
          >
            {geoBulkRunning ? 'GEO 리라이트 중...' : '전체 글 GEO 리라이트'}
          </button>
          {geoBulkRunning && (
            <button
              onClick={() => { geoBulkStopRef.current = true; setGeoBulkCurrent('중지 요청됨...') }}
              className="px-5 py-2.5 bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors rounded"
            >
              중지
            </button>
          )}
        </div>
        {geoBulkRunning && geoBulkTotal > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex-1 h-3 bg-purple-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-600 rounded-full transition-all duration-300"
                  style={{ width: `${((geoBulkCompleted + geoBulkErrors) / geoBulkTotal) * 100}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-black whitespace-nowrap">
                {geoBulkCompleted + geoBulkErrors} / {geoBulkTotal}
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="text-emerald-600 font-medium">성공: {geoBulkCompleted}</span>
              {geoBulkErrors > 0 && <span className="text-red-500 font-medium">실패: {geoBulkErrors}</span>}
              <span className="animate-pulse">{geoBulkCurrent}</span>
            </div>
          </div>
        )}
        {geoResult && (
          <p className="mt-3 text-xs text-purple-800 font-medium">{geoResult}</p>
        )}
      </div>

      {/* SEO Optimization Section */}
      <div className="mb-8 p-6 border border-blue-200 bg-blue-50/50 rounded-lg">
        <h2 className="text-sm font-bold text-blue-900 mb-1">SEO 최적화 수정</h2>
        <p className="text-xs text-blue-600 mb-4">
          기존 블로그 글의 제목, 본문 구조, 키워드, 메타 정보를 SEO 규칙에 맞게 리라이트합니다.
          개별 글은 아래 목록에서 &quot;SEO&quot; 버튼으로, 여러 글은 체크박스 선택 후 일괄 수정할 수 있습니다.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleSeoBulkOptimize}
            disabled={seoBulkRunning || seoOptimizing || selectedPosts.size === 0}
            className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded"
          >
            {seoBulkRunning ? 'SEO 최적화 중...' : `선택한 ${selectedPosts.size}개 글 SEO 최적화`}
          </button>
          {seoBulkRunning && (
            <button
              onClick={() => { seoBulkStopRef.current = true; setSeoBulkCurrent('중지 요청됨...') }}
              className="px-5 py-2.5 bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors rounded"
            >
              중지
            </button>
          )}
          {selectedPosts.size > 0 && !seoBulkRunning && (
            <span className="text-xs text-blue-600 font-medium">{selectedPosts.size}개 선택됨</span>
          )}
        </div>
        {seoBulkRunning && seoBulkTotal > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex-1 h-3 bg-blue-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-300"
                  style={{ width: `${((seoBulkCompleted + seoBulkErrors) / seoBulkTotal) * 100}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-black whitespace-nowrap">
                {seoBulkCompleted + seoBulkErrors} / {seoBulkTotal}
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="text-emerald-600 font-medium">성공: {seoBulkCompleted}</span>
              {seoBulkErrors > 0 && <span className="text-red-500 font-medium">실패: {seoBulkErrors}</span>}
              <span className="animate-pulse">{seoBulkCurrent}</span>
            </div>
          </div>
        )}
        {seoResult && (
          <p className="mt-3 text-xs text-blue-800 font-medium">{seoResult}</p>
        )}
      </div>

      {/* SEO Before/After Modal */}
      {showSeoModal && seoPreview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-bold text-black">SEO 최적화 미리보기</h3>
              <button
                onClick={() => { setShowSeoModal(false); setSeoPreview(null) }}
                className="text-gray-400 hover:text-black transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Before */}
                <div>
                  <h4 className="text-sm font-bold text-red-600 mb-3 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-400" /> 수정 전
                  </h4>
                  <div className="border border-gray-200 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">제목</p>
                      <p className="text-sm font-medium text-black">{seoPreview.original.title}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">설명</p>
                      <p className="text-xs text-gray-600">{seoPreview.original.description || '(없음)'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">태그</p>
                      <div className="flex flex-wrap gap-1">
                        {(seoPreview.original.tags || []).map((tag, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">본문 미리보기</p>
                      <div className="text-xs text-gray-600 max-h-60 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                        {seoPreview.original.content.substring(0, 1000)}
                        {seoPreview.original.content.length > 1000 && '...'}
                      </div>
                    </div>
                  </div>
                </div>
                {/* After */}
                <div>
                  <h4 className="text-sm font-bold text-emerald-600 mb-3 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" /> 수정 후
                  </h4>
                  <div className="border border-emerald-200 rounded-lg p-4 space-y-3 bg-emerald-50/30">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">제목</p>
                      <p className="text-sm font-medium text-black">{seoPreview.optimized.title}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">설명</p>
                      <p className="text-xs text-gray-600">{seoPreview.optimized.description || '(없음)'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">태그</p>
                      <div className="flex flex-wrap gap-1">
                        {(seoPreview.optimized.tags || []).map((tag, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">본문 미리보기</p>
                      <div className="text-xs text-gray-600 max-h-60 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                        {seoPreview.optimized.content.substring(0, 1000)}
                        {seoPreview.optimized.content.length > 1000 && '...'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => { setShowSeoModal(false); setSeoPreview(null) }}
                disabled={seoApplying}
                className="px-5 py-2.5 border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors rounded"
              >
                취소
              </button>
              <button
                onClick={handleSeoApply}
                disabled={seoApplying}
                className="px-5 py-2.5 bg-[#1B3B2F] text-white text-sm font-medium hover:bg-[#1B3B2F]/90 disabled:opacity-50 transition-colors rounded"
              >
                {seoApplying ? '적용 중...' : '적용'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Picker Modal */}
      {showCategoryPicker && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-4" onClick={() => setShowCategoryPicker(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="blog-topic-title" className="bg-white rounded-xl w-full max-w-xl shadow-2xl flex flex-col min-h-0 max-h-[calc(100dvh-24px)] sm:max-h-[85dvh]" onClick={e => e.stopPropagation()}>
            <div className="shrink-0 px-5 pt-5 pb-3 sm:px-7 sm:pt-6 border-b border-gray-100">
              <h3 id="blog-topic-title" className="text-lg font-bold text-black">블로그 주제 선택</h3>
              <p className="text-sm text-gray-500 mt-2">홈페이지에 게시된 센터를 눌러 하위 전문 분야를 선택하세요. 총 30개 주제를 배분합니다.</p>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-3 sm:px-7" style={{WebkitOverflowScrolling:'touch'}}>
              {BLOG_TOPIC_CENTERS.map(center => {
                const isOpen = expandedTopicCenters.has(center.key)
                const children = CENTER_CATEGORIES.filter(item => item.parentKey === center.key)
                const selectedCount = children.filter(item => selectedCategories.has(item.key)).length
                return (
                  <div key={center.key} className="border-b border-gray-200">
                    <button type="button" aria-expanded={isOpen} onClick={() => setExpandedTopicCenters(prev => {
                      const next = new Set(prev)
                      if (next.has(center.key)) next.delete(center.key)
                      else next.add(center.key)
                      return next
                    })} className="w-full flex items-center justify-between gap-2 text-left py-4">
                      <span className="font-semibold text-[#1B3B2F] text-sm">{center.key}
                        <span className="ml-2 text-xs text-gray-400 font-normal">{selectedCount ? `${selectedCount}개 선택 / ` : ''}{children.length}개 하위 분야</span>
                      </span>
                      <span aria-hidden="true" className="text-xl text-[#1B3B2F]">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="pl-2 pb-4 space-y-2">
                        <button type="button" className="text-xs text-[#1B3B2F] underline py-1" onClick={() => setSelectedCategories(prev => {
                          const next = new Set(prev)
                          const allSelected = children.every(item => next.has(item.key))
                          children.forEach(item => allSelected ? next.delete(item.key) : next.add(item.key))
                          return next
                        })}>{children.every(item => selectedCategories.has(item.key)) ? '이 센터 전체 해제' : '이 센터 전체 선택'}</button>
                        {children.map(item => (
                          <label key={item.key} className="flex items-start gap-3 rounded border border-gray-200 p-3 cursor-pointer hover:bg-gray-50">
                            <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#1B3B2F]" checked={selectedCategories.has(item.key)} onChange={() => setSelectedCategories(prev => {
                              const next = new Set(prev)
                              if (next.has(item.key)) next.delete(item.key)
                              else next.add(item.key)
                              return next
                            })}/>
                            <span className="flex-1 text-sm text-gray-800">{item.label}<span className="block mt-1 text-xs text-gray-400">{item.author}</span></span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="shrink-0 border-t border-gray-200 bg-white px-5 py-4 sm:px-7 flex items-center justify-between gap-3">
              <button type="button" className="text-xs text-[#1B3B2F] underline shrink-0" onClick={() => setSelectedCategories(prev => prev.size === BLOG_TOPIC_CATEGORY_KEYS.length ? new Set() : new Set(BLOG_TOPIC_CATEGORY_KEYS))}>{selectedCategories.size === BLOG_TOPIC_CATEGORY_KEYS.length ? '전체 해제' : '전체 선택'}</button>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setShowCategoryPicker(false)} className="px-3 py-2.5 text-sm border rounded">취소</button>
                <button type="button" disabled={!selectedCategories.size} onClick={() => handleBulkGenerate(Array.from(selectedCategories))} className="px-4 py-2.5 text-sm text-white bg-[#1B3B2F] rounded disabled:opacity-50">{selectedCategories.size ? `${selectedCategories.size}개 분야로 30개 생성` : '분야를 선택하세요'}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete All Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-bold text-black mb-2">블로그 글 전체 삭제</h3>
            <p className="text-sm text-gray-500 mb-1">
              현재 {stats.total}개의 글이 있습니다.
            </p>
            <p className="text-sm text-red-500 font-medium mb-6">
              이 작업은 되돌릴 수 없습니다. 모든 블로그 글이 영구 삭제됩니다.
            </p>
            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={deletingAll}
                className="px-5 py-2.5 border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors rounded"
              >
                취소
              </button>
              <button
                onClick={handleDeleteAll}
                disabled={deletingAll}
                className="px-5 py-2.5 bg-red-600 text-white text-sm font-medium hover:bg-red-700 disabled:opacity-50 transition-colors rounded"
              >
                {deletingAll ? '삭제 중...' : '전체 삭제'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-6">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="제목 또는 카테고리로 검색..."
          className="w-full pl-10 pr-4 py-3 border border-gray-200 text-sm focus:outline-none focus:border-[#1B3B2F] transition-colors"
        />
      </div>

      {/* Posts Table */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="animate-pulse h-16 bg-gray-50 border border-gray-100" />
          ))}
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-sm">
            {search ? '검색 결과가 없습니다.' : '아직 작성된 글이 없습니다.'}
          </p>
          <Link href="/admin/write" className="inline-block mt-4 text-sm text-[#1B3B2F] font-medium hover:underline">
            첫 번째 글 작성하기
          </Link>
        </div>
      ) : (
        <div className="border border-gray-100 divide-y divide-gray-100 bg-white">
          <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-5 py-3 bg-gray-50 text-xs font-medium text-gray-500 items-center">
            <div className="col-span-1 flex items-center gap-2">
              <input
                type="checkbox"
                checked={filteredPosts.length > 0 && selectedPosts.size === filteredPosts.length}
                onChange={toggleSelectAll}
                className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <span>선택</span>
            </div>
            <div className="col-span-3">제목</div>
            <div className="col-span-1">카테고리</div>
            <div className="col-span-1">상태</div>
            <div className="col-span-1">네이버</div>
            <div className="col-span-1 text-right">조회</div>
            <div className="col-span-1">날짜</div>
            <div className="col-span-3 text-right">관리</div>
          </div>

          {filteredPosts.map((post) => {
            const s = statusLabel(post.status)
            return (
              <div
                key={post.id}
                className={`grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-5 py-4 hover:bg-gray-50 transition-colors items-center ${
                  selectedPosts.has(post.id) ? 'bg-blue-50/50' : ''
                }`}
              >
                <div className="col-span-1 hidden sm:flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedPosts.has(post.id)}
                    onChange={() => toggleSelectPost(post.id)}
                    className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                </div>
                <div className="col-span-3">
                  <Link
                    href={`/admin/write?id=${post.id}`}
                    className="text-sm font-medium text-black hover:text-[#1B3B2F] transition-colors line-clamp-1"
                  >
                    {post.title}
                  </Link>
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-1 sm:hidden">
                    {post.category} · {s.text} · 조회 {post.view_count}
                  </p>
                </div>
                <div className="col-span-1 hidden sm:block">
                  <span className="text-xs text-gray-600">{post.category}</span>
                </div>
                <div className="col-span-1 hidden sm:block">
                  <span className={`inline-block text-xs px-2 py-0.5 ${s.color}`}>{s.text}</span>
                </div>
                <div className="col-span-1 hidden sm:block">
                  <button
                    onClick={() => toggleNaverPublished(post)}
                    className={`inline-block text-xs px-2 py-0.5 cursor-pointer transition-colors ${
                      post.naver_published
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    {post.naver_published ? '발행됨' : '미발행'}
                  </button>
                </div>
                <div className="col-span-1 hidden sm:block text-right">
                  <span className="text-xs text-gray-500">{post.view_count}</span>
                </div>
                <div className="col-span-1 hidden sm:block">
                  <span className="text-xs text-gray-400">
                    {formatDate(post.published_at || post.created_at)}
                  </span>
                </div>
                <div className="col-span-3 flex justify-end gap-2">
                  <button
                    onClick={() => handleSeoOptimize(post.id)}
                    disabled={seoOptimizing || seoBulkRunning}
                    className="text-xs text-blue-500 hover:text-blue-700 disabled:opacity-50 transition-colors font-medium"
                  >
                    {seoPostId === post.id ? '...' : 'SEO'}
                  </button>
                  <button
                    onClick={() => handleGeoRewrite(post.id)}
                    disabled={geoRewriting || geoBulkRunning}
                    className="text-xs text-purple-500 hover:text-purple-700 disabled:opacity-50 transition-colors"
                  >
                    {geoPostId === post.id ? '...' : 'GEO'}
                  </button>
                  <Link
                    href={`/admin/write?id=${post.id}`}
                    className="text-xs text-gray-500 hover:text-[#1B3B2F] transition-colors"
                  >
                    수정
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id)}
                    disabled={deleting === post.id}
                    className="text-xs text-red-400 hover:text-red-600 disabled:opacity-50 transition-colors"
                  >
                    {deleting === post.id ? '...' : '삭제'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
