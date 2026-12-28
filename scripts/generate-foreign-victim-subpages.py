#!/usr/bin/env python3
"""Generate static HTML sub-pages for foreign victim centers (all languages)."""
import re
import os
import html as html_mod
import json

BASE = os.path.join(os.path.dirname(__file__), '..', 'public', 'renewal', 'pages')
SRC = os.path.join(os.path.dirname(__file__), '..', 'src', 'lib', 'i18n', 'foreign-victim-content.ts')
SITE = 'https://lawfirmrohandlee.com'

# Language config
LANGS = {
    'ko': {'dir': 'centers/foreign-victim', 'lang_attr': 'ko', 'og_locale': 'ko_KR',
            'breadcrumb_home': '홈', 'breadcrumb_center': '외국인 범죄피해 지원센터',
            'contact_eyebrow': "LET'S TALK ABOUT YOUR NEXT STEP",
            'contact_h2': '다음 선택,<br/>함께 생각하겠습니다.',
            'contact_p': '사건의 경위와 현재 단계를 알려주세요.<br/>대표변호사와의 상담으로 대응 방향을 확인하세요.'},
    'en': {'dir': 'en/foreign-victim', 'lang_attr': 'en', 'og_locale': 'en_US',
            'breadcrumb_home': 'Home', 'breadcrumb_center': 'Foreign Victim Support',
            'contact_eyebrow': "LET'S TALK ABOUT YOUR NEXT STEP",
            'contact_h2': 'Your next step<br/>starts with a conversation.',
            'contact_p': 'Tell us what happened and where things stand.<br/>A lead attorney will review your options with you.'},
    'zh': {'dir': 'zh/foreign-victim', 'lang_attr': 'zh', 'og_locale': 'zh_CN',
            'breadcrumb_home': '首页', 'breadcrumb_center': '在韩外国人犯罪受害者支援',
            'contact_eyebrow': "LET'S TALK ABOUT YOUR NEXT STEP",
            'contact_h2': '下一步，<br/>我们一起商量。',
            'contact_p': '请告诉我们事件的经过和现状。<br/>代表律师将亲自为您确认应对方向。'},
    'vi': {'dir': 'vi/foreign-victim', 'lang_attr': 'vi', 'og_locale': 'vi_VN',
            'breadcrumb_home': 'Trang chủ', 'breadcrumb_center': 'Hỗ trợ nạn nhân nước ngoài',
            'contact_eyebrow': "LET'S TALK ABOUT YOUR NEXT STEP",
            'contact_h2': 'Bước tiếp theo,<br/>chúng tôi cùng bạn suy nghĩ.',
            'contact_p': 'Hãy cho chúng tôi biết sự việc đã xảy ra như thế nào.<br/>Luật sư đại diện sẽ trực tiếp tư vấn hướng xử lý cho bạn.'},
}

HEADER = '''<header><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><button aria-controls="navigation" aria-expanded="false" class="menu">메뉴 +</button><nav id="navigation"><a href="/defense">형사 사건 대응</a><details class="nav-mega"><summary>업무 분야 <span>+</span></summary><div class="mega-content"><div class="mega-column"><a class="mega-title" href="/defense">형사사건 ↗</a><a href="/defense/dui">음주운전</a><a href="/defense/drugs">마약</a><a href="/defense/sexual-offense">성범죄 혐의 대응</a><a href="/defense/traffic">교통사고·교통범죄</a><a href="/defense/assault">폭행·상해</a><a href="/defense/fraud">사기·횡령·배임</a><a href="/defense/defamation">명예훼손·모욕</a><a href="/defense/gambling">도박</a><a href="/defense/medical">의료사건</a><a href="/defense/corporate">기업 형사</a><a href="/defense/warrant">구속영장·긴급체포</a></div><div class="mega-column"><a class="mega-title" href="/civil">민사·가사 ↗</a><a href="/civil/damages">손해배상</a><a href="/civil/contract">계약·대금 반환</a><a href="/civil/loan-deposit">대여금·보증금 분쟁</a><a href="/civil/real-estate">부동산·임대차·명도</a><a href="/civil/construction">공사·하자 분쟁</a><a href="/civil/divorce">이혼·재산분할</a><a href="/civil/parenting">양육권·양육비·면접교섭</a><a href="/civil/inheritance">상속·유류분</a><a href="/civil/labor">노동·임금 분쟁</a><a href="/business">기업·계약 자문</a></div><div class="mega-column"><a class="mega-title" href="/collection">채권추심 ↗</a><a href="/collection/b2b">기업 미수금</a><a href="/collection/personal-loan">개인 대여금</a><a href="/collection/fraud-recovery">사기 피해금 환수</a><a href="/collection/crypto-recovery">가상자산 추심</a><a href="/collection/wage">임금·퇴직금</a><a href="/collection/alimony">미지급 양육비</a><a href="/collection/construction">공사대금</a><a href="/collection/process">가압류·강제집행·회수 절차</a></div><div class="mega-column"><a class="mega-title" href="/crypto">가상자산·코인 ↗</a><a href="/crypto/listing">코인 상장 자문</a><a href="/crypto/ico-compliance">ICO·토큰 발행 규제</a><a href="/crypto/exchange-dispute">거래소 분쟁</a><a href="/crypto/fraud-defense">코인 사기 혐의 대응</a><a href="/crypto/seizure">가상자산 압류·가압류</a><a href="/crypto/tax">가상자산 과세 쟁점</a><a href="/crypto/defi">DeFi·NFT·DAO</a></div><div class="mega-column"><a class="mega-title" href="/voice-phishing">보이스피싱 ↗</a><a href="/voice-phishing/cash-delivery">현금 수거·전달 연루</a><a href="/voice-phishing/account-access">계좌·체크카드 제공</a><a href="/voice-phishing/job-scam">구인광고·아르바이트 연루</a><a href="/voice-phishing/account-freeze">계좌 지급정지·명의인 대응</a><a href="/voice-phishing/investigation">수사·구속·재판 대응</a></div></div></details><a href="/#lawyers">변호사 소개</a><a href="/centers">피해자 전문센터 ↗</a><a href="/cases">성공사례</a><a class="nav-cta" href="#contact">상담 안내 ↗</a></nav></header>'''

FOOTER = '''<footer><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><p>대표변호사 이유림 · 노채은<br/>사업자등록번호 <span style="white-space:nowrap">164-53-00955</span><br/>경기도 부천시 부일로205번길 54, 205호<br/>032-207-8788 · © ROH &amp; LEE. All rights reserved.</p><p class="production-footer-links"><a href="/lawyers">변호사 소개</a> · <a href="/blog">법률 칼럼</a> · <a href="/directions">오시는 길</a> · <a href="/privacy">개인정보처리방침</a> · <a href="/terms">이용약관</a> · </p></footer>'''


def parse_ts_content(filepath):
    """Parse the TypeScript content file into Python dicts."""
    with open(filepath) as f:
        raw = f.read()

    # Extract crimeTypeContent and guideContent blocks
    crime_types = {}
    guide_types = {}

    # Parse using regex to extract slug -> locale -> content
    # We'll parse the TypeScript object literals

    # Find all slug blocks in crimeTypeContent
    crime_match = re.search(r'export const crimeTypeContent.*?=\s*\{', raw)
    guide_match = re.search(r'export const guideContent.*?=\s*\{', raw)

    if not crime_match or not guide_match:
        raise ValueError("Could not find content exports")

    crime_start = crime_match.end()
    guide_start = guide_match.end()

    # Parse the content between crime_start and guide_start for crime types
    crime_section = raw[crime_start:guide_start - len('export const guideContent')]
    guide_section = raw[guide_start:]

    def extract_entries(section, slug_list):
        """Extract content entries from a TS section."""
        result = {}
        for slug in slug_list:
            result[slug] = {}
            for lang_key in ['ko', 'en', 'zh', 'vi']:
                # Find the locale block
                pattern = rf"'{slug}':\s*\{{.*?{lang_key}:\s*\{{"
                match = re.search(pattern, section, re.DOTALL)
                if not match:
                    continue

                start = match.end()
                # Find balanced braces
                depth = 1
                pos = start
                while depth > 0 and pos < len(section):
                    if section[pos] == '{':
                        depth += 1
                    elif section[pos] == '}':
                        depth -= 1
                    pos += 1
                block = section[start:pos-1]

                # Extract fields
                entry = {}
                for field in ['title', 'subtitle', 'metaTitle', 'metaDescription', 'metaKeywords', 'geo']:
                    m = re.search(rf"{field}:\s*'((?:[^'\\]|\\.)*)'", block)
                    if not m:
                        m = re.search(rf'{field}:\s*"((?:[^"\\]|\\.)*)"', block)
                    if m:
                        entry[field] = m.group(1).replace("\\'", "'").replace('\\"', '"')

                # Extract sections array
                sections = []
                sec_pattern = r"\{\s*heading:\s*'((?:[^'\\]|\\.)*)',\s*body:\s*'((?:[^'\\]|\\.)*)'"
                for sm in re.finditer(sec_pattern, block):
                    sections.append({
                        'heading': sm.group(1).replace("\\'", "'"),
                        'body': sm.group(2).replace("\\'", "'"),
                    })
                if not sections:
                    sec_pattern = r'\{\s*heading:\s*"((?:[^"\\]|\\.)*)",\s*body:\s*"((?:[^"\\]|\\.)*)"'
                    for sm in re.finditer(sec_pattern, block):
                        sections.append({
                            'heading': sm.group(1).replace('\\"', '"'),
                            'body': sm.group(2).replace('\\"', '"'),
                        })
                entry['sections'] = sections

                # Extract FAQ
                faq = []
                faq_pattern = r"\{\s*q:\s*'((?:[^'\\]|\\.)*)',\s*a:\s*'((?:[^'\\]|\\.)*)'"
                for fm in re.finditer(faq_pattern, block):
                    faq.append({
                        'q': fm.group(1).replace("\\'", "'"),
                        'a': fm.group(2).replace("\\'", "'"),
                    })
                if not faq:
                    faq_pattern = r"\{\s*q:\s*'((?:[^'\\]|\\.)*)',\s*a:\s*\"((?:[^\"\\]|\\.)*)\""
                    for fm in re.finditer(faq_pattern, block):
                        faq.append({
                            'q': fm.group(1).replace("\\'", "'"),
                            'a': fm.group(2).replace('\\"', '"'),
                        })
                entry['faq'] = faq

                if entry.get('title'):
                    result[slug][lang_key] = entry

        return result

    crime_slugs = ['sexual-crime', 'stalking', 'fraud', 'violence', 'rental-fraud', 'wage-theft']
    guide_slugs = ['report', 'visa', 'process']

    crime_types = extract_entries(crime_section, crime_slugs)
    guide_types = extract_entries(guide_section, guide_slugs)

    return crime_types, guide_types


def build_hreflang_tags(subpath):
    """Build hreflang link tags."""
    alts = {
        'ko': f'{SITE}/centers/foreign-victim{subpath}',
        'en': f'{SITE}/en/foreign-victim{subpath}',
        'zh-CN': f'{SITE}/zh/foreign-victim{subpath}',
        'vi': f'{SITE}/vi/foreign-victim{subpath}',
    }
    tags = []
    for lang, url in alts.items():
        tags.append(f'<link rel="alternate" hreflang="{lang}" href="{url}"/>')
    tags.append(f'<link rel="alternate" hreflang="x-default" href="{alts["ko"]}"/>')
    return ''.join(tags)


def build_page(lang_key, slug, content, page_type, subpath):
    """Build a full HTML page."""
    cfg = LANGS[lang_key]
    e = html_mod.escape
    title = e(content.get('title', ''))
    subtitle = e(content.get('subtitle', ''))
    meta_title = e(content.get('metaTitle', title))
    meta_desc = e(content.get('metaDescription', subtitle)[:160])
    canonical = f'{SITE}/{cfg["dir"]}/{subpath}'
    hreflang = build_hreflang_tags(f'/{subpath}')

    # Build body HTML
    body_parts = []
    for sec in content.get('sections', []):
        body_parts.append(f'<h2>{e(sec["heading"])}</h2>')
        body_parts.append(f'<p>{e(sec["body"])}</p>')
    body_html = '\n'.join(body_parts)

    # FAQ HTML
    faq_html = ''
    faq_jsonld_entries = []
    for item in content.get('faq', []):
        faq_html += f'<details data-aeo=""><summary>{e(item["q"])}</summary><p>{e(item["a"])}</p></details>'
        faq_jsonld_entries.append({
            "@type": "Question",
            "name": item['q'],
            "acceptedAnswer": {"@type": "Answer", "text": item['a']}
        })

    # Geo section
    geo = content.get('geo', '')
    geo_html = f'<section class="source-guide"><div><p>{e(geo)}</p></div></section>' if geo else ''

    # Breadcrumbs
    bc_name = 'guide' if page_type == 'guide' else slug
    breadcrumbs = [
        {"name": cfg['breadcrumb_home'], "url": SITE},
        {"name": cfg['breadcrumb_center'], "url": f'{SITE}/{cfg["dir"]}'},
        {"name": title[:30], "url": canonical},
    ]

    # JSON-LD
    jsonld = json.dumps([
        {
            "@context": "https://schema.org",
            "@type": "LegalService",
            "@id": f"{SITE}/#legalservice",
            "name": "법률사무소 로앤이",
            "url": SITE,
            "telephone": "+82-32-207-8788",
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": i+1, "name": b["name"], "item": b["url"]}
                for i, b in enumerate(breadcrumbs)
            ]
        },
    ] + ([{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faq_jsonld_entries
    }] if faq_jsonld_entries else []), ensure_ascii=False)

    bc_html = ' / '.join(f'<a href="{b["url"]}">{e(b["name"])}</a>' for b in breadcrumbs)

    contact = f'''<section class="contact" id="contact"><span class="eyebrow">{cfg['contact_eyebrow']}</span><h2>{cfg['contact_h2']}</h2><p>{cfg['contact_p']}</p><div class="actions"><a class="pill" href="tel:0322078788">032-207-8788 <span>↗</span></a><a class="text-link" href="/consultation" rel="noopener">상담 신청 ↗</a></div></section>'''

    faq_section = ''
    if faq_html:
        faq_section = f'<section class="rich-section faq-section" id="faq"><div class="rich-faq">{faq_html}</div></section>'

    return f'''<!DOCTYPE html>
<html lang="{cfg['lang_attr']}"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/><title>{meta_title}</title><meta content="{meta_desc}" name="description"/><meta content="#0b1814" name="theme-color"/><link href="/renewal/style.css" rel="stylesheet"/><link href="/renewal/cinematic.css" rel="stylesheet"/><link href="/renewal/practice.css" rel="stylesheet"/><script defer="" src="/renewal/app.js"></script><script defer="" src="/renewal/cinematic.js"></script><script defer="" src="/renewal/practice.js"></script><meta content="index,follow,max-image-preview:large" name="robots"/><link href="{canonical}" rel="canonical"/>{hreflang}<meta content="website" property="og:type"/><meta content="{cfg['og_locale']}" property="og:locale"/><meta content="법률사무소 로앤이" property="og:site_name"/><meta content="{meta_title}" property="og:title"/><meta content="{meta_desc}" property="og:description"/><meta content="{canonical}" property="og:url"/><meta content="summary_large_image" name="twitter:card"/><meta content="y8B4tXoCgV9DVJRsVV5PJAj0PiSnD2oe6etWwNUriUg" name="google-site-verification"/><meta content="5995d5d81d20805936e25878f764b2917885455a" name="naver-site-verification"/><meta content="A0ED0FC2A7C12594BB1D24ED91052900" name="msvalidate.01"/><link href="/favicon.ico" rel="icon"/><script type="application/ld+json">{jsonld}</script><script defer="" src="/renewal/analytics.js"></script></head><body class="">{HEADER}<main><section class="subhero detail-hero"><div class="breadcrumb">{bc_html}</div><span class="eyebrow">ROH &amp; LEE / FOREIGN VICTIM SUPPORT</span><h1>{title}</h1><p>{subtitle}</p></section><article class="rich-section"><div class="rich-copy">{body_html}</div></article>{geo_html}{faq_section}{contact}</main>{FOOTER}</body></html>'''


def main():
    crime_types, guide_types = parse_ts_content(SRC)
    count = 0

    for slug, locales in crime_types.items():
        for lang_key, content in locales.items():
            if lang_key not in LANGS:
                continue
            cfg = LANGS[lang_key]
            out_dir = os.path.join(BASE, cfg['dir'], slug)
            os.makedirs(out_dir, exist_ok=True)
            page = build_page(lang_key, slug, content, 'crime', slug)
            with open(os.path.join(out_dir, 'index.html'), 'w') as f:
                f.write(page)
            count += 1

    for slug, locales in guide_types.items():
        for lang_key, content in locales.items():
            if lang_key not in LANGS:
                continue
            cfg = LANGS[lang_key]
            out_dir = os.path.join(BASE, cfg['dir'], 'guide', slug)
            os.makedirs(out_dir, exist_ok=True)
            page = build_page(lang_key, slug, content, 'guide', f'guide/{slug}')
            with open(os.path.join(out_dir, 'index.html'), 'w') as f:
                f.write(page)
            count += 1

    print(f'Generated {count} foreign victim sub-pages')


if __name__ == '__main__':
    main()
