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
export const SETTLEMENT_CASE_SLUG = '가해자에게-합의서를-써준-상황-합의서-철회하고-처벌된-사'
export const SETTLEMENT_CASE_UPDATED = '2026-12-23'
export const settlementMediaSources = [
  { name: '메가경제', url: 'https://www.megaeconomy.co.kr/news/newsview.php?ncode=1065594117161228', action: '기사 원문 보기' },
] as const
export const SBS_EIGHT_YEAR_CASE_SLUG = 'sexual-crime-8years'
export const SBS_EIGHT_YEAR_CASE_UPDATED = '2026-12-23'
export const sbsEightYearMediaSources = [
  { name: 'SBS 궁금한 이야기 Y 683회 · 연옥이 된 자취방', url: 'https://programs.sbs.co.kr/programTemplate/amp/clip/pc/22000527976', action: '2024.05.03 방송 예고 영상 보기' },
] as const
export const DONGA_FEMALE_CASE_SLUG = 'female-same-sex-sexual-violence-stalking-referral'
export const DONGA_FEMALE_CASE_UPDATED = '2026-12-23'
export const dongaFemaleMediaSources = [
  { name: '동아일보 관련 보도 · 로앤이 제공', url: 'https://www.donga.com/news/article/all/20261103/134959771/1', action: '기사 원문 보기' },
] as const
export function caseMediaSources(slug: string): readonly { name: string; url: string; action: string }[] {
  return slug === SELF_DEFENSE_CASE_SLUG ? selfDefenseMediaSources : slug === SETTLEMENT_CASE_SLUG ? settlementMediaSources : slug === SBS_EIGHT_YEAR_CASE_SLUG ? sbsEightYearMediaSources : slug === DONGA_FEMALE_CASE_SLUG ? dongaFemaleMediaSources : []
}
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
    data.summary = '카페에서 딸을 보호하려다 폭행 혐의를 받은 아버지를 로앤이가 변호했습니다. CCTV로 방위행위의 경위와 상당성을 소명하여 경찰에서 정당방위를 인정받고 불송치(죄가안됨) 결정을 받은 실제 사례입니다.'
    data.seo_description = data.summary + ' MBC 김종배의 시선집중·에듀동아 관련 보도 자료.'
    // Remove an uncited numerical claim, preserving the original case facts and evidence.
    data.content = data.content?.replace('1953년 형법이 제정된 이후 대법원이 정당방위를 인정한 사건은 단 14건에 불과한 것으로 알려져 있을 만큼 드뭅니다. 수사 단계에서 정당방위가 받아들여지는 경우는 더욱 찾아보기 어렵습니다.', '정당방위의 인정 여부는 당시 침해의 상황과 방위행위의 목적, 필요성 및 정도를 개별적으로 판단합니다.') || null
  }
  if (c.slug === SETTLEMENT_CASE_SLUG) {
    data.title = '성범죄 피해자 합의서·처벌불원서 철회 성공사례, 서명 후에도 벌금 300만 원 약식명령'
    data.seo_title = '성범죄 합의서·처벌불원서 철회 성공사례 | 서명 후 벌금 300만 원 약식명령'
    data.summary = '직장 내 강제추행 피해자가 이미 처벌불원 합의서에 서명한 사건입니다. 법률사무소 로앤이는 합의 과정의 압박 정황과 피해자의 처벌 의사를 소명하여 검찰의 기소와 법원의 벌금 300만 원 약식명령을 이끌어냈습니다. 메가경제에 보도된 실제 수행 사례입니다.'
    data.seo_description = data.summary
    data.result_detail = '이미 처벌불원 합의서에 서명했지만 검찰은 가해자를 기소했고, 법원은 벌금 300만 원, 성폭력 치료프로그램 40시간 이수 및 관련 기관 3년 취업제한을 명령했습니다.'
  }
  if (c.slug === SBS_EIGHT_YEAR_CASE_SLUG) {
    data.title = '특수강간·감금 등 9개 혐의 피해자 대리, 불구속 수사에서 구속 수사 전환·징역 8년 선고'
    data.seo_title = '특수강간·감금 피해자 대리 성공사례 | 구속 수사 전환·징역 8년 선고'
    data.summary = 'SBS 궁금한 이야기 Y 「연옥이 된 자취방」에서 다룬 사건입니다. 법률사무소 로앤이 이유림 변호사가 피해자를 대리해 불구속 상태에서 수사 중이던 사건에 의견서를 지속적으로 제출했고, 이후 구속 수사로 전환되었습니다. 특수강간·감금 등 9개 혐의 사건의 재판에서 징역 8년이 선고됐습니다.'
    data.seo_description = '특수강간·감금 등 9개 혐의 사건. 피해자 대리 이유림 변호사의 의견서 제출 이후 불구속 수사가 구속 수사로 전환됐으며, 징역 8년이 선고됐습니다. SBS 궁금한 이야기 Y 보도 사건.'
    data.badge = '구속 수사 전환·징역 8년 선고'
    data.result_detail = '불구속 수사에서 구속 수사로 전환. 특수강간·감금 등 9개 혐의 사건에서 징역 8년 선고. 판결 확정 여부는 공개 기록에서 확인되지 않습니다.'
    data.challenge = '불구속 상태에서 진행되던 수사 과정에서 피해자 보호 필요성과 사건의 중대성을 충분히 소명하는 것이 주요 쟁점이었습니다.'
    data.strategy = '이유림 변호사가 피해자를 대리해 수사기관에 피해자 측 의견서를 지속적으로 제출했습니다. 이후 구속 수사로 전환됐으며 재판에서 징역 8년이 선고됐습니다. 이 경과와 결과는 담당 변호사의 확인 및 기존 공개 수행 기록을 기준으로 정리했습니다.'
    data.lawyer_ids = ['이유림']
  }
  if (c.slug === DONGA_FEMALE_CASE_SLUG) {
    data.seo_description = '여성 간 성폭력 이후 교제 강요·폭행·협박·스토킹 피해 사건에서 로앤이가 피해자를 대리해 준유사강간 등 다수 혐의 송치와 접근금지 결정을 받은 실제 사례입니다. 동아일보 관련 보도 링크를 함께 제공합니다.'
  }
  const summary = (summaries as Record<string,string>)[c.slug]
  return {...data, ...(summary && !c.content ? {content:summary} : {})}
}
export function normalizeOriginalCases(cases: SuccessCase[]): SuccessCase[] {
  return cases.filter(c => !caseAliases[c.slug]).map(normalizeOriginalCase)
}
