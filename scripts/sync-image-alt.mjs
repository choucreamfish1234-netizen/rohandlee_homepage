// Restore descriptive ALT for the known editorial center photos. Keep photos/layout unchanged.
import { readFileSync, writeFileSync } from 'node:fs'

const routes = JSON.parse(readFileSync('src/data/renewal-routes.json', 'utf8'))
// Descriptions describe the actual 18 green-center photographs, not a purported client or case.
const descriptions = {
  assault: '햇살이 비치는 테이블 위 붕대와 냉찜질 주머니, 기록 노트',
  civil: '햇살이 비치는 상담 테이블 위 서로 마주 놓인 서류와 펜',
  collection: '거래 내역과 회수 자료를 상징하는 장부, 계산기와 서류',
  corporate: '기업 서류를 담은 녹색 바인더와 펜, 안경이 놓인 회의 테이블',
  crypto: '가상자산 보관을 상징하는 하드웨어 지갑과 투명한 유리 큐브, 녹색 서류철',
  defamation: '메시지가 표시된 노트북과 휴대전화가 놓인 상담 테이블',
  drugs: '증거 검토를 상징하는 작은 용기, 돋보기와 서류 봉투',
  dui: '햇살이 비치는 테이블 위 녹색 트레이에 놓인 자동차 열쇠',
  family: '가족관계와 재산을 상징하는 두 반지와 목재 집 모형',
  fraud: '여러 거래 서류와 돋보기, 녹색 서류철이 놓인 테이블',
  gambling: '서류철 위에 놓인 주사위와 녹색 칩',
  medical: '의료 기록을 상징하는 진료 서류와 청진기',
  property: '부동산과 임대차를 상징하는 목재 집 모형과 열쇠',
  'sexual-offense': '개인정보와 증거 보호를 상징하는 봉인된 서류 봉투와 휴대전화',
  support: '식물과 햇살이 있는 편안한 상담 공간의 펼친 노트와 찻잔 두 개',
  traffic: '교통사고 기록을 상징하는 차량용 카메라와 자동차 열쇠, 도면',
  voice: '전화 사기를 상징하는 수신 화면의 휴대전화와 카드, 거래 서류',
  warrant: '긴급한 법률 대응을 상징하는 탁상시계와 녹색 서류철',
}
const localized = {
  en: 'Open notebook and two cups of tea in a sunlit consultation space with plants',
  fr: 'Carnet ouvert et deux tasses de thé dans un espace de consultation lumineux avec des plantes',
  zh: '阳光照进绿植环绕的咨询空间，桌上摆放着打开的笔记本和两杯茶',
  vi: 'Sổ tay mở và hai tách trà trong không gian tư vấn có ánh nắng và cây xanh',
  ja: '植物と日差しのある相談スペースに置かれた開いたノートと二つのティーカップ',
}
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
let pages = 0, images = 0
for (const {source, destination} of routes) {
  const file = 'public' + destination
  const original = readFileSync(file, 'utf8')
  const lang = source.match(/^\/(en|fr|zh|vi|ja)\/foreign-victim$/)?.[1]
  let html = original.replace(/<img\b[^>]*>/gi, tag => {
    const key = tag.match(/\bsrc=["']\/renewal\/assets\/green-centers\/([\w-]+)\.webp["']/)?.[1]
    if (!key) return tag
    const description = key === 'support' && lang ? localized[lang] : descriptions[key]
    if (!description) {
      if (/\balt\s*=\s*["'][^"']*\S[^"']*["']/i.test(tag)) return tag
      throw new Error('Review ALT for new center photo: ' + key)
    }
    if (/\balt\s*=\s*(["'])\s*\1/i.test(tag)) {
      images++
      return tag.replace(/\balt\s*=\s*(["'])\s*\1/i, 'alt="' + escape(description) + '"')
    }
    if (!/\balt\s*=/i.test(tag)) {
      images++
      return tag.replace(/^<img\b/i, '<img alt="' + escape(description) + '"')
    }
    return tag
  })
  // Make the main hero description available to assistive technology; the repeated
  // detail figure remains aria-hidden to avoid reading the same illustration twice.
  html = html.replace(/<div aria-hidden="true" class="center-image">(?=<img\b[^>]*\/renewal\/assets\/green-centers\/)/g, '<div class="center-image">')
  if (html !== original) { writeFileSync(file, html); pages++ }
}
console.log(`SEO image ALT: ${images} photos on ${pages} pages updated`)
