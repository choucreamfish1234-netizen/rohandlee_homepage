import type { SuccessCase } from '@/lib/cases'
import { SELF_DEFENSE_CASE_SLUG, SELF_DEFENSE_CASE_UPDATED, SETTLEMENT_CASE_SLUG, SETTLEMENT_CASE_UPDATED, SBS_EIGHT_YEAR_CASE_SLUG, SBS_EIGHT_YEAR_CASE_UPDATED, DONGA_FEMALE_CASE_SLUG, DONGA_FEMALE_CASE_UPDATED } from '@/lib/original-cases'

type Question = { question: string; answer: string }
type Source = { name: string; url: string }
const law = (name: string, slug = name): Source => ({ name, url: 'https://www.law.go.kr/법령/' + encodeURIComponent(slug) })
const criminal = law('형법')
const procedure = law('형사소송법')
const civil = law('민법')
const enforcement = law('민사집행법')
const sexual = law('성폭력범죄의 처벌 등에 관한 특례법', '성폭력처벌법')
const stalking = law('스토킹범죄의 처벌 등에 관한 법률', '스토킹처벌법')
const school = law('학교폭력예방 및 대책에 관한 법률', '학교폭력예방법')
const privacy = law('개인정보 보호법')
const retirement = law('근로자퇴직급여 보장법')
const tenancy = law('주택임대차보호법')
const military = law('군형법')

export function caseResult(c: SuccessCase) {
  return c.result_detail?.trim() || c.badge?.trim() || c.outcome_types?.join(' · ') || ''
}

export function plainText(value: string) {
  return value.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*#_\u0060]/g, '').replace(/\s+/g, ' ').trim()
}

export function caseDescription(c: SuccessCase) {
  const full = plainText(c.seo_description || c.summary || c.title)
  return full.length <= 165 ? full : full.slice(0, 164).trimEnd() + '…'
}

export function caseTitle(c: SuccessCase) {
  return (c.seo_title || c.title).replace(/\s*[|｜·–—-]\s*법률사무소 로앤이\s*$/g, '').trim()
}

export const CASE_AEO_UPDATED = '2026-12-20'
export function caseModifiedDate(c: { slug?: string | null; created_at?: string | null; updated_at?: string | null }) {
  const date = c.updated_at || c.created_at || ''
  const revised = c.slug === SELF_DEFENSE_CASE_SLUG ? SELF_DEFENSE_CASE_UPDATED : c.slug === SETTLEMENT_CASE_SLUG ? SETTLEMENT_CASE_UPDATED : c.slug === SBS_EIGHT_YEAR_CASE_SLUG ? SBS_EIGHT_YEAR_CASE_UPDATED : c.slug === DONGA_FEMALE_CASE_SLUG ? DONGA_FEMALE_CASE_UPDATED : CASE_AEO_UPDATED
  return date > revised ? date : revised
}

export function casePath(c: SuccessCase) {
  return '/cases/' + encodeURIComponent(c.slug || String(c.id))
}

// These questions explain publicly recorded outcomes and general preparation,
// not additional acts performed in a specific matter.
type Guide = { question: string; preparation: string; distinction: string; sources: Source[]; relatedQuestion?: Question }
const legacyGuides: Record<string, Guide> = {
  'voicephishing-not-guilty': {
    question: '보이스피싱 현금 수거책 혐의 7건의 수사 결과는?',
    preparation: '구인 공고, 업무 지시 메시지, 송금·현금 전달 관련 자료와 조사 통지서를 원본 상태로 정리해 범죄 인식 여부와 각 사건별 관여 경위를 구분합니다.',
    distinction: '경찰의 불송치는 법원의 무죄 판결과 구별됩니다.',
    sources: [criminal, procedure],
    relatedQuestion: { question: '보이스피싱 수거책 혐의에서 어떤 자료를 검토하나요?', answer: '채용 경위, 업무 지시 내용, 대가, 각 행위에 대한 인식 및 자료를 종합적으로 검토합니다. 단순 아르바이트라는 주장만으로 결론이 정해지지는 않습니다.' },
  },
  'sexual-crime-8years': {
    question: 'SBS 궁금한 이야기 Y에 보도된 특수강간·감금 사건의 수사 경과와 재판 결과는?',
    preparation: '피해 사실과 혐의별 경위를 구분해 진술, 메시지, 의료자료 및 확보 가능한 객관적 자료를 정리합니다. 추가 피해 우려가 있다면 보호 필요성도 함께 검토합니다.',
    distinction: '징역형 선고와 판결 확정은 구분합니다.',
    sources: [criminal, sexual, procedure],
    relatedQuestion: { question: '성폭력과 감금 피해가 함께 발생한 경우 어떻게 준비하나요?', answer: '각 행위의 구체적인 내용과 사건 전후의 정황을 구별해 정리하고 확보 가능한 자료를 보존하는 것이 중요합니다.' },
  },
  'jeonse-full-recovery': {
    question: '전세사기 보증금 반환 사건에서 실제 회수한 금액은?',
    preparation: '임대차계약서, 보증금 이체내역, 등기사항증명서, 계약 종료 및 반환 요청 자료를 바탕으로 보증금 반환과 집행 가능성을 검토합니다.',
    distinction: '보증금 반환 판결이나 가압류와 실제 금전 회수는 별개의 결과입니다. 이 사건은 공개 기록에서 전액 회수가 확인됩니다.',
    sources: [tenancy, civil, enforcement],
    relatedQuestion: { question: '전세보증금 반환 판결을 받으면 바로 회수할 수 있나요?', answer: '판결을 받는 것과 실제로 돈을 받는 것은 다릅니다. 채무자의 재산과 집행 가능성, 보전처분 필요성을 별도로 검토해야 합니다.' },
  },
  'stalking-imprisonment': {
    question: '직장 내 스토킹 피해 사건에서 확인된 보호조치와 재판 결과는?',
    preparation: '연락·접근 기록, 거부 의사 표시, 신고 내역과 추가 피해 우려를 정리합니다. 위험이 계속된다면 안전 확보와 보호조치를 우선 검토합니다.',
    distinction: '접근금지 조치와 형사재판의 선고 결과는 각각 구분하며, 선고가 곧 확정은 아닙니다.',
    sources: [stalking, procedure, enforcement],
    relatedQuestion: { question: '스토킹 피해에서 형사고소와 접근금지 조치를 함께 검토할 수 있나요?', answer: '피해 상황과 법정 요건에 따라 형사절차의 보호조치 및 민사상 가처분을 검토할 수 있습니다. 각 조치의 요건과 효력은 다릅니다.' },
  },
  '쌍방폭행-사건-정당방위-인정-불송치-성공사례': {
    question: '쌍방폭행으로 신고된 정당방위 사건의 경찰 결정은?',
    preparation: '폭행의 시작과 전후 상황, CCTV·목격자·진료자료 등 객관적 자료를 확인하여 각 행위의 경위와 방위의 필요성을 구분합니다.',
    distinction: '죄가안됨 불송치는 경찰 수사 결과이며 법원의 무죄 판결은 아닙니다.',
    sources: [criminal, procedure],
    relatedQuestion: { question: '상대방이 먼저 때렸다면 정당방위가 자동으로 인정되나요?', answer: '아닙니다. 현재의 부당한 침해에 대한 방위 행위인지, 상당한 이유가 있는지 등 형법상 요건을 구체적으로 검토합니다.' },
  },
  '가해자에게-합의서를-써준-상황-합의서-철회하고-처벌된-사': {
    question: '성범죄 피해자가 이미 합의서·처벌불원서에 서명한 사건에서도 처벌이 이루어졌나요?',
    preparation: '기존 합의서·처벌불원서 원문, 작성 경위, 연락 기록과 합의 이행 내역을 검토하여 형사절차와 민사상 합의의 효력을 나누어 확인합니다.',
    distinction: '개별 사건의 약식명령 결과이며 확정 여부는 공개 자료로 확인되지 않습니다. 모든 합의서가 일방적으로 철회되거나 효력이 소멸한다는 의미는 아닙니다.',
    sources: [criminal, sexual, procedure, civil],
    relatedQuestion: { question: '성범죄 사건에서 합의서를 작성하면 모든 절차가 끝나나요?', answer: '합의의 내용, 혐의, 절차 단계에 따라 효과가 달라집니다. 합의서와 처벌불원 의사, 민사상 약정은 구분하여 개별적으로 검토해야 합니다.' },
  },
  '동종영업금지-같은-건물에-들어온-동종-학원-결국-스스로-퇴거했습니다': {
    question: '상가 동종영업금지 가처분 신청 사건의 실제 결과는?',
    preparation: '분양·임대차계약서, 업종 제한 특약과 관리규약, 상대 영업의 내용 및 기간을 확인해 권리관계와 보전 필요성을 검토합니다.',
    distinction: '신청 후 자진 퇴거하여 취하한 사건으로, 가처분 인용 사례와 구별됩니다.',
    sources: [civil, enforcement],
    relatedQuestion: { question: '같은 건물의 동종 영업을 무조건 금지할 수 있나요?', answer: '업종 제한에 관한 약정과 권리관계, 상대방에게 주장할 수 있는 효력 및 가처분 요건을 검토해야 합니다.' },
  },
  '게임-아이템-사기-2750만-원-가해자-구속시킨-성공사례': {
    question: '게임 아이템 거래 사기 2,750만 원 피해 사건의 수사 결과는?',
    preparation: '거래 내역, 송금기록, 계정 정보와 대화 원본을 보존하고 피해액 및 상대방의 설명을 대조합니다. 형사절차와 실제 피해금 회수 가능성을 따로 검토합니다.',
    distinction: '사기 혐의 기소·구속은 피해금 회수나 유죄 확정과 다른 결과입니다.',
    sources: [criminal, procedure, civil, enforcement],
    relatedQuestion: { question: '온라인 거래 사기로 상대방이 구속되면 피해금도 반환되나요?', answer: '구속 여부와 피해금 반환 여부는 다릅니다. 합의나 민사상 청구 및 집행 가능성 등을 별도로 검토합니다.' },
  },
  '특수강제추행특수상해-피해자-사건-형사조정-합의금-1000만원과-검찰-송치를-함께-받아낸-변호사': {
    question: '특수강제추행·특수상해 사건에서 확인된 합의 및 수사 결과는?',
    preparation: '피해 정황과 진료기록, 조정·합의 조건, 이행기한 및 실제 지급 자료를 분리해 정리합니다.',
    distinction: '조건부 합의, 실제 지급, 검찰 송치 및 유죄 확정은 서로 다른 절차·결과입니다.',
    sources: [criminal, sexual, procedure, civil],
    relatedQuestion: { question: '형사조정에서 합의했다면 합의금을 이미 지급받은 것인가요?', answer: '합의 조건과 실제 지급은 구분합니다. 합의서의 이행기한, 지급 증빙과 미이행 시 대응을 확인할 필요가 있습니다.' },
  },
  '산재-사고-cctv-영상을-안전교육-자료로-돌려본-상사-개인정보보호법-위반-구약식-처분-변호사': {
    question: '산재 CCTV 영상 목적 외 이용 사건의 검찰 처분은?',
    preparation: '영상의 수집 목적, 사용·제공 경위, 동의 여부 및 자료를 확인하고 개인정보 관련 형사절차와 손해배상 청구를 구분해 검토합니다.',
    distinction: '구약식은 검사의 약식명령 청구이며, 법원의 약식명령 및 벌금 확정과 구별됩니다.',
    sources: [privacy, procedure, civil],
    relatedQuestion: { question: 'CCTV 영상을 교육자료로 이용하는 경우 어떤 점을 확인하나요?', answer: '영상의 수집 목적, 이용 권한과 범위, 정보주체의 동의 및 관련 법률상 예외 여부를 확인해야 합니다.' },
  },
  '건설회사-퇴직금-미지급-소송-근로자-5명-퇴직금-70085684원-전액-인용-판결': {
    question: '퇴직금 미지급 소송에서 인용된 금액과 실제 회수 여부는?',
    preparation: '근로계약서, 급여명세서, 입·퇴사일, 근로기간 및 퇴직금 산정자료, 판결문과 실제 지급 증빙을 따로 정리합니다.',
    distinction: '청구 전액 인용과 실제 회수는 별개입니다. 로앤이가 회수 사실을 확인했으나 정확한 회수액과 시기는 별도로 공개하지 않습니다.',
    sources: [retirement, civil, enforcement],
    relatedQuestion: { question: '퇴직금 소송에서 전액 인용 판결을 받으면 회수가 완료되나요?', answer: '아닙니다. 실제 지급 또는 집행 여부를 추가로 확인해야 합니다. 채무자의 재산과 지급 가능성을 별도로 검토합니다.' },
  },
  '보이스피싱-아르바이트에-속아-피의자가-된-의뢰인-혐의없음-불기소-결정-변호사-추천': {
    question: '보이스피싱 아르바이트 연루 사건에서 검찰의 최종 확인 처분은?',
    preparation: '아르바이트 지원부터 업무 지시까지의 자료, 거래내역, 조사 진술과 혐의에 대한 인식 여부를 입증할 수 있는 기록을 보존합니다.',
    distinction: '검찰의 증거불충분 불기소는 경찰 불송치 및 법원의 무죄 판결과 구분합니다.',
    sources: [criminal, procedure],
    relatedQuestion: { question: '아르바이트라고 생각한 보이스피싱 사건에서 무엇이 중요한가요?', answer: '실제 업무 내용, 지시의 성격, 대가, 범죄 관련 인식 등 구체적인 사정을 검토해야 합니다. 아르바이트 명목만으로 불기소가 보장되지는 않습니다.' },
  },
  '접근금지-가처분-신청서를-넣자-스토킹이-멈췄습니다': {
    question: '스토킹 피해 접근금지 가처분 신청 뒤 확인된 결과는?',
    preparation: '연락과 접근의 경과, 거부 의사, 신고 및 합의 기록을 정리하고 피해가 재발할 위험과 보호조치의 필요성을 살핍니다.',
    distinction: '신청 이후 연락 중단과 합의가 있었지만 법원의 가처분 인용 여부는 별개입니다.',
    sources: [stalking, enforcement, civil],
    relatedQuestion: { question: '가처분 신청만 하면 접근금지가 확정되나요?', answer: '신청과 법원의 인용 결정은 다릅니다. 결정의 내용과 효력, 별도 보호조치의 필요성을 확인해야 합니다.' },
  },
}

function existingFaq(content: string): Question[] {
  const block = content.match(/^##\s+자주 묻는 질문[^\n]*\n([\s\S]*?)(?=^##\s|^---\s*$|^법률 참고:|(?![\s\S]))/m)?.[1] || ''
  return Array.from(block.matchAll(/^###\s+([^\n]+)\n([\s\S]*?)(?=^###\s|(?![\s\S]))/gm), m => ({
    question: plainText(m[1]), answer: plainText(m[2]),
  })).filter(q => q.question && q.answer)
}

export function caseAeo(c: SuccessCase) {
  const content = c.content || ''
  const offenses = [c.tag, c.practice_area, ...(c.offense_types || [])].join(' ')
  const result = caseResult(c)
  const guide = legacyGuides[c.slug]
  const sources: Source[] = guide ? guide.sources : []
  if (!guide) {
    if (/학교폭력/.test(offenses)) sources.push(school)
    if (/스토킹/.test(offenses)) sources.push(stalking, enforcement)
    if (/성폭력|성범죄|추행|강간|촬영|유포|sexual_crime|digital_sex_crime/.test(offenses)) sources.push(sexual)
    if (c.slug === 'military-colleague-molestation-indictment') sources.push(military)
    const criminalMatter = /형사|성폭력|성범죄|추행|강간|촬영|유포|폭행|폭력|협박|스토킹|사기|기소|sexual_crime|physical_crime/.test(offenses + ' ' + result)
    if (criminalMatter && !/학교폭력/.test(offenses)) sources.push(criminal, procedure)
    if (/합의|회수|손해배상|가처분/.test(result)) sources.push(civil)
    if (/퇴직금|임금/.test(offenses)) sources.push(retirement, enforcement)
    if (/전세|임대차|보증금/.test(offenses)) sources.push(tenancy, civil, enforcement)
    if (/개인정보/.test(offenses)) sources.push(privacy)
  }
  let distinction = guide?.distinction || ''
  if (!distinction) {
    if (/구약식|약식기소/.test(result)) distinction = '구약식(약식기소)은 검사의 약식명령 청구입니다. 기록된 벌금액과 별개로 판결 또는 약식명령의 확정 여부는 공개된 결과만으로 단정하지 않습니다.'
    else if (/불송치|불기소/.test(result)) distinction = '수사기관의 불송치·불기소 결정은 법원의 무죄 판결과 구별됩니다.'
    else if (/기소/.test(result)) distinction = '기소는 검사의 공소 제기이며 유죄 확정이나 최종 형량을 의미하지 않습니다.' + (/합의금|합의/.test(result) ? ' 합의금 액수와 실제 지급 완료는 구분합니다.' : '')
    else if (/송치/.test(result)) distinction = '송치는 사건을 검찰로 넘기는 수사 절차입니다. 기소 또는 유죄 확정과 구별됩니다.'
    else if (/벌금|선고|실형/.test(result)) distinction = '벌금 또는 형의 선고와 그 확정 여부는 구별됩니다.'
  }
  const recordedFaq = existingFaq(content)
  const newFaq: Question[] = []
  if (!recordedFaq.length) {
    if (result) newFaq.push({ question: guide?.question || c.tag + ' 사건에서 확인된 실제 결과는?', answer: result })
    if (guide?.relatedQuestion) newFaq.push(guide.relatedQuestion)
  }
  const actualLawyers = (c.lawyer_ids || []).filter(Boolean)
  const areaLawyer = c.representation_side === 'defendant' ? '노채은' : c.representation_side === 'victim' && /성폭력|성범죄|추행|강간|촬영|유포|sexual_crime|digital_sex_crime/.test(offenses) ? '이유림' : undefined
  return {
    result, distinction, preparation: guide?.preparation || '',
    sources: sources.filter((s,i) => sources.findIndex(x=>x.url===s.url)===i),
    recordedFaq, newFaq, actualLawyers, areaLawyer,
  }
}
