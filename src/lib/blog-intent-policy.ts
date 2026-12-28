// Prospective editorial policy only. Never updates or removes existing posts.
// Heuristic priorities mirror the firm's consultation services, not measured search volumes or conversion data.
const priorities: Record<string, { weight: number; keywords: string[] }> = {
  '형사사건 · 구속영장·긴급체포': { weight: 12, keywords: ['구속변호사·구속 대응', '영장실질심사 변호사', '구속적부심 변호사', '긴급체포 변호사', '구치소 변호인 접견', '체포 후 가족의 변호인 선임'] },
  '형사사건 · 음주운전': { weight: 5, keywords: ['음주운전변호사', '음주운전 재범 변호사', '음주운전 경찰조사 대응'] },
  '형사사건 · 성범죄 혐의 대응': { weight: 5, keywords: ['성범죄 피의자 변호사', '강제추행 혐의 대응', '성범죄 경찰조사 대응'] },
  '형사사건 · 사기·횡령·배임': { weight: 5, keywords: ['사기 혐의 변호사', '횡령변호사', '배임 혐의 수사 대응'] },
  '형사사건 · 마약': { weight: 3, keywords: ['마약변호사', '마약 혐의 경찰조사 대응'] },
  '형사사건 · 폭행·상해': { weight: 3, keywords: ['폭행 피의자 변호사', '상해 혐의 대응', '정당방위 수사 대응'] },
  '형사사건 · 교통사고·교통범죄': { weight: 3, keywords: ['교통사고 형사변호사', '교통범죄 혐의 재판 대응'] },
  '피해자 전문센터 · 성범죄 피해자 전담센터': { weight: 10, keywords: ['성범죄피해자변호사', '강제추행 피해자 변호사', '성폭력 피해자 고소대리', '불법촬영 피해자 변호사', '성범죄 피해 손해배상'] },
  '피해자 전문센터 · 신체범죄 피해 전담센터': { weight: 9, keywords: ['스토킹 피해자 변호사', '스토킹변호사·접근금지', '스토킹 피해자 잠정조치', '폭행 피해자 고소대리', '협박 피해자 변호사'] },
  '피해자 전문센터 · 금융사기 피해자 전담센터': { weight: 5, keywords: ['사기피해자변호사', '투자사기 피해금 회수', '보이스피싱 피해자 손해배상'] },
  '가상자산·코인 · 코인 사기 혐의 대응': { weight: 5, keywords: ['코인변호사', '가상자산 형사변호사', '코인 사기 혐의 수사 대응'] },
  '보이스피싱 · 수사·구속·재판 대응': { weight: 5, keywords: ['보이스피싱변호사', '보이스피싱 피의자 구속 대응', '보이스피싱 형사재판'] },
  '보이스피싱 · 현금 수거·전달 연루': { weight: 3, keywords: ['보이스피싱 현금수거책 변호사', '현금 전달 혐의 경찰조사'] },
  '보이스피싱 · 계좌·체크카드 제공': { weight: 3, keywords: ['통장대여 피의자 변호사', '체크카드 전달 혐의 대응'] },
  '민사·가사 · 이혼·재산분할': { weight: 4, keywords: ['이혼변호사', '재산분할 소송 변호사'] },
  '민사·가사 · 대여금·보증금 분쟁': { weight: 3, keywords: ['보증금 반환소송 변호사', '대여금 청구 변호사'] },
  '채권추심 · 가압류·강제집행·회수 절차': { weight: 4, keywords: ['채권추심변호사', '가압류 신청 변호사', '강제집행·채권회수'] },
}
export const intentWeight = (category: string) => priorities[category]?.weight ?? 1

// Allocate only selected specialties. If possible, every explicitly selected
// specialty gets one slot; remaining slots favor consultation-oriented topics.
// For selections larger than the batch, weighted distribution is used throughout.
export function allocateIntentCategories(selected: string[], total: number): string[] {
  const keys = Array.from(new Set(selected))
  if (!keys.length || total <= 0) return []
  const counts = new Map(keys.map(key => [key, 0]))
  const result: string[] = []
  const add = (key: string) => { result.push(key); counts.set(key, (counts.get(key) || 0) + 1) }
  if (keys.length <= total) keys.forEach(add)
  // Smooth weighted round robin via greatest next-slot quotient.
  while (result.length < total) {
    const next = keys.reduce((best, key) =>
      intentWeight(key) / ((counts.get(key) || 0) + 1) > intentWeight(best) / ((counts.get(best) || 0) + 1) ? key : best)
    add(next)
  }
  return result
}

export function intentKeywordHint(category: string, occurrence: number, slot: number): string {
  const entry = priorities[category]
  const keyword = entry?.keywords[occurrence % entry.keywords.length] || category.split(' · ').pop() + ' 관련 변호사 선임·분쟁 대응'
  const local = /구속영장·긴급체포/.test(category) ? '' :
    slot % 5 === 1 ? '부천 또는 인천 지역에서 실제로 해당 업무 변호사를 찾는 검색 의도를 자연스럽게 반영. 지점 소재나 관할·업무 가능 여부를 꾸며내지 않음.' :
    slot % 5 === 3 ? '자연스러우면 여성변호사·여자변호사 상담 의도와 해당 업무를 함께 반영. 성별 때문에 결과가 우수하다고 주장하지 않음.' : ''
  return '우선 검색어: ' + keyword + '. ' + local
}

export const LOW_INTENT_TITLE = /소보원|소비자\s*보호원|한국\s*소비자원|1372|무료\s*(?:법률\s*)?상담|법률\s*구조\s*공단|법률상담\s*132|법률\s*용어\s*(?:뜻|정리|사전)/
const ACTION_INTENT = /변호사|변호인|선임|법률\s*상담|상담\s*(?:준비|비용|문의)|경찰\s*조사|검찰\s*조사|수사\s*(?:대응|준비)|재판\s*(?:대응|준비)|공판\s*(?:대응|준비)|구속|영장\s*실질|긴급\s*체포|접견|보석\s*(?:청구|신청)|고소\s*대리|접근\s*금지|잠정\s*조치|손해\s*배상|소송|가압류|강제\s*집행|지급\s*명령|피해금\s*(?:회수|환수)|채권\s*추심|계약서\s*(?:검토|작성)|법률\s*자문/
export function isConsultationIntentTitle(title: string): boolean {
  const normalized = title.normalize('NFKC').trim()
  return !LOW_INTENT_TITLE.test(normalized) && ACTION_INTENT.test(normalized)
}

export const INTENT_TITLE_ERROR = '자동발행은 실제 변호사 상담·선임 또는 사건 대응 의도가 있는 주제만 허용합니다. 단순 기관 안내·무료 상담·법률 용어 유입형 주제는 제외합니다.'
export const intentTitlePrompt = [
  '목표는 단순 방문자 수가 아니라 사건 수임으로 이어질 가능성이 있는 검색자의 질문이다.',
  '각 슬롯의 우선 검색어와 사건 상황을 반영하여, 선임·상담·경찰조사·수사·재판 대응·피해자 대리·소송 등 실질적인 법률 조력이 필요한 주제로 작성한다.',
  '소보원·소비자보호원·한국소비자원·1372·무료 법률상담·법률구조공단·법률용어 뜻 등 낮은 수임 의도의 제목은 생성하지 않는다. 기존 글은 보존한다.',
  '주요 검색어 하나와 구체적 상황 하나를 자연스럽게 연결한다. 공백 변형·키워드 나열만으로 중복 주제를 만들지 않는다. 실제 검색량·전환율은 확인되지 않았으므로 주장하지 않는다.',
  '실제 업무 범위와 독자 관점을 우선한다. 지역 지점이나 전문분야 등록, 상담 가능 시간, 성과 등을 확인 없이 주장하지 않는다.',
].join('\n')

export function intentBodyPrompt(category: string): string {
  return [
    intentTitlePrompt,
    '제목의 핵심 검색어와 독자의 구체적인 사건 상황을 첫 문단에서 자연스럽게 설명하고 곧바로 질문에 답한다. 본문의 소제목과 FAQ도 실제 상담에서 묻는 쟁점에 집중한다.',
    '변호사에게 상담할 시점, 상담 전에 확인할 사실관계와 준비 자료, 변호인의 역할과 일반적인 대응 선택지를 구체적으로 안내한다. 무조건 선임이 필요하다고 과장하거나 공포를 조성하지 않는다.',
    '말미에는 해당 사건의 정확한 법률 판단이나 개별 전략은 자료를 바탕으로 상담에서 확인할 수 있다는 자연스러운 안내를 한 문장 넣되, 전화번호나 링크는 생성하지 않는다.',
    priorities[category] ? '이 분야의 주요 검색어 참고: ' + priorities[category].keywords.join(', ') + '. 제목과 관련된 것만 사용한다.' : '',
  ].filter(Boolean).join('\n')
}
