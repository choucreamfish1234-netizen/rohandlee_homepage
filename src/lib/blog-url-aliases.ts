// The earlier bankruptcy article migration pointed to a missing article. Preserve a
// published version when present; never send an old URL to a missing/draft article.
export const LEGACY_BANKRUPTCY_SLUG = '법인-파산-vs-개인-파산-사업-실패-후-선택-기준'
export const BANKRUPTCY_SLUG = 'corporate-vs-personal-bankruptcy'

export function bankruptcyCanonicalSlug(requested: string, published: readonly string[]): string {
  if (requested !== LEGACY_BANKRUPTCY_SLUG && requested !== BANKRUPTCY_SLUG) return requested
  if (published.includes(BANKRUPTCY_SLUG)) return BANKRUPTCY_SLUG
  if (published.includes(LEGACY_BANKRUPTCY_SLUG)) return LEGACY_BANKRUPTCY_SLUG
  return requested
}
