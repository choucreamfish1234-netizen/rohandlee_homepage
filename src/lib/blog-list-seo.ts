import { MAIN_BLOG_CENTER_CATEGORIES, VICTIM_BLOG_CENTER_CATEGORIES, BLOG_TOPIC_SUBCATEGORIES, LEGACY_BLOG_CATEGORIES } from '@/data/blog-center-categories'
import { PUBLIC_VICTIM_SUBCATEGORIES } from '@/lib/blog-category-filter'

export type BlogListParams = { page?: string | string[]; category?: string | string[]; q?: string | string[]; series?: string | string[] }

const subjects: Record<string, string> = {
  '형사사건': '경찰조사, 구속영장, 음주운전, 마약 등 피의자 대응과 재판 절차',
  '민사·가사': '계약 분쟁, 손해배상, 이혼·재산분할과 상속',
  '채권추심': '지급명령, 가압류, 강제집행과 미수금·퇴직금 회수',
  '가상자산·코인': '코인 투자사기, 러그풀, 거래소 분쟁, 토큰 발행과 가상자산 수사 대응',
  '보이스피싱': '현금 수거·전달, 계좌 지급정지와 보이스피싱 연루 사건 대응',
  '기업법무': '계약 검토, 기업 자문과 컴플라이언스',
  '피해자 전문센터': '성범죄, 금융사기, 스토킹, 학교폭력 등 피해자 보호와 권리 회복',
  '성범죄 피해자 전담센터': '성폭력 피해 신고, 증거 보전, 고소 대리와 피해자 보호',
  '금융사기 피해자 전담센터': '투자사기, 보이스피싱 등 금융사기 피해 신고와 피해금 회복',
  '신체범죄 피해 전담센터': '폭행·상해, 협박 등 신체범죄 피해 대응과 보호조치',
  '이혼·가사 전담센터': '이혼, 재산분할, 양육비와 가족관계 분쟁',
  '부동산 피해 전담센터': '전세사기, 보증금 반환과 부동산 계약 분쟁',
  '손해배상 전담센터': '불법행위에 따른 손해배상 청구와 입증 자료',
  '기업법무·개인정보보호센터': '개인정보 침해와 기업 관련 법률 분쟁',
  '학교폭력 전문센터': '학교폭력 신고, 학폭위 절차, 증거 수집과 피해학생 보호',
  '외국인 범죄피해 지원센터': '한국에서 범죄 피해를 입은 외국인의 신고와 권리 회복',
  '성소수자 범죄피해 지원센터': '동성 간 성폭력, 아웃팅 협박, 스토킹 등 피해자 보호와 대응',
}

function first(value?: string | string[]) { return Array.isArray(value) ? value[0] : value }

export function getBlogListView(params: BlogListParams) {
  const pageNumber = Number(first(params.page) || '1')
  const page = Number.isSafeInteger(pageNumber) && pageNumber > 0 && pageNumber <= 100000 ? pageNumber : 1
  const category = first(params.category) || '전체'
  const search = (first(params.q) || '').trim().slice(0, 100)
  const series = first(params.series) === 'bucheon' ? 'bucheon' : ''
  const victim = PUBLIC_VICTIM_SUBCATEGORIES.find(c => c.key === category || c.label === category)
  const topic = BLOG_TOPIC_SUBCATEGORIES.find(c => c.key === category)
  const center = MAIN_BLOG_CENTER_CATEGORIES.find(c => c.key === category) ||
    VICTIM_BLOG_CENTER_CATEGORIES.find(c => c.key === category)
  const known = category === '전체' || !!victim || !!topic || !!center ||
    (LEGACY_BLOG_CATEGORIES as readonly string[]).includes(category)
  const canonicalCategory = victim?.key || category
  const label = victim?.label || (known && category !== '전체' ? category : '')
  const heading = series ? `부천변호사 법률칼럼${label ? ' · ' + label : ''}` : label ? `${label} 법률상식` : '법률상식'
  const section = page > 1 ? ` · ${page}페이지` : ''
  const subject = subjects[label] || label || '형사·민사, 채권추심, 피해 회복 및 구치소 접견'
  const description = series ? `부천 형사·민사·여성변호사 등 분야별 법률칼럼${section}. 법률사무소 로앤이의 사건 대응 안내를 확인하세요.` : label
    ? `법률사무소 로앤이의 ${label} 법률정보${section}. ${subject} 관련 글, 사건 대응 절차와 상담 준비 자료를 확인하세요.`
    : `법률사무소 로앤이 법률상식${section}. ${subject}에 관한 법률정보와 사례 분석을 확인하세요.`
  const query = new URLSearchParams()
  if (page > 1) query.set('page', String(page))
  if (canonicalCategory !== '전체') query.set('category', canonicalCategory)
  if (series) query.set('series', series)
  if (search) query.set('q', search)
  const suffix = query.toString()
  const href = suffix ? `/blog?${suffix}` : '/blog'
  return { page, category, search, series, known, label, heading: heading + section, description, href }
}
