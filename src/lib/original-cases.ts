import type { SuccessCase } from '@/lib/cases'
import raw from '@/data/original-case-metadata.json'
import summaries from '@/data/published-case-summaries.json'

// Public media references supplied and identified as this matter by the firm.
export const SELF_DEFENSE_CASE_SLUG = '쌍방폭행-사건-정당방위-인정-불송치-성공사례'
export const SELF_DEFENSE_CASE_TITLE = '쌍방폭행 정당방위 인정·불송치(죄가안됨) 성공사례'
export const SELF_DEFENSE_CASE_UPDATED = '2026-12-23'
export const selfDefenseMediaSources = [
  { name: 'MBC 김종배의 시선집중', url: 'https://www.youtube.com/watch?v=f6svOQUTyME', action: '방송 영상 보기' },
  { name: '에듀동아', url: 'https://edu.donga.com/news/articleView.html?idxno=105136', action: '기사 원문 보기' },
] as const
export const selfDefenseCaseHref = '/cases/' + encodeURIComponent(SELF_DEFENSE_CASE_SLUG)

export const originalMetadata = raw as unknown as Record<string, Partial<SuccessCase>>
export const caseAliases: Record<string,string> = {
  "voicephishing-7cases-dismissed": "voicephishing-not-guilty",
  "self-defense-dismissed": "쌍방폭행-사건-정당방위-인정-불송치-성공사례",
  "sexual-crime-settlement-revoked": "가해자에게-합의서를-써준-상황-합의서-철회하고-처벌된-사",
  "school-violence-counter-report": "school-violence-cross-report-response"
}
export function canonicalCaseSlug(slug: string): string { return caseAliases[slug] || slug }
export function originalCaseDefaults(c: Pick<SuccessCase,'slug'|'center_categories'>): Partial<SuccessCase> {
  // Current route paths in stored categories indicate an administrator has saved the new taxonomy.
  return c.center_categories?.some(v => v.startsWith('/')) ? {} : originalMetadata[c.slug] || {}
}
export function normalizeOriginalCase(c: SuccessCase): SuccessCase {
  const data = {...c, ...originalCaseDefaults(c)}
  if (c.slug === 'voicephishing-not-guilty') {
    data.title = '보이스피싱 현금 수거책 불송치 성공사례 | 7건 전부 혐의없음'
    data.seo_title = data.title
    data.summary = '법률사무소 로앤이가 보이스피싱 현금 수거책으로 지목된 피의자를 변호하여 합의가 아닌 혐의없음으로 경찰 단계에서 7건 모두 불송치 결정을 받은 실제 수행 사례입니다.'
    data.seo_description = data.summary
    data.services_provided = (data.services_provided || []).filter(s => s !== '피해자 조사 동석')
    data.content = data.content?.replace(/오직 피해자만 변호합니다[.!。]?/g, '법률사무소 로앤이') || null
  }
  if (c.slug === SELF_DEFENSE_CASE_SLUG) {
    data.title = SELF_DEFENSE_CASE_TITLE
    data.seo_title = SELF_DEFENSE_CASE_TITLE
    data.summary = '쌍방폭행 피의자를 대리한 로앤이가 가족을 보호하던 방위행위의 경위와 CCTV를 소명해 경찰에서 정당방위를 인정받고 불송치(죄가안됨) 결정을 받은 실제 사례입니다.'
    data.seo_description = data.summary + ' MBC 김종배의 시선집중 및 에듀동아 관련 보도 자료를 함께 확인할 수 있습니다.'
  }
  const summary = (summaries as Record<string,string>)[c.slug]
  return {...data, ...(summary && !c.content ? {content:summary} : {})}
}
export function normalizeOriginalCases(cases: SuccessCase[]): SuccessCase[] {
  return cases.filter(c => !caseAliases[c.slug]).map(normalizeOriginalCase)
}
