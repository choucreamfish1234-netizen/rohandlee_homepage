/**
 * Single source of truth for administrator blog topic selection.
 * Mirrors the seven homepage practice areas and eleven victim sub-centers.
 * Keep stored category keys stable; old blog categories remain readable.
 */
export type BlogCenterCategory = {
  key: string
  label: string
  group: 'main' | 'victim'
  href: string
  author: string
}

export const MAIN_BLOG_CENTER_CATEGORIES: BlogCenterCategory[] = [
  { key: '형사사건', label: '형사사건', group: 'main', href: '/defense', author: '이유림 변호사' },
  { key: '민사·가사', label: '민사·가사', group: 'main', href: '/civil', author: '이유림 변호사' },
  { key: '채권추심', label: '채권추심', group: 'main', href: '/collection', author: '노채은 변호사' },
  { key: '가상자산·코인', label: '가상자산·코인', group: 'main', href: '/crypto', author: '노채은 변호사' },
  { key: '보이스피싱', label: '보이스피싱', group: 'main', href: '/voice-phishing', author: '노채은 변호사' },
  { key: '기업법무', label: '기업법무', group: 'main', href: '/business', author: '노채은 변호사' },
  { key: '피해자 전문센터', label: '피해자 전문센터', group: 'main', href: '/centers', author: '이유림 변호사' },
]

export const VICTIM_BLOG_CENTER_CATEGORIES: BlogCenterCategory[] = [
  { key: '성범죄 피해자 전담센터', label: '성범죄 피해자 전담센터', group: 'victim', href: '/centers/sexual-crime', author: '이유림 변호사' },
  { key: '금융사기 피해자 전담센터', label: '금융사기 피해자 전담센터', group: 'victim', href: '/centers/financial-fraud', author: '노채은 변호사' },
  { key: '신체범죄 피해 전담센터', label: '신체범죄 피해 전담센터', group: 'victim', href: '/centers/physical-crime', author: '이유림 변호사' },
  { key: '이혼·가사 전담센터', label: '이혼·가사 전담센터', group: 'victim', href: '/centers/divorce', author: '이유림 변호사' },
  { key: '부동산 피해 전담센터', label: '부동산 피해 전담센터', group: 'victim', href: '/centers/real-estate', author: '노채은 변호사' },
  { key: '재산회복 전담센터', label: '재산회복 전담센터', group: 'victim', href: '/centers/asset-recovery', author: '노채은 변호사' },
  { key: '손해배상 전담센터', label: '손해배상 전담센터', group: 'victim', href: '/centers/damages', author: '이유림 변호사' },
  { key: '기업법무·개인정보보호센터', label: '기업법무·개인정보보호센터', group: 'victim', href: '/centers/corporate', author: '이유림 변호사' },
  { key: '학교폭력 전문센터', label: '학교폭력 전문센터', group: 'victim', href: '/centers/school-violence', author: '이유림 변호사' },
  { key: '외국인 범죄피해 지원센터', label: '외국인 범죄피해 지원센터', group: 'victim', href: '/centers/foreign-victim', author: '이유림 변호사' },
  { key: '성소수자 범죄피해 지원센터', label: '성소수자 범죄피해 지원센터', group: 'victim', href: '/centers/lgbtq-crime', author: '이유림 변호사' },
]

export const BLOG_CENTER_CATEGORIES = [
  ...MAIN_BLOG_CENTER_CATEGORIES,
  ...VICTIM_BLOG_CENTER_CATEGORIES,
]

/** Pre-existing categories continue to display and filter old posts; no DB migration. */
export const LEGACY_BLOG_CATEGORIES = [
  '형사대응', '성범죄', '재산범죄', '신체범죄', '명예훼손',
  '개인정보보호', '부동산', '재산회복', '손해배상', '채무구제',
  '학교폭력', '법률정보', '일반',
] as const

export function isCenterBlogCategory(key: string): boolean {
  return BLOG_CENTER_CATEGORIES.some(category => category.key === key)
}

export function getCenterBlogAuthor(key: string): string | undefined {
  return BLOG_CENTER_CATEGORIES.find(category => category.key === key)?.author
}
