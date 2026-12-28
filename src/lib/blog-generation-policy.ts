import { blogAudiencePrompt } from '@/lib/blog-audience-policy'

// AI editorial controls. Official links are reading references, not verified legal opinions.
export const AI_INFO_NOTICE = '이 글은 법률사무소 로앤이의 AI 보조 편집 법률정보입니다. 개별 변호사의 직접 작성·감수를 뜻하지 않으며, 적용 법령과 결과는 사실관계 및 시점에 따라 달라질 수 있습니다.'
export const LEGAL_INFO_NOTICE = '이 글은 일반적인 법률정보이며, 적용 법령과 결과는 사실관계 및 시점에 따라 달라질 수 있습니다.'
// Keep legacy records recognizable without relying on the public disclosure text.
export function hasEditorialNotice(content?: string | null): boolean {
  return !!content && (content.includes(AI_INFO_NOTICE) || content.includes(LEGAL_INFO_NOTICE))
}
export type OfficialReference = { label: string; url: string }
const law = (label: string): OfficialReference => ({
  label: '국가법령정보센터 — ' + label,
  url: 'https://www.law.go.kr/법령/' + label.replace(/\s+/g, ''),
})
export function officialReferences(category: string): OfficialReference[] {
  const sources: OfficialReference[] = []
  const add = (...laws: string[]) => sources.push(...laws.map(law))
  if (/구속영장|긴급체포/.test(category)) {
    add('형사소송법', '형의 집행 및 수용자의 처우에 관한 법률')
    sources.push(
      {label:'국가법령정보센터 — 형사소송법 제200조의4(긴급체포)',url:'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1020880487'},
      {label:'국가법령정보센터 — 형사소송법 제201조(구속·재청구)',url:'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1026790505'},
      {label:'국가법령정보센터 — 형사소송법 제201조의2(영장실질심사·국선변호인)',url:'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029103325'},
      {label:'국가법령정보센터 — 형사소송법 제214조의2(체포·구속적부심)',url:'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1033904677'},
      {label:'국가법령정보센터 — 형사소송법 제94조(보석의 청구)',url:'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029126593'},
    )
    sources.push({label:'법무부 교정본부 — 수용자·접견 안내',url:'https://www.corrections.go.kr/'})
  } else if (/형사|성범죄|신체범죄|범죄피해|재산범죄|금융사기|보이스피싱|명예훼손/.test(category)) {
    add('형법', '형사소송법')
    if (/성범죄/.test(category)) add('성폭력범죄의 처벌 등에 관한 특례법')
    if (/피해자|범죄피해/.test(category)) add('범죄피해자 보호법')
    if (/금융사기|보이스피싱/.test(category)) add('전기통신금융사기 피해 방지 및 피해금 환급에 관한 특별법')
    if (/마약/.test(category)) add('마약류 관리에 관한 법률')
    if (/음주운전|교통/.test(category)) add('도로교통법')
  } else if (/가상자산|코인/.test(category)) {
    add('가상자산 이용자 보호 등에 관한 법률', '민법')
  } else if (/학교폭력/.test(category)) {
    add('학교폭력예방 및 대책에 관한 법률', '민법')
  } else if (/기업법무|개인정보/.test(category)) {
    add('민법', '상법', '개인정보 보호법')
  } else {
    add('민법', '민사소송법')
    if (/채권추심|가압류|집행|재산회복/.test(category)) add('민사집행법')
    if (/부동산|임대차|보증금/.test(category)) add('주택임대차보호법')
    if (/임금|노동|퇴직금/.test(category)) add('근로기준법', '근로자퇴직급여 보장법')
  }
  return sources
}

export function blogEditorialPrompt(category: string, author: string, focus = ''): string {
  return [
    '당신은 법률사무소 로앤이의 법률정보 편집자입니다. 변호사 본인인 척하지 마세요.',
    '담당 분야 발행자: ' + author + '; 선택 분야: ' + category,
    focus,
    blogAudiencePrompt(category),
    '검색 의도에 직접 답하는 2~4문장으로 첫 문단을 시작하세요. 인사말·작성자 표기·제목(H1) 없이 본문만 작성하세요.',
    '한국어 존댓말, 모바일에서 읽기 쉬운 짧은 문단. 1800~2800자 내외. ## 소제목 3~5개에 구체적인 쟁점, 절차, 준비 자료, 주의점, 가능한 선택지를 구분해 설명하세요.',
    '피의자·피고인 방어와 피해자 권리·대리를 절대 혼동하지 말고, 주제의 검색자 입장에서 구체적으로 답하세요. 검색 키워드는 필요한 곳에만 자연스럽게 사용하세요.',
    '오직 일반적인 정보와 상담 전 확인할 사항을 안내하세요. 아래 법령명은 참고용이며 조문 원문은 제공되지 않았습니다: ' + officialReferences(category).map(ref=>ref.label).join(', '),
    '확인된 근거가 없는 법조문 번호, 판례 번호, 법정형, 법적 기한, 합의금, 확률, 접견 운영정보, 결과를 단정하지 마세요. 구체적인 사건에 적법성 또는 유무죄 판단을 내리지 마세요.',
    '구속·체포·국선변호인과 관련된 법률 안내에는 검증 기준(2026-12-20 확인)을 적용하세요. 영장실질심사에서 변호인이 없는 피의자는 판사가 직권으로 국선변호인을 선정해야 합니다(형사소송법 제201조의2 제8항). 구속 후에만 국선 선정된다는 안내, 변호인 없이 영장심문을 받아야 한다는 안내, 사선 선임이 법적으로 필수라는 표현을 금지합니다. 긴급체포 직후 모든 조사에 국선이 자동 선정된다고 단정하지 마세요.',
    '영장실질심사(구속 전)·체포/구속적부심(원칙적으로 기소 전)·보석(기소 후 구속 피고인)을 구별하고, 적부심 청구 이후 공소제기된 경우에도 심사 절차가 계속된다는 예외를 명시하세요. 긴급체포의 48시간은 영장 청구 제한기간이며 영장 발부 기한과 구분합니다. 구체적인 기한의 예외와 조건 등은 공식 법령에 따라 사람의 검토 후 게시해야 합니다.',
    '실제 사건·수임·성과·의뢰인 후기·개별 변호사의 직접 경험·검토·감수를 창작하지 마세요. 성공 보장 및 전문성 반복 금지. 가정이 필요한 경우 명시적으로 가정이라고 표시하세요.',
    '마지막에 ## 자주 묻는 질문, 그 아래 ### Q. 질문 / A. 두세 문장의 답변을 정확히 3쌍 작성하세요. 각각 다른 질문에 답하고 본문과 일치해야 합니다.',
    '출처 링크, 전화번호, HTML, 코드블록, 별표 강조, 작성자 표시, 별도 면책 문구를 생성하지 마세요. 공식 자료 링크와 안내 문구는 서버가 추가합니다. 마크다운 본문만 출력하세요.',
  ].filter(Boolean).join('\n')
}

export function extractBlogFaq(content: string): {question:string;answer:string}[] {
  const faqs: {question:string;answer:string}[] = []
  let question = '', answer: string[] = [], answering = false
  const flush = () => {
    const text = answer.join(' ').replace(/\*+/g,'').trim()
    if (question && text) faqs.push({question,answer:text})
    question = ''; answer = []; answering = false
  }
  for (const raw of content.split('\n')) {
    const line = raw.trim()
    const q = line.match(/^(?:#{1,6}\s*)?\*{0,2}Q[:.]\s*(.+?)\**$/i)
    const a = line.match(/^\*{0,2}A[:.]\*{0,2}\s*(.+)$/i)
    if (q) { flush(); question = q[1].replace(/\*+/g,'').trim() }
    else if (a && question) { answer = [a[1]]; answering = true }
    else if (/^#{1,6}\s|^---|^(?:본 글|이 글)은/.test(line)) flush()
    else if (answering && line) answer.push(line)
    else if (answering && !line) flush()
  }
  flush()
  return faqs
}
export function normalizeBlogTitle(title: string): string {
  return title.normalize('NFKC').toLowerCase().replace(/[^a-z0-9가-힣]/g,'')
}
export function similarBlogTitles(a: string, b: string): boolean {
  const x = normalizeBlogTitle(a), y = normalizeBlogTitle(b)
  if (!x || !y) return false
  if (x === y) return true
  if (Math.min(x.length,y.length)<14 || Math.min(x.length,y.length)/Math.max(x.length,y.length)<0.82) return false
  const grams = (s:string) => new Set(Array.from({length:s.length-2},(_,i)=>s.slice(i,i+3)))
  const g=grams(x), h=grams(y)
  let common=0
  g.forEach(k=>{if(h.has(k))common++})
  return 2*common/(g.size+h.size)>=0.9
}
export function editorialCheck(raw: string, title: string) {
  const content = raw.replace(/^\s*#{1}\s+.+$/gm,'').replace(/^\s*(?:작성|담당|감수)\s*[:：].*$/gm,'').trim()
  const excerpt = content.split(/\n\s*\n/).map(p=>p.trim()).find(p=>p.length>=40 && !/^[#>\-*]|^(?:본 글|이 글)은/.test(p))?.replace(/\s+/g,' ').slice(0,200)||''
  const faqs=extractBlogFaq(content)
  const issues:string[]=[]
  if (content.replace(/\s/g,'').length<1000) issues.push('설명 분량 부족')
  if (!excerpt || /^[#>\-*]/.test(content)) issues.push('첫 문단 핵심 답변 부족')
  if ((content.match(/^##\s+(?!자주 묻는 질문)/gm)||[]).length<3) issues.push('본문 소제목 부족')
  if (faqs.length<3 || new Set(faqs.map(q=>normalizeBlogTitle(q.question))).size<3 || faqs.some(q=>q.answer.length<28)) issues.push('FAQ 3개 및 답변 부족')
  const risk:string[]=[]
  // Procedural rights are high-impact even when an invented claim contains no legal citation or number.
  if (/구속\s*(?:영장|전\s*피의자\s*심문|적부심|된|후|이후|절차|대응|심사|기간|여부|요건)|영장\s*실질\s*심사|긴급\s*체포|체포\s*적부심|국선\s*변호인|보석\s*(?:청구|신청|조건|제도|절차)|구치소|유치장/.test(title+'\n'+content)) risk.push('신체의 자유·변호인 조력권 관련 절차 — 법령 및 본문·FAQ 수동 검토 필수')
  if (/https?:\/\/|<[^>]+>|\]\(/i.test(content)) risk.push('AI 생성 링크 또는 HTML 확인 필요')
  if (/제\s*\d+\s*조|\d{4}\s*(?:도|다|노|고합|고단|가합|가단|두|헌바|헌마)\s*\d+/.test(content)) risk.push('법조문·판례 번호 확인 필요')
  if (/(?:\d+|[일이삼사오육칠팔구십백천]+)\s*(?:년|개월|일|시간|만원|억원|%|퍼센트)\s*(?:이내|이상|이하|까지|의 징역|의 벌금|경과|내에|형|부터|정도)|(?:징역|벌금|합의금|과태료|법정형|공소시효|고소기간|접견시간)[^。\n.!?]{0,20}\d/.test(title+'\n'+content)) risk.push('법적 기한·금액·형량 등 구체적 수치 확인 필요')
  if (/\d+\s*(?:년|개월|시간|만원|억원|퍼센트|%)|\d+\s*일(?:\s|[이내동안])/.test(title+'\n'+content) && !risk.includes('법적 기한·금액·형량 등 구체적 수치 확인 필요')) risk.push('구체적인 기간·금액·비율 확인 필요')
  if (/(?:직접\s*(?:작성|감수|수행)|변호사가\s*(?:감수|검토)한|로앤이(?:에서|가|는)\s*(?:수행한|승소한|회수한)|실제\s*(?:수행|성공)\s*사례|무조건\s*(?:승소|무죄|기소|회수)|100%\s*(?:승소|회수))/.test(title+'\n'+content) || /성공사례|실제\s*수행\s*사례/.test(title)) risk.push('실제 수행·감수·결과 주장 확인 필요')
  return {content,excerpt,faqs,issues,risk}
}
export function appendOfficialReferences(content: string, category: string, center?:{href:string;label:string}) {
  const sources=officialReferences(category)
  return content.trim()+'\n\n## 관련 법령 및 공식 자료\n\n'+sources.map(s=>'- ['+s.label+']('+s.url+')').join('\n')+
    '\n\n사건 발생 시점에 적용되는 조문과 개별 요건은 공식 자료에서 확인하세요.'+
    (center?'\n\n관련 업무 안내: ['+center.label+']('+center.href+')':'')+
    '\n\n'+LEGAL_INFO_NOTICE
}
