// Only irreversibly redacted excerpts belong in public/renewal/assets/communication.
const samples = [
  {
    file: 'late-reply', height: 666, name: '의뢰인 A', sender: '의뢰인 A',
    tab: '늦은 밤 답장',
    icon: '<path d="M20.9 13.4A9 9 0 0 1 10.6 3.1a9 9 0 1 0 10.3 10.3Z"/>',
    caption: '밤 10시 20분에 온 문의에<br><em>3분 만에</em> 답했어요.',
    alt: '오후 10시 20분에 의뢰인이 사건 진행 상황을 물었고 오후 10시 23분에 변호사가 답한 카카오톡 화면'
  },
  {
    file: 'case-update', height: 701, name: '의뢰인 B', sender: '로앤이 담당자',
    tab: '진행 상황 공유',
    icon: '<path d="M3 19.9 4.2 16A9 9 0 1 1 8 20.1L3 21Z"/><path d="m8.3 11.7 2.5 2.5 4.9-5.1"/>',
    caption: '수사관과 통화한 뒤<br><em>진행 상황을 단체방에</em> 전했어요.',
    alt: '오전 10시 6분에 로앤이가 수사관에게 확인한 진행 상황을 공유하고, 오전 10시 30분에 의뢰인 B가 “넵 감사합니다”라고 답한 카카오톡 화면'
  }
]

const icon = path => '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>'
const enlarge = icon('<path d="M8.5 4H4v4.5m11.5-4.5H20v4.5M4 15.5V20h4.5m7 0H20v-4.5"/>')
const close = icon('<path d="m5 5 14 14M5 19 19 5"/>')
const picker = samples.map((s,i) => `<input class="rl-screen-choice" type="radio" name="rl-screen" id="rl-choice-${i}" aria-controls="rl-panel-${i}"${i===0?' checked':''}><label for="rl-choice-${i}">${icon(s.icon)}${s.tab}</label>`).join('')
const panels = samples.map((s,i) => `
  <figure class="rl-screen-panel" id="rl-panel-${i}">
    <figcaption>${s.caption}</figcaption>
    <a class="rl-screen-open" href="/renewal/assets/communication/${s.file}.webp" target="_blank" rel="noopener" aria-label="${s.tab} 대화 화면 확대" data-sample="${s.name} 단체방 · ${s.tab}">
      <span class="rl-screen-bar"><span>${s.sender}</span><span class="rl-screen-zoom">${enlarge}확대</span></span>
      <img width="709" height="${s.height}" loading="lazy" decoding="async" src="/renewal/assets/communication/${s.file}.webp" alt="${s.alt}">
    </a>
  </figure>`).join('')

const gallery = `<div class="rl-screens" role="group" aria-label="실제 카카오톡 대화 발췌">
  <div class="rl-screen-picker" role="radiogroup" aria-label="대화 선택">${picker}</div>
  ${panels}
  <div class="rl-screen-note">실제 대화에서 이름은 가명으로 바꾸고 사건을 알아볼 수 있는 부분은 가렸어요. 답변 시간은 상황에 따라 달라질 수 있어요.</div>
  <template class="rl-screen-template"><dialog class="rl-screen-dialog" aria-labelledby="rl-screen-label">
    <div><strong id="rl-screen-label"></strong><form method="dialog"><button aria-label="확대 화면 닫기" type="submit" autofocus>${close}</button></form></div>
    <img alt="">
  </dialog></template>
</div>`

// Only replace the existing victim-center explanation. The general center has
// its own introduction and should not inherit information specific to victims.
const guidance = `<div class="rl-contact-guide">
  <p>사건이 시작되면 <strong>로앤이 변호사 전원</strong>이 참여하는 단체방을 열어 드려요. 늦은 밤에도 문의에 답해 드려요.</p>
  <div class="rl-progress-guide">
    <h4>진행 상황은 어떻게 알 수 있나요?</h4>
    <p>피해자분이 형사사법포털(KICS·킥스)에서 사건 진행 상황을 확인하기 어려울 때가 있어요.</p>
    <p>로앤이가 <strong>수사기관에 정기적으로 직접 연락해</strong> 확인한 내용을 <strong>단체방에 공유해요.</strong></p>
  </div>
</div>`

export function withKakaoExcerpts(html) {
  if (html.includes('class="rl-screens"')) return html
  const card = /<article class="bp-contact-card">(<div class="bp-contact-badges">[\s\S]*?)<\/article>/
  const match = html.match(card)
  if (!match || !match[1].includes('카카오톡 단체방') || match[1].includes('<article')) throw Error('Unexpected Kakao contact card')
  const text = match[1].replace(/<p>착수금 입금 확인 후[^<]*<\/p>\s*<p[^>]*>피해자 사건은 형사사법포털[\s\S]*?<\/p>/, () => guidance)
  return html.replace(card, () => '<article class="bp-contact-card rl-contact"><div class="rl-contact-text">'+text+'</div>'+gallery+'</article>')
    .replace('</head>', '<link rel="stylesheet" href="/renewal/kakao-excerpts.css?v=2"><script defer src="/renewal/kakao-excerpts.js?v=1"></script></head>')
}
