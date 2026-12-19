/**
 * Single source of truth for administrator blog topic selection.
 * Mirrors the seven homepage practice areas and eleven victim sub-centers.
 * Keep stored category keys stable; old blog categories remain readable.
 */
export type BlogCenterCategory = {
  key: string
  label: string
  group: 'main' | 'victim'
  href: string
  author: string
}

export const MAIN_BLOG_CENTER_CATEGORIES: BlogCenterCategory[] = [
  { key: '형사사건', label: '형사사건', group: 'main', href: '/defense', author: '이유림 변호사' },
  { key: '민사·가사', label: '민사·가사', group: 'main', href: '/civil', author: '이유림 변호사' },
  { key: '채권추심', label: '채권추심', group: 'main', href: '/collection', author: '노채은 변호사' },
  { key: '가상자산·코인', label: '가상자산·코인', group: 'main', href: '/crypto', author: '노채은 변호사' },
  { key: '보이스피싱', label: '보이스피싱', group: 'main', href: '/voice-phishing', author: '노채은 변호사' },
  { key: '기업법무', label: '기업법무', group: 'main', href: '/business', author: '노채은 변호사' },
  { key: '피해자 전문센터', label: '피해자 전문센터', group: 'main', href: '/centers', author: '이유림 변호사' },
]

export const VICTIM_BLOG_CENTER_CATEGORIES: BlogCenterCategory[] = [
  { key: '성범죄 피해자 전담센터', label: '성범죄 피해자 전담센터', group: 'victim', href: '/centers/sexual-crime', author: '이유림 변호사' },
  { key: '금융사기 피해자 전담센터', label: '금융사기 피해자 전담센터', group: 'victim', href: '/centers/financial-fraud', author: '노채은 변호사' },
  { key: '신체범죄 피해 전담센터', label: '신체범죄 피해 전담센터', group: 'victim', href: '/centers/physical-crime', author: '이유림 변호사' },
  { key: '이혼·가사 전담센터', label: '이혼·가사 전담센터', group: 'victim', href: '/centers/divorce', author: '이유림 변호사' },
  { key: '부동산 피해 전담센터', label: '부동산 피해 전담센터', group: 'victim', href: '/centers/real-estate', author: '노채은 변호사' },
  { key: '재산회복 전담센터', label: '재산회복 전담센터', group: 'victim', href: '/centers/asset-recovery', author: '노채은 변호사' },
  { key: '손해배상 전담센터', label: '손해배상 전담센터', group: 'victim', href: '/centers/damages', author: '이유림 변호사' },
  { key: '기업법무·개인정보보호센터', label: '기업법무·개인정보보호센터', group: 'victim', href: '/centers/corporate', author: '이유림 변호사' },
  { key: '학교폭력 전문센터', label: '학교폭력 전문센터', group: 'victim', href: '/centers/school-violence', author: '이유림 변호사' },
  { key: '외국인 범죄피해 지원센터', label: '외국인 범죄피해 지원센터', group: 'victim', href: '/centers/foreign-victim', author: '이유림 변호사' },
  { key: '성소수자 범죄피해 지원센터', label: '성소수자 범죄피해 지원센터', group: 'victim', href: '/centers/lgbtq-crime', author: '이유림 변호사' },
]

export const BLOG_CENTER_CATEGORIES = [
  ...MAIN_BLOG_CENTER_CATEGORIES,
  ...VICTIM_BLOG_CENTER_CATEGORIES,
]

/** Pre-existing categories continue to display and filter old posts; no DB migration. */
export const LEGACY_BLOG_CATEGORIES = [
  '형사대응', '성범죄', '재산범죄', '신체범죄', '명예훼손',
  '개인정보보호', '부동산', '재산회복', '손해배상', '채무구제',
  '학교폭력', '법률정보', '일반',
] as const

export function isCenterBlogCategory(key: string): boolean {
  return BLOG_CENTER_CATEGORIES.some(category => category.key === key)
}

export function getCenterBlogAuthor(key: string): string | undefined {
  return BLOG_CENTER_CATEGORIES.find(category => category.key === key)?.author || BLOG_TOPIC_SUBCATEGORIES.find(category => category.key === key)?.author
}


/**
 * Actual nested practice pages currently linked from the public center pages.
 * Only these verified centers are offered in the bulk AI topic picker.
 * The parent is an accordion; the child is the actual topic category.
 */
export type BlogTopicSubcategory = {
  key: string
  label: string
  href: string
  parentKey: string
  author: string
}

export const BLOG_TOPIC_CENTERS = [
  {
    "key": "형사사건",
    "children": [
      {
        "label": "음주운전",
        "href": "/defense/dui"
      },
      {
        "label": "마약",
        "href": "/defense/drugs"
      },
      {
        "label": "성범죄 혐의 대응",
        "href": "/defense/sexual-offense"
      },
      {
        "label": "교통사고·교통범죄",
        "href": "/defense/traffic"
      },
      {
        "label": "폭행·상해",
        "href": "/defense/assault"
      },
      {
        "label": "사기·횡령·배임",
        "href": "/defense/fraud"
      },
      {
        "label": "명예훼손·모욕",
        "href": "/defense/defamation"
      },
      {
        "label": "도박",
        "href": "/defense/gambling"
      },
      {
        "label": "의료사건",
        "href": "/defense/medical"
      },
      {
        "label": "기업 형사",
        "href": "/defense/corporate"
      },
      {
        "label": "구속영장·긴급체포",
        "href": "/defense/warrant"
      }
    ]
  },
  {
    "key": "민사·가사",
    "children": [
      {
        "label": "손해배상",
        "href": "/civil/damages"
      },
      {
        "label": "계약·대금 반환",
        "href": "/civil/contract"
      },
      {
        "label": "대여금·보증금 분쟁",
        "href": "/civil/loan-deposit"
      },
      {
        "label": "부동산·임대차·명도",
        "href": "/civil/real-estate"
      },
      {
        "label": "공사·하자 분쟁",
        "href": "/civil/construction"
      },
      {
        "label": "이혼·재산분할",
        "href": "/civil/divorce"
      },
      {
        "label": "양육권·양육비·면접교섭",
        "href": "/civil/parenting"
      },
      {
        "label": "상속·유류분",
        "href": "/civil/inheritance"
      },
      {
        "label": "노동·임금 분쟁",
        "href": "/civil/labor"
      },
      {
        "label": "기업·계약 자문",
        "href": "/business"
      }
    ]
  },
  {
    "key": "채권추심",
    "children": [
      {
        "label": "기업 미수금",
        "href": "/collection/b2b"
      },
      {
        "label": "개인 대여금",
        "href": "/collection/personal-loan"
      },
      {
        "label": "사기 피해금 환수",
        "href": "/collection/fraud-recovery"
      },
      {
        "label": "가상자산 추심",
        "href": "/collection/crypto-recovery"
      },
      {
        "label": "임금·퇴직금",
        "href": "/collection/wage"
      },
      {
        "label": "미지급 양육비",
        "href": "/collection/alimony"
      },
      {
        "label": "공사대금",
        "href": "/collection/construction"
      },
      {
        "label": "가압류·강제집행·회수 절차",
        "href": "/collection/process"
      }
    ]
  },
  {
    "key": "가상자산·코인",
    "children": [
      {
        "label": "코인 상장 자문",
        "href": "/crypto/listing"
      },
      {
        "label": "ICO·토큰 발행 규제",
        "href": "/crypto/ico-compliance"
      },
      {
        "label": "거래소 분쟁",
        "href": "/crypto/exchange-dispute"
      },
      {
        "label": "코인 사기 혐의 대응",
        "href": "/crypto/fraud-defense"
      },
      {
        "label": "가상자산 압류·가압류",
        "href": "/crypto/seizure"
      },
      {
        "label": "가상자산 과세 쟁점",
        "href": "/crypto/tax"
      },
      {
        "label": "DeFi·NFT·DAO",
        "href": "/crypto/defi"
      }
    ]
  },
  {
    "key": "보이스피싱",
    "children": [
      {
        "label": "현금 수거·전달 연루",
        "href": "/voice-phishing/cash-delivery"
      },
      {
        "label": "계좌·체크카드 제공",
        "href": "/voice-phishing/account-access"
      },
      {
        "label": "구인광고·아르바이트 연루",
        "href": "/voice-phishing/job-scam"
      },
      {
        "label": "계좌 지급정지·명의인 대응",
        "href": "/voice-phishing/account-freeze"
      },
      {
        "label": "수사·구속·재판 대응",
        "href": "/voice-phishing/investigation"
      }
    ]
  },
  {
    "key": "기업법무",
    "children": [
      {
        "label": "스타트업 자문",
        "href": "/business/startup"
      },
      {
        "label": "컴플라이언스",
        "href": "/business/compliance"
      },
      {
        "label": "계약서 검토·작성",
        "href": "/business/contract"
      }
    ]
  },
  {
    "key": "피해자 전문센터",
    "children": [
      {
        "label": "성범죄 피해자 전담센터",
        "href": "/centers/sexual-crime"
      },
      {
        "label": "금융사기 피해자 전담센터",
        "href": "/centers/financial-fraud"
      },
      {
        "label": "신체범죄 피해 전담센터",
        "href": "/centers/physical-crime"
      },
      {
        "label": "이혼·가사 전담센터",
        "href": "/centers/divorce"
      },
      {
        "label": "부동산 피해 전담센터",
        "href": "/centers/real-estate"
      },
      {
        "label": "재산회복 전담센터",
        "href": "/centers/asset-recovery"
      },
      {
        "label": "손해배상 전담센터",
        "href": "/centers/damages"
      },
      {
        "label": "기업법무·개인정보보호센터",
        "href": "/centers/corporate"
      },
      {
        "label": "학교폭력 전문센터",
        "href": "/centers/school-violence"
      },
      {
        "label": "외국인 범죄피해 지원센터",
        "href": "/centers/foreign-victim"
      },
      {
        "label": "성소수자 범죄피해 지원센터",
        "href": "/centers/lgbtq-crime"
      }
    ]
  }
] as const

export const BLOG_TOPIC_SUBCATEGORIES: BlogTopicSubcategory[] = BLOG_TOPIC_CENTERS.flatMap(center => {
  const author = getCenterBlogAuthor(center.key) || '이유림 변호사'
  return center.children.map(child => ({
    key: center.key + ' · ' + child.label,
    label: child.label,
    href: child.href,
    parentKey: center.key,
    author,
  }))
})

export const BLOG_TOPIC_CATEGORY_KEYS = BLOG_TOPIC_SUBCATEGORIES.map(c => c.key)

