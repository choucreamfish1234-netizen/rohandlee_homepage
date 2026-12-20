import {
  MAIN_BLOG_CENTER_CATEGORIES,
  VICTIM_BLOG_CENTER_CATEGORIES,
  BLOG_TOPIC_SUBCATEGORIES,
} from '@/data/blog-center-categories'

export const VICTIM_BLOG_KEY = '피해자 전문센터'
export const PUBLIC_BLOG_CATEGORIES = ['전체', ...MAIN_BLOG_CENTER_CATEGORIES.map(c => c.key)]
export const PUBLIC_VICTIM_SUBCATEGORIES = VICTIM_BLOG_CENTER_CATEGORIES.map(c => ({
  key: VICTIM_BLOG_KEY + ' · ' + c.label,
  label: c.label,
  href: c.href,
}))

// Preserve historical category names used by articles before the renewal.
// An overlapping legacy topic can appear in both relevant main centers.
const victimLegacy: Record<string, string[]> = {
  '성범죄 피해자 전담센터': ['성범죄'],
  '금융사기 피해자 전담센터': ['재산범죄'],
  '신체범죄 피해 전담센터': ['신체범죄'],
  '부동산 피해 전담센터': ['부동산'],
  '손해배상 전담센터': ['손해배상'],
  '기업법무·개인정보보호센터': ['개인정보보호'],
  '학교폭력 전문센터': ['학교폭력'],
}

const mainLegacy: Record<string, string[]> = {
  '형사사건': ['형사대응', '명예훼손'],
  '민사·가사': ['부동산', '손해배상', '채무구제'],
  '채권추심': ['재산회복', '재산회복 전담센터'],
  '기업법무': ['개인정보보호'],
  [VICTIM_BLOG_KEY]: ['명예훼손'],
}

function unique(values: string[]) { return Array.from(new Set(values)) }

export function canonicalVictimSubcategory(category: string) {
  return PUBLIC_VICTIM_SUBCATEGORIES.find(c =>
    c.key === category || c.label === category || (victimLegacy[c.label] || []).includes(category))
}

/** Public filter values. null means no category restriction. */
export function expandedPublicBlogCategories(category: string): string[] | null {
  if (category === '전체') return null
  if (MAIN_BLOG_CENTER_CATEGORIES.some(c => c.key === category)) {
    const children = BLOG_TOPIC_SUBCATEGORIES.filter(c => c.parentKey === category).map(c => c.key)
    if (category === VICTIM_BLOG_KEY) {
      return unique([category, ...children, ...PUBLIC_VICTIM_SUBCATEGORIES.flatMap(c =>
        [c.label, ...(victimLegacy[c.label] || [])]), ...(mainLegacy[category] || [])])
    }
    return unique([category, ...children, ...(mainLegacy[category] || [])])
  }
  const victim = canonicalVictimSubcategory(category)
  if (victim && (victim.key === category || victim.label === category)) {
    return unique([victim.key, victim.label, ...(victimLegacy[victim.label] || [])])
  }
  // Preserve old recovery articles in the actual collection process category.
  if (category === '채권추심 · 가압류·강제집행·회수 절차') return [category, '재산회복', '재산회복 전담센터', '채무구제']
  // Existing deep category URLs retain their exact historical filter.
  return [category]
}

export function publicBlogSelection(category: string): { main: string; victimSub: string | null } {
  if (PUBLIC_BLOG_CATEGORIES.includes(category)) return {main:category, victimSub:null}
  const victim = canonicalVictimSubcategory(category)
  if (victim) return {main:VICTIM_BLOG_KEY, victimSub:victim.key}
  const sub = BLOG_TOPIC_SUBCATEGORIES.find(c => c.key === category)
  if (sub) return {main:sub.parentKey, victimSub:null}
  const main = Object.entries(mainLegacy).find(([,aliases])=>aliases.includes(category))
  return {main:main?.[0] || (category === '법률정보' ? '형사사건' : '전체'), victimSub:null}
}

/** Curated articles use legacy series categories and explicit related-center paths. */
export function isEditorialGuideInPublicFilter(category: string, guideCategory: string, link?: string) {
  const keys = expandedPublicBlogCategories(category)
  if (!keys || keys.includes(guideCategory)) return true
  const exact = BLOG_TOPIC_SUBCATEGORIES.find(c => c.key === category)
  if (exact && link === exact.href) return true
  if (category === '보이스피싱' && link && (link === '/voice-phishing' || link.startsWith('/voice-phishing/'))) return true
  return false
}

export function showDetentionGuides(category: string) {
  return category === '전체' || category === '법률정보' || category === '형사사건' ||
    category === '형사대응' || category === '형사사건 · 구속영장·긴급체포'
}
