#!/usr/bin/env python3
"""Generate static HTML for LGBTQ sub-pages and warrant/detention sub-pages."""
import json
import os
import re
import html as html_mod

BASE = '/home/claude/rohandlee_homepage/public/renewal/pages'
SITE = 'https://lawfirmrohandlee.com'

HEADER = '<header><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><button aria-controls="navigation" aria-expanded="false" class="menu">메뉴 +</button><nav id="navigation"><a href="/defense">형사 사건 대응</a><details class="nav-mega"><summary>업무 분야 <span>+</span></summary><div class="mega-content"><div class="mega-column"><a class="mega-title" href="/defense">형사사건 ↗</a><a href="/defense/dui">음주운전</a><a href="/defense/drugs">마약</a><a href="/defense/sexual-offense">성범죄 혐의 대응</a><a href="/defense/traffic">교통사고·교통범죄</a><a href="/defense/assault">폭행·상해</a><a href="/defense/fraud">사기·횡령·배임</a><a href="/defense/defamation">명예훼손·모욕</a><a href="/defense/gambling">도박</a><a href="/defense/medical">의료사건</a><a href="/defense/corporate">기업 형사</a><a href="/defense/warrant">구속영장·긴급체포</a></div><div class="mega-column"><a class="mega-title" href="/civil">민사·가사 ↗</a><a href="/civil/damages">손해배상</a><a href="/civil/contract">계약·대금 반환</a><a href="/civil/loan-deposit">대여금·보증금 분쟁</a><a href="/civil/real-estate">부동산·임대차·명도</a><a href="/civil/construction">공사·하자 분쟁</a><a href="/civil/divorce">이혼·재산분할</a><a href="/civil/parenting">양육권·양육비·면접교섭</a><a href="/civil/inheritance">상속·유류분</a><a href="/civil/labor">노동·임금 분쟁</a><a href="/business">기업·계약 자문</a></div><div class="mega-column"><a class="mega-title" href="/collection">채권추심 ↗</a><a href="/collection/b2b">기업 미수금</a><a href="/collection/personal-loan">개인 대여금</a><a href="/collection/fraud-recovery">사기 피해금 환수</a><a href="/collection/crypto-recovery">가상자산 추심</a><a href="/collection/wage">임금·퇴직금</a><a href="/collection/alimony">미지급 양육비</a><a href="/collection/construction">공사대금</a><a href="/collection/process">가압류·강제집행·회수 절차</a></div><div class="mega-column"><a class="mega-title" href="/crypto">가상자산·코인 ↗</a><a href="/crypto/listing">코인 상장 자문</a><a href="/crypto/ico-compliance">ICO·토큰 발행 규제</a><a href="/crypto/exchange-dispute">거래소 분쟁</a><a href="/crypto/fraud-defense">코인 사기 혐의 대응</a><a href="/crypto/seizure">가상자산 압류·가압류</a><a href="/crypto/tax">가상자산 과세 쟁점</a><a href="/crypto/defi">DeFi·NFT·DAO</a></div><div class="mega-column"><a class="mega-title" href="/voice-phishing">보이스피싱 ↗</a><a href="/voice-phishing/cash-delivery">현금 수거·전달 연루</a><a href="/voice-phishing/account-access">계좌·체크카드 제공</a><a href="/voice-phishing/job-scam">구인광고·아르바이트 연루</a><a href="/voice-phishing/account-freeze">계좌 지급정지·명의인 대응</a><a href="/voice-phishing/investigation">수사·구속·재판 대응</a></div></div></details><a href="/#lawyers">변호사 소개</a><a href="/centers">피해자 전문센터 ↗</a><a href="/cases">성공사례</a><a class="nav-cta" href="#contact">상담 안내 ↗</a></nav></header>'
CONTACT = '<section class="contact" id="contact"><span class="eyebrow">LET\'S TALK ABOUT YOUR NEXT STEP</span><h2>다음 선택,<br/>함께 생각하겠습니다.</h2><p>사건의 경위와 현재 단계를 알려주세요.<br/>대표변호사와의 상담으로 대응 방향을 확인하세요.</p><div class="actions"><a class="pill" href="tel:0322078788">032-207-8788 <span>↗</span></a><a class="text-link" href="/consultation" rel="noopener">상담 신청 ↗</a></div></section>'
FOOTER = '<footer><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><p>대표변호사 이유림 · 노채은<br/>사업자등록번호 <span style="white-space:nowrap">164-53-00955</span><br/>경기도 부천시 부일로205번길 54, 205호<br/>032-207-8788 · © ROH &amp; LEE. All rights reserved.</p><p class="production-footer-links"><a href="/lawyers">변호사 소개</a> · <a href="/blog">법률 칼럼</a> · <a href="/directions">오시는 길</a> · <a href="/privacy">개인정보처리방침</a> · <a href="/terms">이용약관</a> · </p></footer>'

def e(s):
    return html_mod.escape(s)

def bc_json(items):
    els = []
    for i, (name, url) in enumerate(items):
        els.append(f'{{"@type":"ListItem","position":{i+1},"name":"{e(name)}","item":"{url}"}}')
    return '[' + ','.join(els) + ']'

def faq_json(faqs):
    items = []
    for f in faqs:
        items.append(f'{{"@type":"Question","name":"{e(f["q"])}","acceptedAnswer":{{"@type":"Answer","text":"{e(f["a"])}"}}}}')
    return '[' + ','.join(items) + ']'

def faq_html(faqs):
    parts = []
    for f in faqs:
        parts.append(f'<details data-aeo=""><summary>{e(f["q"])}</summary><p>{e(f["a"])}</p></details>')
    return '\n'.join(parts)

def write_page(path, html_content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(html_content)


# ===== LGBTQ CRIME PAGES =====

def parse_ts_data():
    """Parse the TypeScript data file to extract crime and guide pages."""
    with open('/home/claude/rohandlee_homepage/src/data/lgbtq-crime.ts') as f:
        content = f.read()
    return content

def gen_lgbtq_crime_page(slug, title, meta_title, meta_desc, hero_title, hero_sub, intro, checklist, laws, faqs, canonical_path):
    bc = bc_json([
        ("홈", SITE),
        ("피해자 전문센터", f"{SITE}/centers"),
        ("성소수자 범죄피해 지원센터", f"{SITE}/centers/lgbtq-crime"),
        (title[:20], f"{SITE}{canonical_path}"),
    ])
    fq = faq_json(faqs)

    checklist_html = '\n'.join(f'<li>{e(c)}</li>' for c in checklist)
    laws_html = '\n'.join(f'<article><h3>{e(l["name"])}</h3><p>{e(l["desc"])}</p></article>' for l in laws)

    return f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/><title>{e(meta_title)} | 법률사무소 로앤이</title><meta content="{e(meta_desc)}" name="description"/><meta content="#0b1814" name="theme-color"/><link href="/renewal/style.css" rel="stylesheet"/><link href="/renewal/cinematic.css" rel="stylesheet"/><link href="/renewal/practice.css" rel="stylesheet"/><script defer="" src="/renewal/app.js"></script><script defer="" src="/renewal/cinematic.js"></script><script defer="" src="/renewal/practice.js"></script><meta content="index,follow,max-image-preview:large" name="robots"/><link href="{SITE}{canonical_path}" rel="canonical"/><meta content="website" property="og:type"/><meta content="ko_KR" property="og:locale"/><meta content="법률사무소 로앤이" property="og:site_name"/><meta content="{e(meta_title)} | 법률사무소 로앤이" property="og:title"/><meta content="{e(meta_desc)}" property="og:description"/><meta content="{SITE}{canonical_path}" property="og:url"/><meta content="summary_large_image" name="twitter:card"/><meta content="y8B4tXoCgV9DVJRsVV5PJAj0PiSnD2oe6etWwNUriUg" name="google-site-verification"/><meta content="5995d5d81d20805936e25878f764b2917885455a" name="naver-site-verification"/><meta content="A0ED0FC2A7C12594BB1D24ED91052900" name="msvalidate.01"/><link href="/favicon.ico" rel="icon"/><script type="application/ld+json">[{{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":{bc}}},{{"@context":"https://schema.org","@type":"Service","name":"{e(meta_title)}","url":"{SITE}{canonical_path}","provider":{{"@type":"LegalService","@id":"{SITE}/#legalservice","name":"법률사무소 로앤이"}}}}]</script><script type="application/ld+json" data-aeo="">{{"@context":"https://schema.org","@type":"FAQPage","mainEntity":{fq}}}</script><script defer="" src="/renewal/analytics.js"></script></head><body class="">{HEADER}<main><section class="subhero detail-hero"><div class="breadcrumb"><a href="/">홈</a> / <a href="/centers">피해자 전문센터</a> / <a href="/centers/lgbtq-crime">성소수자 범죄피해 지원센터</a> / {e(title)}</div><span class="eyebrow">ROH &amp; LEE / 성소수자 범죄피해 지원센터</span><h1>{e(hero_title)}</h1><p>{e(hero_sub)}</p><a class="pill" href="#contact">대표변호사 상담 문의 ↗</a></section><article class="rich-section"><div class="rich-copy"><p>{e(intro)}</p><h2>이런 경우 상담하세요</h2><ul>{checklist_html}</ul><h2>관련 법률</h2>{laws_html}</div></article><section class="rich-section faq-section" id="faq"><div class="rich-heading"><span class="eyebrow">QUESTIONS &amp; ANSWERS</span><h2>자주 묻는 질문</h2></div><div class="rich-faq">{faq_html(faqs)}</div></section>{CONTACT}</main>{FOOTER}</body></html>'''

def gen_lgbtq_guide_page(slug, title, meta_title, meta_desc, hero_title, hero_sub, sections, cta, canonical_path):
    bc = bc_json([
        ("홈", SITE),
        ("피해자 전문센터", f"{SITE}/centers"),
        ("성소수자 범죄피해 지원센터", f"{SITE}/centers/lgbtq-crime"),
        (title[:20], f"{SITE}{canonical_path}"),
    ])

    body_parts = []
    for sec in sections:
        body_parts.append(f'<h2>{e(sec["heading"])}</h2>')
        for p in sec.get('paragraphs', []):
            body_parts.append(f'<p>{e(p)}</p>')
        if sec.get('bullets'):
            body_parts.append('<ul>')
            for b in sec['bullets']:
                body_parts.append(f'<li>{e(b)}</li>')
            body_parts.append('</ul>')
    body_html = '\n'.join(body_parts)

    return f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/><title>{e(meta_title)} | 법률사무소 로앤이</title><meta content="{e(meta_desc)}" name="description"/><meta content="#0b1814" name="theme-color"/><link href="/renewal/style.css" rel="stylesheet"/><link href="/renewal/cinematic.css" rel="stylesheet"/><link href="/renewal/practice.css" rel="stylesheet"/><script defer="" src="/renewal/app.js"></script><script defer="" src="/renewal/cinematic.js"></script><script defer="" src="/renewal/practice.js"></script><meta content="index,follow,max-image-preview:large" name="robots"/><link href="{SITE}{canonical_path}" rel="canonical"/><meta content="website" property="og:type"/><meta content="ko_KR" property="og:locale"/><meta content="법률사무소 로앤이" property="og:site_name"/><meta content="{e(meta_title)} | 법률사무소 로앤이" property="og:title"/><meta content="{e(meta_desc)}" property="og:description"/><meta content="{SITE}{canonical_path}" property="og:url"/><meta content="summary_large_image" name="twitter:card"/><meta content="y8B4tXoCgV9DVJRsVV5PJAj0PiSnD2oe6etWwNUriUg" name="google-site-verification"/><meta content="5995d5d81d20805936e25878f764b2917885455a" name="naver-site-verification"/><meta content="A0ED0FC2A7C12594BB1D24ED91052900" name="msvalidate.01"/><link href="/favicon.ico" rel="icon"/><script type="application/ld+json">[{{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":{bc}}},{{"@context":"https://schema.org","@type":"Article","headline":"{e(meta_title)}","description":"{e(meta_desc[:200])}","url":"{SITE}{canonical_path}","author":{{"@type":"Organization","name":"법률사무소 로앤이"}},"publisher":{{"@type":"Organization","name":"법률사무소 로앤이"}},"datePublished":"2026-12-28"}}]</script><script defer="" src="/renewal/analytics.js"></script></head><body class="">{HEADER}<main><section class="subhero detail-hero"><div class="breadcrumb"><a href="/">홈</a> / <a href="/centers">피해자 전문센터</a> / <a href="/centers/lgbtq-crime">성소수자 범죄피해 지원센터</a> / {e(title)}</div><span class="eyebrow">ROH &amp; LEE / 사건 대응 가이드</span><h1>{e(hero_title)}</h1><p>{e(hero_sub)}</p><a class="pill" href="#contact">대표변호사 상담 문의 ↗</a></section><article class="rich-section"><div class="rich-copy">{body_html}<p class="source-cta"><strong>{e(cta)}</strong></p></div></article>{CONTACT}</main>{FOOTER}</body></html>'''


# ===== WARRANT/DETENTION PAGES =====

def gen_warrant_page(region):
    slug = region['slug']
    name = region['name']
    area = region['area']
    address = region['address']
    phone = region['phone']
    note = region.get('note', '')
    local = region.get('local', '')
    faqs = region.get('faq', [])
    police = region.get('police', [])

    canonical_path = f'/defense/warrant/{slug}'
    meta_title = f'{name} 변호인접견 | 구속 시 변호사 접견 안내'
    meta_desc = f'{name}({address})에 구속된 가족을 위한 변호인접견 안내. {area} 지역 긴급체포·구속영장 대응. 대표변호사 직접 접견. 032-207-8788.'

    bc = bc_json([
        ("홈", SITE),
        ("형사 사건 대응", f"{SITE}/defense"),
        ("구속영장·긴급체포", f"{SITE}/defense/warrant"),
        (f"{name} 변호인접견", f"{SITE}{canonical_path}"),
    ])

    police_html = ', '.join(e(p) for p in police) if police else ''

    return f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/><title>{e(meta_title)} | 법률사무소 로앤이</title><meta content="{e(meta_desc)}" name="description"/><meta content="#0b1814" name="theme-color"/><link href="/renewal/style.css" rel="stylesheet"/><link href="/renewal/cinematic.css" rel="stylesheet"/><link href="/renewal/practice.css" rel="stylesheet"/><script defer="" src="/renewal/app.js"></script><script defer="" src="/renewal/cinematic.js"></script><script defer="" src="/renewal/practice.js"></script><meta content="index,follow,max-image-preview:large" name="robots"/><link href="{SITE}{canonical_path}" rel="canonical"/><meta content="website" property="og:type"/><meta content="ko_KR" property="og:locale"/><meta content="법률사무소 로앤이" property="og:site_name"/><meta content="{e(meta_title)} | 법률사무소 로앤이" property="og:title"/><meta content="{e(meta_desc)}" property="og:description"/><meta content="{SITE}{canonical_path}" property="og:url"/><meta content="summary_large_image" name="twitter:card"/><meta content="y8B4tXoCgV9DVJRsVV5PJAj0PiSnD2oe6etWwNUriUg" name="google-site-verification"/><meta content="5995d5d81d20805936e25878f764b2917885455a" name="naver-site-verification"/><meta content="A0ED0FC2A7C12594BB1D24ED91052900" name="msvalidate.01"/><link href="/favicon.ico" rel="icon"/><script type="application/ld+json">[{{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":{bc}}},{{"@context":"https://schema.org","@type":"LegalService","@id":"{SITE}/#legalservice","name":"법률사무소 로앤이","url":"{SITE}","telephone":"+82-32-207-8788"}}]</script><script type="application/ld+json" data-aeo="">{{"@context":"https://schema.org","@type":"FAQPage","mainEntity":{faq_json(faqs)}}}</script><script defer="" src="/renewal/analytics.js"></script></head><body class="">{HEADER}<main><section class="subhero detail-hero"><div class="breadcrumb"><a href="/">홈</a> / <a href="/defense">형사 사건 대응</a> / <a href="/defense/warrant">구속영장·긴급체포</a> / {e(name)} 변호인접견</div><span class="eyebrow">ROH &amp; LEE / 구속영장·긴급체포</span><h1>{e(name)} 변호인접견</h1><p>{e(meta_desc)}</p><a class="pill" href="#contact">대표변호사 긴급 상담 ↗</a></section><article class="rich-section"><div class="rich-copy"><h2>{e(name)} 기본 정보</h2><ul><li><strong>주소:</strong> {e(address)}</li><li><strong>전화:</strong> {e(phone)}</li><li><strong>관할 지역:</strong> {e(area)}</li><li><strong>관할 경찰서:</strong> {police_html}</li></ul><p>{e(note)}</p><h2>변호인접견이란</h2><p>변호인접견은 구속된 피의자·피고인이 변호사와 비공개로 면담하는 절차입니다. 일반접견과 달리 시간 제한이 없고, 교도관이 대화 내용을 듣거나 기록하지 않습니다. 형사소송법 제34조에 따라 구속된 사람은 변호인과 접견할 권리가 보장됩니다.</p><h2>{e(area)} 지역에서 체포·구속된 경우</h2><p>{e(local)}</p><h2>로앤이 변호인접견 절차</h2><ul><li>전화 상담으로 사건 경위와 현재 구금 상태를 확인합니다.</li><li>대표변호사가 직접 {e(name)}에 방문하여 접견합니다.</li><li>접견 후 가족에게 접견 결과와 향후 대응 방향을 안내합니다.</li><li>구속적부심, 보석, 구속취소 등 석방 절차를 검토합니다.</li></ul></div></article><section class="rich-section faq-section" id="faq"><div class="rich-heading"><span class="eyebrow">QUESTIONS &amp; ANSWERS</span><h2>{e(name)} 접견 관련 질문</h2></div><div class="rich-faq">{faq_html(faqs)}</div></section>{CONTACT}</main>{FOOTER}</body></html>'''


if __name__ == '__main__':
    # Parse LGBTQ crime data using regex from the TS file
    ts = parse_ts_data()

    # Crime pages - extract using the structured data we already read
    crime_data = [
        # Manually parsed from the TS file we just read
        {"slug": "sexual-violence", "cardTitle": "동성간 성폭력·강제추행", "metaTitle": "동성간 성폭력·강제추행 — 남성도 성범죄 피해자입니다", "metaDescription": "동성간 성폭력, 남성 강제추행, 파트너 간 성범죄 피해 법적 대응. 형법은 피해자의 성별을 구분하지 않습니다. 대표변호사 직접 수행.", "heroTitle": "동성간 성폭력도 범죄입니다.", "heroSubtitle": "형법은 피해자의 성별을 구분하지 않습니다.", "intro": "2013년 6월 시행된 형법 개정으로 강간죄의 대상이 '부녀'에서 '사람'으로 바뀌었습니다. 남성도, 동성 간에도 강간·강제추행의 피해자가 될 수 있으며, 수사기관은 피해자의 성별이나 성적 지향과 무관하게 동일한 절차로 사건을 처리해야 합니다. 법률사무소 로앤이는 남성 피해자와 동성간 성폭력 피해자의 고소부터 재판, 손해배상까지 대표변호사가 직접 대리합니다.", "checklist": ["파트너가 거부 의사를 무시하고 폭행·협박으로 성관계를 강요한 경우", "술자리·모임에서 의식이 흐린 상태를 이용해 성행위·추행을 당한 경우", "지인·선후배에게 강제추행을 당한 경우", "클럽·바에서 만난 사람에게 성폭력을 당한 경우", "직장 내 동성 상사에게 성추행·성희롱을 당한 경우"], "laws": [{"name": "형법 제297조(강간)", "desc": "폭행 또는 협박으로 사람을 강간한 자는 3년 이상의 유기징역에 처합니다."}, {"name": "형법 제298조(강제추행)", "desc": "폭행 또는 협박으로 사람을 추행한 자는 10년 이하의 징역 또는 1,500만 원 이하의 벌금에 처합니다."}, {"name": "형법 제299조(준강간·준강제추행)", "desc": "심신상실 또는 항거불능 상태를 이용해 간음·추행한 자는 강간·강제추행의 예에 따라 처벌합니다."}], "faqs": [{"q": "남성도 강간죄 피해자가 될 수 있나요?", "a": "네. 2013년 6월 시행된 형법 개정으로 강간죄의 대상이 '부녀'에서 '사람'으로 바뀌어, 남성도 강간죄의 피해자가 됩니다."}, {"q": "합의된 성관계 도중 그만하라고 했는데 상대가 멈추지 않았습니다. 범죄가 되나요?", "a": "거부 의사를 밝힌 이후 상대가 폭행·협박으로 행위를 계속했거나, 저항하기 어려운 상태를 이용했다면 강간 또는 강제추행이 성립할 수 있습니다."}, {"q": "수사 과정에서 제 성정체성이 알려지나요?", "a": "피해자의 성적 지향은 범죄 성립 여부와 관계가 없으므로 수사의 대상이 아닙니다. 변호사가 조사에 동석해 사건과 무관한 질문을 제지할 수 있습니다."}]},
        {"slug": "dating-app", "cardTitle": "데이팅앱 범죄", "metaTitle": "데이팅앱 성범죄·사기·협박 — 앱에서 만났어도 범죄는 범죄", "metaDescription": "데이팅앱을 통해 만난 상대에 의한 성범죄, 사기, 협박 피해 법적 대응. 프로필·대화 증거 확보부터 고소까지 대표변호사가 직접 수행합니다.", "heroTitle": "앱에서 만났다고 범죄가 아닌 것은 아닙니다.", "heroSubtitle": "만남의 경위와 관계없이, 범죄 피해는 법의 보호를 받습니다.", "intro": "데이팅앱에서 시작된 만남이라는 이유로 피해를 말하지 못하는 경우가 많습니다. 그러나 어떤 경로로 만났는지는 범죄 성립과 무관합니다. 앱에서 만난 상대에 의한 성범죄, 연애를 가장한 금전 편취, 대화 내용이나 사진을 빌미로 한 협박은 모두 형사처벌 대상입니다.", "checklist": ["데이팅앱으로 만난 상대에게 성폭력·강제추행을 당한 경우", "연애 감정을 이용한 금전 편취(로맨스 스캠)를 당한 경우", "프로필 사진·대화 내용을 빌미로 협박이나 금전 요구를 받는 경우"], "laws": [{"name": "형법 제297조·제298조·제299조", "desc": "강간·강제추행·준강간 등 성범죄 전반에 적용됩니다."}, {"name": "형법 제347조(사기)", "desc": "연애 감정을 이용해 돈을 받아낸 경우 10년 이하의 징역 또는 2,000만 원 이하의 벌금에 처합니다."}], "faqs": [{"q": "앱에서 만나 함께 숙소에 갔는데도 성범죄가 성립하나요?", "a": "만남이나 동행에 응한 것과 성행위에 동의한 것은 별개입니다."}, {"q": "앱 프로필과 대화 캡처본도 증거가 되나요?", "a": "네. 앱 프로필, 대화 내용, 통화 기록, 송금 내역은 모두 증거로 활용됩니다."}, {"q": "상대가 계정을 삭제하고 잠적했는데 찾을 수 있나요?", "a": "고소가 접수되면 수사기관이 영장 등을 통해 앱 운영사에 가입자 정보와 접속 기록을 요청할 수 있습니다."}]},
        {"slug": "drug-facilitated", "cardTitle": "약물 이용 성범죄", "metaTitle": "약물 이용 성범죄 (GHB·chemsex) — 기억이 없어도 고소 가능", "metaDescription": "약물(GHB, 졸피뎀 등)을 이용한 성범죄 피해 법적 대응. 기억이 없어도 고소할 수 있습니다.", "heroTitle": "기억이 나지 않는 사이에 일어난 일도 범죄입니다.", "heroSubtitle": "약물로 저항할 수 없는 상태를 만들거나 이용한 성행위는 처벌됩니다.", "intro": "약물로 의식을 잃거나 판단이 흐려진 상태에서 이루어진 성행위는 준강간·준강제추행(형법 제299조)으로 처벌됩니다. 피해자가 스스로 약물을 사용했더라도, 저항할 수 없는 상태를 이용한 성행위라면 피해자로서 보호받습니다.", "checklist": ["술자리·파티에서 의식을 잃은 후 성범죄를 당한 정황이 있는 경우", "음료에 약물(GHB, 졸피뎀 등)이 들어간 것으로 의심되는 경우", "기억이 끊긴 시간이 있고 신체에 이상 징후가 있는 경우"], "laws": [{"name": "형법 제299조(준강간·준강제추행)", "desc": "심신상실 또는 항거불능 상태를 이용해 간음·추행하면 강간·강제추행의 예에 따라 처벌합니다."}, {"name": "마약류관리법", "desc": "GHB 등 향정신성의약품을 타인에게 투여한 행위는 성범죄와 별도로 처벌됩니다."}], "faqs": [{"q": "약물 검사를 하지 못했는데 고소할 수 있나요?", "a": "가능합니다. CCTV 영상, 목격자 진술, 메시지와 위치 기록 등 다른 증거로도 피해 사실을 입증할 수 있습니다."}, {"q": "약물을 함께 사용한 경우에도 피해자로 인정받나요?", "a": "네. 약물을 스스로 사용했더라도, 의식이 없거나 저항할 수 없는 상태를 이용한 성행위는 준강간에 해당할 수 있습니다."}, {"q": "기억이 전혀 나지 않는데 고소할 수 있나요?", "a": "기억이 끊겼다는 사실 자체가 심신상실 상태를 보여주는 정황이 될 수 있습니다."}]},
        {"slug": "revenge-porn", "cardTitle": "불법촬영·유포·협박", "metaTitle": "불법촬영·유포 협박 — 동의 없는 촬영과 유포는 범죄", "metaDescription": "동의 없는 성적 촬영, 촬영물 유포, 유포 협박에 대한 법적 대응. 삭제 요청부터 형사 고소, 손해배상까지.", "heroTitle": "동의 없이 촬영하거나 유포하는 것은 범죄입니다.", "heroSubtitle": "'유포하겠다'는 협박도 범죄입니다.", "intro": "남성 피해자의 불법촬영·유포 피해는 성정체성 노출에 대한 걱정 때문에 신고되지 않는 경우가 많습니다. 그러나 동의 없는 촬영, 유포, 촬영물을 이용한 협박은 모두 무겁게 처벌됩니다.", "checklist": ["성행위 중 동의 없이 촬영된 경우", "촬영에는 동의했지만 동의 없이 유포하겠다고 협박받는 경우", "이별 후 촬영물을 빌미로 금전을 요구받는 경우"], "laws": [{"name": "성폭력처벌법 제14조 제1항(카메라등이용촬영)", "desc": "동의 없이 성적 수치심을 유발할 수 있는 신체를 촬영하면 7년 이하의 징역 또는 5,000만 원 이하의 벌금에 처합니다."}, {"name": "성폭력처벌법 제14조의3(촬영물 등을 이용한 협박)", "desc": "성적 촬영물을 이용해 협박한 자는 1년 이상의 유기징역에 처합니다."}], "faqs": [{"q": "촬영에는 동의했는데, 유포를 막을 수 있나요?", "a": "네. 촬영에 동의했더라도 유포에 동의하지 않았다면 유포는 별도의 범죄입니다."}, {"q": "이미 유포된 촬영물을 삭제할 수 있나요?", "a": "플랫폼에 삭제를 요청하고, 방송통신심의위원회를 통해 삭제·차단을 요청할 수 있습니다."}, {"q": "얼굴이 나오지 않은 촬영물도 범죄가 되나요?", "a": "네. 얼굴이 나오지 않아도 동의 없이 성적 수치심을 유발할 수 있는 신체를 촬영했다면 처벌 대상입니다."}]},
        {"slug": "hate-crime", "cardTitle": "혐오범죄", "metaTitle": "혐오범죄 법적 대응 — 성정체성을 이유로 한 폭력은 범죄", "metaDescription": "성소수자를 대상으로 한 폭행, 모욕, 협박, 직장 내 괴롭힘 등 혐오범죄에 대한 법적 대응.", "heroTitle": "성정체성을 이유로 한 폭력은 명백한 범죄입니다.", "heroSubtitle": "'그런 사람이니까 맞아도 된다'는 말은 법적 근거가 없습니다.", "intro": "한국에는 혐오범죄를 따로 규정한 법률은 없지만, 성정체성을 이유로 한 폭행·상해·협박·모욕·명예훼손은 모두 현행 형법으로 처벌됩니다.", "checklist": ["성소수자라는 이유로 폭행을 당한 경우", "외모·말투·행동을 이유로 모욕이나 명예훼손을 당한 경우", "성정체성이 알려진 뒤 직장에서 따돌림·괴롭힘을 당하는 경우"], "laws": [{"name": "형법 제257조(상해)", "desc": "7년 이하의 징역, 10년 이하의 자격정지 또는 1,000만 원 이하의 벌금에 처합니다."}, {"name": "형법 제311조(모욕)", "desc": "공연히 사람을 모욕한 자는 1년 이하의 징역이나 금고 또는 200만 원 이하의 벌금에 처합니다."}], "faqs": [{"q": "한국에 혐오범죄 처벌법이 있나요?", "a": "별도 법률은 없지만 폭행·상해·협박·모욕·명예훼손 등 현행 형법으로 처벌할 수 있습니다."}, {"q": "온라인에서 성정체성을 이유로 집단 공격을 받고 있습니다.", "a": "온라인 명예훼손은 정보통신망법에 따라 가중처벌됩니다. 게시글을 URL·작성자·날짜가 보이도록 보존한 뒤 고소하세요."}, {"q": "직장에서 커밍아웃 후 따돌림을 당하고 있습니다.", "a": "직장 내 괴롭힘은 근로기준법 제76조의2로 금지되며, 사용자는 조사와 보호조치를 해야 합니다."}]},
        {"slug": "outing-blackmail", "cardTitle": "아웃팅·협박·갈취", "metaTitle": "아웃팅 협박·갈취 — '말하겠다'는 한마디도 범죄", "metaDescription": "성정체성을 빌미로 한 협박, 금전 갈취, 아웃팅에 대한 법적 대응. 공갈죄 10년 이하 징역.", "heroTitle": "'말하겠다'는 한마디도 범죄가 됩니다.", "heroSubtitle": "성정체성을 빌미로 한 협박·갈취는 형사처벌 대상입니다.", "intro": "'가족에게 알리겠다', '회사에 말하겠다'는 위협은 피해자를 침묵하게 만드는 가장 흔한 수단입니다. 이런 말로 공포심을 주면 협박죄, 돈을 받아내면 공갈죄가 성립합니다.", "checklist": ["성정체성을 가족·직장에 알리겠다고 협박받는 경우", "성정체성 폭로를 빌미로 금전을 요구받는 경우", "데이팅앱 대화·사진을 빌미로 협박받는 경우"], "laws": [{"name": "형법 제350조(공갈)", "desc": "사람을 공갈하여 재물을 받거나 재산상 이익을 얻으면 10년 이하의 징역 또는 2,000만 원 이하의 벌금에 처합니다."}, {"name": "형법 제283조(협박)", "desc": "돈을 요구하지 않더라도 폭로하겠다며 공포심을 주면 3년 이하의 징역, 500만 원 이하의 벌금 등에 처합니다."}], "faqs": [{"q": "아웃팅 자체가 처벌되나요?", "a": "별도 법률은 없지만 협박·공갈의 수단으로 쓰면 처벌되고, 공연히 사실을 퍼뜨린 경우 명예훼손이 성립할 수 있습니다."}, {"q": "이미 돈을 보냈는데 고소할 수 있나요?", "a": "네. 돈을 보낸 뒤에도 공갈죄로 고소할 수 있고, 계좌이체 기록은 오히려 강력한 증거가 됩니다."}, {"q": "협박 메시지를 캡처해 두면 증거가 되나요?", "a": "네. 카카오톡, 문자, SNS 메시지는 핵심 증거입니다. 발신자 정보와 날짜가 함께 보이도록 캡처하세요."}]},
    ]

    guide_data = [
        {"slug": "evidence", "cardTitle": "증거 보존 가이드", "metaTitle": "성소수자 범죄피해 증거 보존 가이드", "metaDescription": "메신저 대화, 데이팅앱 기록, 약물 검사, CCTV 등 범죄피해 증거를 법적으로 유효하게 보존하는 방법.", "heroTitle": "성소수자 범죄피해 증거 보존 가이드", "heroSubtitle": "증거는 시간이 지날수록 사라집니다. 지금 할 수 있는 것부터 시작하세요.", "sections": [{"heading": "왜 증거 보존이 중요한가?", "paragraphs": ["성범죄·협박 사건은 목격자가 없는 경우가 많아, 피해자 진술과 함께 이를 뒷받침하는 객관적 자료가 사건의 방향을 좌우합니다."]}, {"heading": "디지털 증거 보존법", "paragraphs": ["디지털 증거는 원본을 지우지 않는 것이 가장 중요합니다."], "bullets": ["메신저 대화: 상대의 프로필과 날짜가 함께 보이도록 화면 전체를 캡처하세요.", "데이팅앱: 상대 프로필, 대화 내용을 상대가 계정을 지우기 전에 즉시 캡처하세요.", "송금 내역: 협박에 응해 돈을 보냈다면 계좌이체 내역을 보관하세요."]}, {"heading": "신체·현장 증거 보존법", "paragraphs": ["성범죄와 폭행은 신체에 남은 흔적이 중요한 증거입니다."], "bullets": ["성범죄: 가능하면 씻기 전에 병원이나 해바라기센터에서 증거 채취를 받으세요.", "약물 이용이 의심되면: 소변을 참거나 용기에 받아 두고 바로 검사받으세요.", "CCTV: 보존 기간이 짧아 며칠 만에 지워지기도 합니다."]}], "cta": "변호사 상담을 통해 사건에 맞는 증거 확보 전략을 세우세요."},
        {"slug": "privacy", "cardTitle": "수사·재판 과정 프라이버시 보호", "metaTitle": "수사·재판 과정 프라이버시 보호 — 성정체성은 보호됩니다", "metaDescription": "수사·재판 과정에서 성정체성이 알려지지 않도록 보호하는 법적 장치와 변호사의 비밀유지의무 안내.", "heroTitle": "수사·재판 과정에서 성정체성은 보호됩니다", "heroSubtitle": "신고를 망설이게 하는 가장 큰 이유, 사생활 노출에 대한 걱정에 답합니다.", "sections": [{"heading": "변호사의 비밀유지의무란?", "paragraphs": ["변호사는 변호사법 제26조에 따라 직무상 알게 된 비밀을 누설해서는 안 됩니다. 로앤이는 대표변호사 한 명이 상담부터 종결까지 직접 수행합니다."]}, {"heading": "수사 과정에서 성정체성이 알려지나요?", "paragraphs": ["피해자의 성적 지향은 범죄 성립 여부와 관계가 없으므로 수사의 대상이 아닙니다."], "bullets": ["변호사가 피해자 조사에 동석해 사건과 무관한 사생활 질문을 제지할 수 있습니다.", "성폭력 피해자는 신뢰관계인 동석, 진술 영상녹화 등 보호 제도를 이용할 수 있습니다."]}, {"heading": "직장·가족에게 알려지지 않으려면", "paragraphs": ["사건이 주변에 알려지는 경로는 대부분 우편물과 연락처입니다."], "bullets": ["수사기관과 법원에 보낼 송달 주소를 변호사 사무실로 지정할 수 있습니다.", "변호사가 선임되면 수사기관·법원과의 연락을 변호사가 대신 받습니다."]}], "cta": "대표변호사가 직접 수행해 사건 내용을 아는 사람을 최소화합니다."},
        {"slug": "process", "cardTitle": "형사 고소 절차 안내", "metaTitle": "성소수자 범죄피해 고소 절차 — 상담부터 재판까지", "metaDescription": "증거 확보, 고소장 작성, 수사기관 동행, 재판, 합의까지 형사 고소 전 과정 안내.", "heroTitle": "성소수자 범죄피해, 고소는 이렇게 진행됩니다", "heroSubtitle": "처음 겪는 형사절차, 단계마다 무엇이 일어나는지 미리 알아두세요.", "sections": [{"heading": "고소 전 준비", "paragraphs": ["고소 전에는 피해 사실을 시간 순서대로 정리하고, 남아 있는 증거를 보존하는 것이 먼저입니다."]}, {"heading": "고소장 작성·제출", "paragraphs": ["고소장에는 피해 사실, 적용 법조, 증거 목록이 담깁니다. 로앤이에서는 대표변호사가 고소장을 직접 작성하고 제출합니다."]}, {"heading": "수사 과정", "paragraphs": ["고소가 접수되면 경찰이 수사를 시작합니다."], "bullets": ["피해자 조사: 변호사가 동석해 진술을 돕고 불필요한 질문을 제지합니다.", "의견서 제출: 변호사가 법리와 증거를 정리한 의견서를 수사기관에 제출합니다."]}, {"heading": "합의와 손해배상", "paragraphs": ["합의는 의무가 아니며, 합의 여부와 조건은 피해자가 결정합니다. 합의하지 않더라도 민사소송으로 손해배상을 청구할 수 있습니다."]}], "cta": "대표변호사가 고소부터 재판까지 전 과정을 직접 수행합니다."},
    ]

    # Generate LGBTQ crime pages
    count = 0
    for cd in crime_data:
        path = f'{BASE}/centers/lgbtq-crime/{cd["slug"]}/index.html'
        canonical = f'/centers/lgbtq-crime/{cd["slug"]}'
        html = gen_lgbtq_crime_page(cd["slug"], cd["cardTitle"], cd["metaTitle"], cd["metaDescription"], cd["heroTitle"], cd["heroSubtitle"], cd["intro"], cd["checklist"], cd["laws"], cd["faqs"], canonical)
        write_page(path, html)
        count += 1
    print(f'LGBTQ crime pages: {count}')

    # Generate LGBTQ guide pages
    gcount = 0
    for gd in guide_data:
        path = f'{BASE}/centers/lgbtq-crime/guide/{gd["slug"]}/index.html'
        canonical = f'/centers/lgbtq-crime/guide/{gd["slug"]}'
        html = gen_lgbtq_guide_page(gd["slug"], gd["cardTitle"], gd["metaTitle"], gd["metaDescription"], gd["heroTitle"], gd["heroSubtitle"], gd["sections"], gd["cta"], canonical)
        write_page(path, html)
        gcount += 1
    print(f'LGBTQ guide pages: {gcount}')

    # Generate warrant/detention pages
    regions = json.load(open('/home/claude/rohandlee_homepage/src/data/detention/regions.json'))
    wcount = 0
    for region in regions:
        path = f'{BASE}/defense/warrant/{region["slug"]}/index.html'
        html = gen_warrant_page(region)
        write_page(path, html)
        wcount += 1
    print(f'Warrant pages: {wcount}')

    print(f'\nTotal: {count + gcount + wcount} pages')

