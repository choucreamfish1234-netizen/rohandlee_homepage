#!/usr/bin/env python3
"""Generate static HTML pages for sexual crime center sub-pages from TypeScript data."""
import os, re, json, html

BASE = os.path.join(os.path.dirname(__file__), '..', 'public', 'renewal', 'pages')
SITE = 'https://lawfirmrohandlee.com'

HEADER = '<header><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><button aria-controls="navigation" aria-expanded="false" class="menu">메뉴 +</button><nav id="navigation"><a href="/defense">형사 사건 대응</a><details class="nav-mega"><summary>업무 분야 <span>+</span></summary><div class="mega-content"><div class="mega-column"><a class="mega-title" href="/defense">형사사건 ↗</a><a href="/defense/dui">음주운전</a><a href="/defense/drugs">마약</a><a href="/defense/sexual-offense">성범죄 혐의 대응</a><a href="/defense/traffic">교통사고·교통범죄</a><a href="/defense/assault">폭행·상해</a><a href="/defense/fraud">사기·횡령·배임</a><a href="/defense/defamation">명예훼손·모욕</a><a href="/defense/gambling">도박</a><a href="/defense/medical">의료사건</a><a href="/defense/corporate">기업 형사</a><a href="/defense/warrant">구속영장·긴급체포</a></div><div class="mega-column"><a class="mega-title" href="/civil">민사·가사 ↗</a><a href="/civil/damages">손해배상</a><a href="/civil/contract">계약·대금 반환</a><a href="/civil/loan-deposit">대여금·보증금 분쟁</a><a href="/civil/real-estate">부동산·임대차·명도</a><a href="/civil/construction">공사·하자 분쟁</a><a href="/civil/divorce">이혼·재산분할</a><a href="/civil/parenting">양육권·양육비·면접교섭</a><a href="/civil/inheritance">상속·유류분</a><a href="/civil/labor">노동·임금 분쟁</a><a href="/business">기업·계약 자문</a></div><div class="mega-column"><a class="mega-title" href="/collection">채권추심 ↗</a><a href="/collection/b2b">기업 미수금</a><a href="/collection/personal-loan">개인 대여금</a><a href="/collection/fraud-recovery">사기 피해금 환수</a><a href="/collection/crypto-recovery">가상자산 추심</a><a href="/collection/wage">임금·퇴직금</a><a href="/collection/alimony">미지급 양육비</a><a href="/collection/construction">공사대금</a><a href="/collection/process">가압류·강제집행·회수 절차</a></div><div class="mega-column"><a class="mega-title" href="/crypto">가상자산·코인 ↗</a><a href="/crypto/listing">코인 상장 자문</a><a href="/crypto/ico-compliance">ICO·토큰 발행 규제</a><a href="/crypto/exchange-dispute">거래소 분쟁</a><a href="/crypto/fraud-defense">코인 사기 혐의 대응</a><a href="/crypto/seizure">가상자산 압류·가압류</a><a href="/crypto/tax">가상자산 과세 쟁점</a><a href="/crypto/defi">DeFi·NFT·DAO</a></div><div class="mega-column"><a class="mega-title" href="/voice-phishing">보이스피싱 ↗</a><a href="/voice-phishing/cash-delivery">현금 수거·전달 연루</a><a href="/voice-phishing/account-access">계좌·체크카드 제공</a><a href="/voice-phishing/job-scam">구인광고·아르바이트 연루</a><a href="/voice-phishing/account-freeze">계좌 지급정지·명의인 대응</a><a href="/voice-phishing/investigation">수사·구속·재판 대응</a></div></div></details><a href="/#lawyers">변호사 소개</a><a href="/centers">피해자 전문센터 ↗</a><a href="/cases">성공사례</a><a class="nav-cta" href="#contact">상담 안내 ↗</a></nav></header>'

CONTACT = '<section class="contact" id="contact"><span class="eyebrow">LET\'S TALK ABOUT YOUR NEXT STEP</span><h2>다음 선택,<br/>함께 생각하겠습니다.</h2><p>사건의 경위와 현재 단계를 알려주세요.<br/>대표변호사와의 상담으로 대응 방향을 확인하세요.</p><div class="actions"><a class="pill" href="tel:0322078788">032-207-8788 <span>↗</span></a><a class="text-link" href="/consultation" rel="noopener">상담 신청 ↗</a></div></section>'

FOOTER = '<footer><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><p>대표변호사 이유림 · 노채은<br/>사업자등록번호 <span style="white-space:nowrap">164-53-00955</span><br/>경기도 부천시 부일로205번길 54, 205호<br/>032-207-8788 · © ROH &amp; LEE. All rights reserved.</p><p class="production-footer-links"><a href="/lawyers">변호사 소개</a> · <a href="/blog">법률 칼럼</a> · <a href="/directions">오시는 길</a> · <a href="/privacy">개인정보처리방침</a> · <a href="/terms">이용약관</a> · </p></footer>'

LS_JSON = '{"@context":"https://schema.org","@type":"LegalService","@id":"https://lawfirmrohandlee.com/#legalservice","name":"법률사무소 로앤이","url":"https://lawfirmrohandlee.com","telephone":"+82-32-207-8788","address":{"@type":"PostalAddress","streetAddress":"부일로205번길 54, 205호","addressLocality":"부천시","addressRegion":"경기도","postalCode":"14544","addressCountry":"KR"}}'


def parse_ts_array(filepath, var_pattern):
    """Parse a TypeScript array of objects into Python dicts."""
    with open(filepath) as f:
        content = f.read()
    # Find the array content
    match = re.search(var_pattern + r'\s*=\s*\[', content)
    if not match:
        return []

    items = []
    # Use a simpler approach: extract each object by finding slug patterns
    # and then extracting fields
    obj_starts = [m.start() for m in re.finditer(r'\{\s*\n\s*slug:', content)]

    for i, start in enumerate(obj_starts):
        end = obj_starts[i+1] if i+1 < len(obj_starts) else len(content)
        chunk = content[start:end]

        item = {}
        # Extract simple string fields
        for field in ['slug', 'title', 'metaTitle', 'metaDescription', 'law', 'empathy',
                      'legalExplanation', 'practicalGuide', 'geoStatement']:
            m = re.search(field + r":\s*'((?:[^'\\]|\\.|'(?=[^,}\n]))*)'", chunk)
            if not m:
                m = re.search(field + r':\s*"((?:[^"\\]|\\.)*)"', chunk)
            if m:
                item[field] = m.group(1).replace("\\'", "'").replace('\\"', '"').replace('\\n', '\n')

        # Extract content field (may use backtick template literal)
        m = re.search(r'content:\s*`((?:[^`\\]|\\.)*)`', chunk)
        if m:
            item['content'] = m.group(1).replace('\\n', '\n')

        # Extract bookReference
        br_match = re.search(r'bookReference:\s*\{((?:[^}]|\n)*)\}', chunk)
        if br_match:
            br = br_match.group(1)
            br_content = re.search(r"content:\s*'((?:[^'\\]|\\.|'(?=[^,}\n]))*)'", br)
            if not br_content:
                br_content = re.search(r'content:\s*"((?:[^"\\]|\\.)*)"', br)
            item['bookContent'] = br_content.group(1).replace("\\'", "'").replace('\\n', '\n') if br_content else ''

        # Extract FAQs
        faqs = []
        faq_matches = re.finditer(r"\{\s*q:\s*'((?:[^'\\]|\\.)*)',\s*a:\s*'((?:[^'\\]|\\.)*)'", chunk)
        for fm in faq_matches:
            faqs.append({'q': fm.group(1).replace("\\'", "'"), 'a': fm.group(2).replace("\\'", "'")})
        item['faqs'] = faqs

        if 'slug' in item:
            items.append(item)

    return items


def text_to_html(text):
    """Convert plain text with ■ headers and numbered lists to HTML."""
    if not text:
        return ''
    lines = text.split('\n')
    result = []
    in_list = False
    for line in lines:
        line = line.strip()
        if not line:
            if in_list:
                result.append('</ul>')
                in_list = False
            continue
        if line.startswith('■ '):
            if in_list:
                result.append('</ul>')
                in_list = False
            result.append(f'<h3>{html.escape(line[2:])}</h3>')
        elif line.startswith('(') and line[1].isdigit() and ')' in line[:5]:
            if not in_list:
                result.append('<ul>')
                in_list = True
            item_text = re.sub(r'^\(\d+\)\s*', '', line)
            item_text = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html.escape(item_text))
            result.append(f'<li>{item_text}</li>')
        elif line.startswith('[') and ']' in line:
            if in_list:
                result.append('</ul>')
                in_list = False
            heading = line.strip('[]')
            result.append(f'<h3>{html.escape(heading)}</h3>')
        elif re.match(r'^\d+[\.\)]\s', line):
            if not in_list:
                result.append('<ul>')
                in_list = True
            item_text = re.sub(r'^\d+[\.\)]\s*', '', line)
            item_text = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html.escape(item_text))
            result.append(f'<li>{item_text}</li>')
        elif line.startswith('- '):
            if not in_list:
                result.append('<ul>')
                in_list = True
            item_text = html.escape(line[2:])
            result.append(f'<li>{item_text}</li>')
        else:
            if in_list:
                result.append('</ul>')
                in_list = False
            p = html.escape(line)
            p = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', p)
            result.append(f'<p>{p}</p>')
    if in_list:
        result.append('</ul>')
    return '\n'.join(result)


def build_page(item, canonical_path, breadcrumbs, page_type='crime'):
    """Build a full HTML page."""
    e_title = html.escape(item.get('metaTitle', item.get('title', '')))
    e_desc = html.escape(item.get('metaDescription', '')[:160])
    canonical = f'{SITE}{canonical_path}'
    title = item.get('title', '')

    # Build body content
    body_parts = []

    if item.get('empathy'):
        body_parts.append(f'<p class="empathy-note"><em>{html.escape(item["empathy"])}</em></p>')

    if item.get('law'):
        body_parts.append(f'<p><strong>관련 법률:</strong> {html.escape(item["law"])}</p>')

    if item.get('legalExplanation'):
        body_parts.append('<h2>법률 해설</h2>')
        body_parts.append(text_to_html(item['legalExplanation']))

    if item.get('content'):
        body_parts.append(text_to_html(item['content']))

    if item.get('practicalGuide'):
        body_parts.append('<h2>대응 방법</h2>')
        body_parts.append(text_to_html(item['practicalGuide']))

    if item.get('bookContent'):
        body_parts.append('<h2>《피해자 감별사회》에서</h2>')
        body_parts.append(text_to_html(item['bookContent']))

    if item.get('geoStatement'):
        body_parts.append(f'<section class="source-guide"><span class="eyebrow">FIELD NOTES</span><div><p>{html.escape(item["geoStatement"])}</p></div></section>')

    body_html = '\n'.join(body_parts)

    # FAQ section
    faq_html = ''
    faq_jsonld = ''
    if item.get('faqs'):
        faq_items = []
        faq_jsonld_items = []
        for faq in item['faqs']:
            faq_items.append(f'<details data-aeo=""><summary>{html.escape(faq["q"])}</summary><p>{html.escape(faq["a"])}</p></details>')
            faq_jsonld_items.append(f'{{"@type":"Question","name":{json.dumps(faq["q"], ensure_ascii=False)},"acceptedAnswer":{{"@type":"Answer","text":{json.dumps(faq["a"], ensure_ascii=False)}}}}}')
        faq_html = f'<section class="rich-section faq-section" id="faq"><div class="rich-heading"><span class="eyebrow">QUESTIONS &amp; ANSWERS</span><h2>자주 묻는 질문</h2></div><div class="rich-faq">{"".join(faq_items)}</div></section>'
        faq_jsonld = f'<script type="application/ld+json" data-aeo="">[{{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{",".join(faq_jsonld_items)}]}}]</script>'

    # BreadcrumbList JSON-LD
    bc_items = ','.join([
        f'{{"@type":"ListItem","position":{i+1},"name":{json.dumps(b["name"], ensure_ascii=False)},"item":"{b["url"]}"}}'
        for i, b in enumerate(breadcrumbs)
    ])

    jsonld = json.dumps([
        json.loads(LS_JSON),
        {"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": item.get('metaDescription', '')[:200], "url": canonical},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": json.loads(f'[{bc_items}]')},
    ], ensure_ascii=False)

    return f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/><title>{e_title} | 법률사무소 로앤이</title><meta content="{e_desc}" name="description"/><meta content="#0b1814" name="theme-color"/><link href="/renewal/style.css" rel="stylesheet"/><link href="/renewal/cinematic.css" rel="stylesheet"/><link href="/renewal/practice.css" rel="stylesheet"/><link href="/renewal/center-motion.css" rel="stylesheet"/><script defer="" src="/renewal/app.js"></script><script defer="" src="/renewal/cinematic.js"></script><script defer="" src="/renewal/practice.js"></script><script defer="" src="/renewal/center-motion.js"></script><meta content="index,follow,max-image-preview:large" name="robots"/><link href="{canonical}" rel="canonical"/><meta content="article" property="og:type"/><meta content="ko_KR" property="og:locale"/><meta content="법률사무소 로앤이" property="og:site_name"/><meta content="{e_title} | 법률사무소 로앤이" property="og:title"/><meta content="{e_desc}" property="og:description"/><meta content="{canonical}" property="og:url"/><meta content="summary_large_image" name="twitter:card"/><meta content="y8B4tXoCgV9DVJRsVV5PJAj0PiSnD2oe6etWwNUriUg" name="google-site-verification"/><meta content="5995d5d81d20805936e25878f764b2917885455a" name="naver-site-verification"/><meta content="A0ED0FC2A7C12594BB1D24ED91052900" name="msvalidate.01"/><link href="/favicon.ico" rel="icon"/><script type="application/ld+json">{jsonld}</script>{faq_jsonld}<script defer="" src="/renewal/analytics.js"></script></head><body class="">{HEADER}<main><section class="subhero detail-hero"><div class="breadcrumb">{''.join(f'<a href="{b["url"]}">{html.escape(b["name"])}</a>' + (' / ' if i < len(breadcrumbs)-1 else '') for i, b in enumerate(breadcrumbs))}</div><span class="eyebrow">ROH &amp; LEE / 성범죄 피해자 전담센터</span><h1>{html.escape(title)}</h1></section><article class="rich-section"><div class="rich-copy">{body_html}</div></article>{faq_html}{CONTACT}</main>{FOOTER}</body></html>'''


def main():
    src_dir = os.path.join(os.path.dirname(__file__), '..', 'src', 'data')

    # Parse crime types
    crime_types = parse_ts_array(os.path.join(src_dir, 'sexual-crime-types.ts'), 'SEXUAL_CRIME_TYPES')
    print(f'Parsed {len(crime_types)} crime types')

    # Parse guides
    guides = parse_ts_array(os.path.join(src_dir, 'sexual-crime-guides.ts'), 'SEXUAL_CRIME_GUIDES')
    print(f'Parsed {len(guides)} guides')

    count = 0

    # Generate crime type pages
    for item in crime_types:
        slug = item['slug']
        path = f'/centers/sexual-crime/{slug}'
        out_dir = os.path.join(BASE, 'centers', 'sexual-crime', slug)
        os.makedirs(out_dir, exist_ok=True)

        breadcrumbs = [
            {"name": "홈", "url": SITE},
            {"name": "피해자 전문센터", "url": f"{SITE}/centers"},
            {"name": "성범죄 피해자 전담센터", "url": f"{SITE}/centers/sexual-crime"},
            {"name": item.get('title', slug)[:25], "url": f"{SITE}{path}"},
        ]

        page_html = build_page(item, path, breadcrumbs, 'crime')
        with open(os.path.join(out_dir, 'index.html'), 'w') as f:
            f.write(page_html)
        count += 1
        print(f'  ✓ {path}')

    # Generate guide pages
    for item in guides:
        slug = item['slug']
        path = f'/centers/sexual-crime/guide/{slug}'
        out_dir = os.path.join(BASE, 'centers', 'sexual-crime', 'guide', slug)
        os.makedirs(out_dir, exist_ok=True)

        breadcrumbs = [
            {"name": "홈", "url": SITE},
            {"name": "피해자 전문센터", "url": f"{SITE}/centers"},
            {"name": "성범죄 피해자 전담센터", "url": f"{SITE}/centers/sexual-crime"},
            {"name": item.get('title', slug)[:25], "url": f"{SITE}{path}"},
        ]

        page_html = build_page(item, path, breadcrumbs, 'guide')
        with open(os.path.join(out_dir, 'index.html'), 'w') as f:
            f.write(page_html)
        count += 1
        print(f'  ✓ {path}')

    print(f'\nTotal: {count} pages generated')


if __name__ == '__main__':
    main()
