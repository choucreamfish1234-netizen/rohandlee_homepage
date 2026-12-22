import type { SuccessCase } from '@/lib/cases'
import raw from '@/data/original-case-metadata.json'
import summaries from '@/data/published-case-summaries.json'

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
  const summary = (summaries as Record<string,string>)[c.slug]
  return {...data, ...(summary && !c.content ? {content:summary} : {})}
}
export function normalizeOriginalCases(cases: SuccessCase[]): SuccessCase[] {
  return cases.filter(c => !caseAliases[c.slug]).map(normalizeOriginalCase)
}
