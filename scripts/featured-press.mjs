// Pinned homepage coverage is independent of publication dates and archive ordering.
const reports = {
  "hub": {
    "media": "중앙일보",
    "date": "2026-08-26",
    "title": "이유림·노채은 변호사, 《피해자 감별사회》 출간",
    "summary": "두 대표변호사가 성범죄와 재산범죄 피해자를 대리하며 마주한 ‘피해자다움’에 대한 편견을 책에 담았습니다.",
    "photoAlt": "《피해자 감별사회》 출간 행사에 참석한 이유림·노채은 변호사",
    "path": "/centers/news/2026-08-26-joongang",
    "original": "https://www.joongang.co.kr/article/25456377"
  },
  "protect": {
    "media": "메가경제",
    "date": "2026-06-26",
    "title": "직장 내 강제추행, 강요받아 쓴 합의서의 효력을 다투다",
    "summary": "로앤이는 피해자가 합의 과정에서 받은 압박을 정리해 검찰에 의견서를 제출했습니다. 검찰은 합의의 효력을 인정하지 않고 가해자를 기소했습니다.",
    "photoAlt": "메가경제가 실은 로앤이 두 대표변호사 사진",
    "path": "/centers/news/2026-06-26-megaeconomy",
    "original": "https://megaeconomy.co.kr/news/newsview.php?ncode=1065594117161228"
  },
  "finance": {
    "media": "로톡뉴스",
    "date": "2025-10-27",
    "title": "사기 피해금 회수, 가해자의 자필 사과문도 증거가 될까?",
    "summary": "이유림 변호사는 가해자가 보낸 자필 사과문이 채무를 인정한 증거가 될 수 있어 보관할 필요가 있다고 설명했습니다.",
    "photoAlt": "사과문과 잠긴 지갑을 그린 로톡뉴스 삽화",
    "path": "/centers/news/2025-10-27-lawtalknews",
    "original": "https://lawtalknews.co.kr/article/WQSUU6IGS01F"
  },
  "justice": {
    "media": "로톡뉴스",
    "date": "2026-09-11",
    "title": "학교폭력을 쌍방 다툼으로 본다면, 어떤 기록이 필요할까?",
    "summary": "노채은 변호사가 반복된 피해를 설명하기 위해 대화 내용과 목격자 진술, 학교 상담 기록을 시간순으로 정리하는 방법을 소개했습니다.",
    "photoAlt": "학교폭력 기사에 실린 교실과 빈 책상 삽화",
    "path": "/centers/news/2026-09-11-lawtalknews",
    "original": "https://lawtalknews.co.kr/article/30YY7MYWQ7PW"
  },
  "general": {
    "media": "에듀동아",
    "date": "2026-03-24",
    "title": "딸을 지키다 쌍방폭행 혐의, 정당방위 인정으로 무혐의",
    "summary": "이유림·노채은 변호사가 아버지의 행동이 딸을 보호하기 위한 것이었다는 점을 설명해 정당방위를 인정받은 사건입니다.",
    "photoAlt": "에듀동아 기사에 실린 로앤이 두 대표변호사 사진",
    "path": "/news/2026-03-24-adde4748",
    "original": "https://edu.donga.com/news/articleView.html?idxno=105136"
  }
}

const logos = [
  ["ytn.png", "YTN", 112],
  ["joongang.png", "중앙일보", 156],
  ["woman-chosun.png", "여성조선", 114],
  ["moneytoday.svg", "머니투데이", 134],
  ["hani.png", "한겨레", 85],
  ["weekly-chosun.png", "주간조선", 129],
  ["lawtalknews.svg", "로톡뉴스", 122],
  ["weekly-donga.png", "주간동아", 129],
  ["newdaily.svg", "뉴데일리", 102],
  ["edu-donga.png", "에듀동아", 92]
]
const images = '/renewal/assets/press/'
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

function logoRow(items) {
  const group = items.map(([src, name, width]) =>
    `<span class="press-mark" style="--logo-width:${width}"><span class="press-box"><img src="${images}${src}" alt="${escape(name)}" fetchpriority="low" decoding="async"></span></span>`
  ).join('')
  // Only the mobile marquee uses the repeated group. Announce each publisher once.
  return `<div class="press-lane"><div class="press-track"><div class="press-group">${group}</div><div class="press-group" aria-hidden="true">${group}</div></div></div>`
}

function pressSection(site) {
  const item = reports[site]
  const title = escape(item.title)
  const headline = title.replace('《피해자 감별사회》', '<span>《피해자 감별사회》</span>')
  return `<section id="bp-news" class="rl-press" data-press-site="${site}" aria-labelledby="press-heading">
    <div class="press-wrap">
      <div class="press-sprig" aria-hidden="true"><svg width="45" height="26" fill="none" viewBox="0 0 48 28"><g stroke="currentColor" stroke-linecap="round" stroke-width="1.4"><path d="M4 25C18 19 26 10 38 7M20 16Q14 16 11 10M31 10q-3 4-2 8M26 13q1-5 0-9"></path></g><g fill="currentColor"><path d="M15 14Q6 15 5 5Q14 5 15 14M25.5 10Q19 5 25 1Q30 4 25.5 10M34 8Q37 0 47 3Q42 11 34 8M29 14Q35 22 24 25Q24 17 29 14M15 20Q22 18 24 22Q18 26 15 20"></path></g></svg></div>
      <h2 id="press-heading">언론이 찾는 로펌, <span>로앤이</span></h2>
      <div class="press-wall">
        <input type="checkbox" id="press-pause" aria-label="언론사 로고 자동 이동 멈추기">
        <label for="press-pause" aria-hidden="true"><i></i></label>
        <div class="press-reels" role="group" aria-label="로앤이를 보도한 언론사">
          ${logoRow(logos.slice(0,5))}${logoRow(logos.slice(5))}
        </div>
      </div>
      <article class="press-feature">
        <a class="press-photo" href="${item.path}" aria-label="${title} 기사 보기">
          <img src="${images}${site}.webp" alt="${escape(item.photoAlt)}" loading="lazy" decoding="async">
        </a>
        <div class="press-copy">
          <div class="press-meta"><strong>${escape(item.media)}</strong><time datetime="${item.date}">${item.date.replaceAll('-', '.')}</time></div>
          <h3><a href="${item.path}">${headline}</a></h3>
          <p>${escape(item.summary)}</p>
          <a class="press-original" href="${escape(item.original)}" target="_blank" rel="noopener noreferrer">기사 원문 보기 <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M5.5 5H19v13.5"/></svg></a>
        </div>
      </article>
    </div>
  </section>`
}

export function withFeaturedPress(html, site) {
  const section = /<section\b[^>]*\bid=["']bp-news["'][^>]*>[\s\S]*?<\/section>/i
  const existing = html.match(section)?.[0]
  if (!existing || !reports[site] || existing.includes('<section', 1)) {
    throw new Error('Unexpected homepage press markup for ' + site)
  }
  // Keep a single feature, immediately after the magazine interview where present.
  const interview = /<section\b[^>]*\bid=["']bp-interview["'][^>]*>[\s\S]*?<\/section>/i
  const feature = pressSection(site)
  const next = interview.test(html)
    ? html.replace(section, '').replace(interview, block => block + feature)
    : html.replace(section, () => feature)
  if (next.includes('/renewal/press-feature.css')) return next
  return next.replace('</head>', '<link rel="stylesheet" href="/renewal/press-feature.css?v=1"></head>')
}
