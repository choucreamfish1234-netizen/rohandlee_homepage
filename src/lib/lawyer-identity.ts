// Public identity registry shared by profiles, article bylines and structured data.
// Field responsibility is not proof of authorship or work on an individual matter.
export const FIRM_URL = 'https://lawfirmrohandlee.com'
export const FIRM_NAME = '법률사무소 로앤이'
export const LAWYER_AUTHORITY_UPDATED = '2026-12-20'
export const lawyers = {
  '이유림': {
    name: '이유림', path: '/lawyers/lee-yurim', role: '대표변호사',
    specialty: '성범죄·스토킹·디지털성범죄 피해자 대리',
    bio: '성폭력과 디지털성범죄를 비롯한 범죄 피해자 대리. 교보문고 베스트셀러 《피해자 감별사회》 공동저자, 범죄피해자 지원 서비스 《진심의 무게》 개발.',
    expertise: ['성폭력 피해자 대리', '강제추행·강간 피해 대응', '디지털성범죄 피해 대리', '스토킹 피해 대응', '피해자 조사 및 수사절차', '성소수자 범죄피해 지원'],
    lawtalk: 'https://www.lawtalk.co.kr/directory/profile/8292-%EC%9D%B4%EC%9C%A0%EB%A6%BC',
    sameAs: ['https://www.lawtalk.co.kr/directory/profile/8292-%EC%9D%B4%EC%9C%A0%EB%A6%BC', 'https://store.kyobobook.co.kr/person/detail/1101757116', 'https://www.yes24.com/product/author/542166'],
    exam: '제11회 변호사시험 합격 (2022년)',
    education: ['충북대학교 법학전문대학원', '한국외국어대학교'],
    centers: [
      { href: '/centers', name: '종합 피해자 전문센터' },
      { href: '/centers/sexual-crime', name: '성범죄 피해자 전담센터' },
      { href: '/centers/physical-crime', name: '신체범죄·스토킹 피해 지원' },
      { href: '/centers/lgbtq-crime', name: '성소수자 범죄피해 지원센터' },
      { href: '/centers/school-violence', name: '학교폭력 피해 대응' },
    ],
  },
  '노채은': {
    name: '노채은', path: '/lawyers/roh-chaeeun', role: '대표변호사',
    specialty: '형사 피의자 대응 · 금융사기 피해자 대리',
    bio: '형사 피의자·피고인 대응과 금융사기 피해자 대리를 함께 담당. 사기·횡령·배임·보이스피싱·전세사기 관련 법률 조력. 교보문고 베스트셀러 《피해자 감별사회》 공동저자.',
    expertise: ['형사 피의자·피고인 변호', '경찰조사·검찰 수사 대응', '구속영장·변호인접견 대응', '성범죄 혐의 대응', '보이스피싱 연루 혐의 대응', '사기·횡령·배임 피해 대리', '보이스피싱·전세사기 피해 대리', '피해금 회수'],
    lawtalk: 'https://www.lawtalk.co.kr/directory/profile/7587-%EB%85%B8%EC%B1%84%EC%9D%80',
    sameAs: ['https://www.lawtalk.co.kr/directory/profile/7587-%EB%85%B8%EC%B1%84%EC%9D%80'],
    exam: '제12회 변호사시험 합격 (2023년)',
    education: ['경북대학교 법학전문대학원', '중앙대학교'],
    centers: [
      { href: '/defense', name: '형사 피의자 대응센터' },
      { href: '/defense/warrant', name: '구속영장·구속 대응' },
      { href: '/voice-phishing', name: '보이스피싱 대응센터' },
      { href: '/centers/financial-fraud', name: '금융사기 피해자 전담센터' },
      { href: '/centers/real-estate', name: '부동산·전세사기 피해 지원' },
      { href: '/collection', name: '채권추심·피해금 회수' },
    ],
  },
} as const
export type LawyerName = keyof typeof lawyers
export function resolveLawyer(value?: string | null): LawyerName | undefined {
  const clean = (value || '').trim().replace(/\s+/g, '')
  if (/^이유림(?:대표)?변호사$/.test(clean) || clean === '이유림') return '이유림'
  if (/^노채은(?:대표)?변호사$/.test(clean) || clean === '노채은') return '노채은'
}
export function firmEntity() {
  return { '@type': 'LegalService', '@id': FIRM_URL + '/#legalservice', name: FIRM_NAME, url: FIRM_URL }
}
export function lawyerReference(name: LawyerName) {
  const lawyer = lawyers[name]
  const url = FIRM_URL + lawyer.path
  return { '@type': 'Person', '@id': url, name, url }
}
export function articleAuthor(value?: string | null) {
  const name = resolveLawyer(value)
  if (name) return lawyerReference(name)
  const label = (value || '').trim()
  if (/^[가-힣]{2,5}\s*(?:대표|파트너|소속)?\s*변호사$/.test(label)) return { '@type': 'Person', name: label.replace(/\s*(?:대표|파트너|소속)?\s*변호사$/, '') }
  return firmEntity()
}
export function articleAuthorLabel(value?: string | null) {
  const name = resolveLawyer(value)
  return name ? name + ' 변호사' : (value || '').trim() || FIRM_NAME
}
export const commonBook = {
  name: '피해자 감별사회', publisher: '박영사', date: '2026-08-20', isbn: '9791130303468',
  url: 'https://www.yes24.com/product/goods/195038155',
  catalog: 'https://kobic.net/book/bookInfo/view.do?isbn=9791130303468',
  kyobo: 'https://product.kyobobook.co.kr/detail/S000220843163',
  publisherUrl: 'https://www.pybook.co.kr/mall/book/field?category=&goodsno=9872&page=&ppt=&ssort=&sword=',
}
export const womanChosunInterview = {
  "title": "오직 피해자만 변호한다 — ‘국가공인 대리 싸움꾼’ 이유림·노채은 변호사",
  "description": "여성조선 2026년 5월호 ‘공식 밖의 여자들 4’에 실린 이유림·노채은 변호사 인터뷰. 성범죄와 재산범죄 피해자 대리를 중심으로 출발한 로앤이의 설립 배경과 당시의 피해자 중심 활동을 소개한다.",
  "id": "https://lawfirmrohandlee.com/centers#woman-chosun-202605-interview",
  "url": "https://woman.chosun.com/news/articleView.html?idxno=125719",
  "catalogUrl": "https://ebook-product.kyobobook.co.kr/dig/epd/sam/E000012897996",
  "issue": "여성조선 2026년 5월호",
  "reporter": "이지은",
  "pageStart": 176,
  "pageEnd": 179
} as const
export const codingBook = {
  name: '바이브코딩 바이블', publisher: '레코드나우', date: '2026-04-01', isbn: '9791188588725',
  url: 'https://kobic.net/book/bookInfo/view.do?isbn=9791188588725',
}
export function personEntity(name: LawyerName, image?: string) {
  const l = lawyers[name]
  return {
    ...lawyerReference(name), jobTitle: l.role, description: l.bio,
    worksFor: { '@id': FIRM_URL + '/#legalservice' }, knowsAbout: [...l.expertise],
    alumniOf: l.education.map(n=>({ '@type': 'CollegeOrUniversity', name:n })),
    sameAs: [...l.sameAs],
    ...(image && !image.endsWith('.svg') ? { image: image.startsWith('/') ? FIRM_URL + image : image } : {}),
  }
}
export function profileSchema(name: LawyerName, image?: string) {
  const l = lawyers[name]
  const url = FIRM_URL + l.path
  const victim = {
    '@type': 'Book', '@id': commonBook.catalog, name: commonBook.name, isbn: commonBook.isbn,
    publisher: { '@type': 'Organization', name: commonBook.publisher },
    datePublished: commonBook.date, url: commonBook.url, sameAs: [commonBook.kyobo, commonBook.catalog], description: '교보문고 베스트셀러 이력이 있는 피해자 법률대리 실무 저서', inLanguage: 'ko',
    author: [lawyerReference('이유림'),lawyerReference('노채은')],
  }
  const coding = {
    '@type': 'Book', '@id': codingBook.url, name: codingBook.name, isbn: codingBook.isbn,
    publisher: { '@type': 'Organization', name: codingBook.publisher },
    datePublished: codingBook.date, url: codingBook.url, inLanguage: 'ko',
    author: lawyerReference('이유림'),
  }
  return {
    '@context':'https://schema.org',
    '@graph': [
      { '@type':'ProfilePage', '@id':url+'#profilepage', url, name: name+' 대표변호사 | '+FIRM_NAME, dateModified:LAWYER_AUTHORITY_UPDATED, mainEntity: {'@id':url} },
      { ...personEntity(name,image), subjectOf: { '@id': womanChosunInterview.id } }, victim,
      { '@type': 'Article', '@id': womanChosunInterview.id, headline: womanChosunInterview.title, url: womanChosunInterview.url, datePublished: '2026-05-04', description: womanChosunInterview.description, author: { '@type': 'Person', name: womanChosunInterview.reporter }, publisher: { '@type': 'Organization', name: '여성조선' }, isPartOf: { '@type': 'PublicationIssue', name: womanChosunInterview.issue, datePublished: '2026-05', url: womanChosunInterview.catalogUrl, isPartOf: { '@type': 'Periodical', name: '여성조선' } }, pageStart: womanChosunInterview.pageStart, pageEnd: womanChosunInterview.pageEnd, inLanguage: 'ko', about: [firmEntity(), lawyerReference('이유림'), lawyerReference('노채은')] },
      ...(name === '이유림' ? [coding, { '@type': 'SoftwareApplication', '@id':FIRM_URL+'/apps/sincerity', name:'진심의 무게', url:FIRM_URL+'/apps/sincerity', creator:lawyerReference(name), applicationCategory:'LegalService' }] : []),
      { '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem', position:1, name:'홈', item:FIRM_URL },{ '@type':'ListItem', position:2, name:'변호사 소개', item:FIRM_URL+'/lawyers' },{ '@type':'ListItem', position:3, name:name+' 대표변호사', item:url }] },
    ],
  }
}
