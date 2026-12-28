#!/usr/bin/env python3
"""Generate static HTML blog pages from JSON guide data for the renewal site."""
import json
import os
import re
import html

BASE_DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'renewal', 'pages')
DATA_DIR = os.path.join(os.path.dirname(__file__), '..', 'src', 'data')
SITE_URL = 'https://lawfirmrohandlee.com'

HEADER_NAV = '''<header><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><button aria-controls="navigation" aria-expanded="false" class="menu">메뉴 +</button><nav id="navigation"><a href="/defense">형사 사건 대응</a><details class="nav-mega"><summary>업무 분야 <span>+</span></summary><div class="mega-content"><div class="mega-column"><a class="mega-title" href="/defense">형사사건 ↗</a><a href="/defense/dui">음주운전</a><a href="/defense/drugs">마약</a><a href="/defense/sexual-offense">성범죄 혐의 대응</a><a href="/defense/traffic">교통사고·교통범죄</a><a href="/defense/assault">폭행·상해</a><a href="/defense/fraud">사기·횡령·배임</a><a href="/defense/defamation">명예훼손·모욕</a><a href="/defense/gambling">도박</a><a href="/defense/medical">의료사건</a><a href="/defense/corporate">기업 형사</a><a href="/defense/warrant">구속영장·긴급체포</a></div><div class="mega-column"><a class="mega-title" href="/civil">민사·가사 ↗</a><a href="/civil/damages">손해배상</a><a href="/civil/contract">계약·대금 반환</a><a href="/civil/loan-deposit">대여금·보증금 분쟁</a><a href="/civil/real-estate">부동산·임대차·명도</a><a href="/civil/construction">공사·하자 분쟁</a><a href="/civil/divorce">이혼·재산분할</a><a href="/civil/parenting">양육권·양육비·면접교섭</a><a href="/civil/inheritance">상속·유류분</a><a href="/civil/labor">노동·임금 분쟁</a><a href="/business">기업·계약 자문</a></div><div class="mega-column"><a class="mega-title" href="/collection">채권추심 ↗</a><a href="/collection/b2b">기업 미수금</a><a href="/collection/personal-loan">개인 대여금</a><a href="/collection/fraud-recovery">사기 피해금 환수</a><a href="/collection/crypto-recovery">가상자산 추심</a><a href="/collection/wage">임금·퇴직금</a><a href="/collection/alimony">미지급 양육비</a><a href="/collection/construction">공사대금</a><a href="/collection/process">가압류·강제집행·회수 절차</a></div><div class="mega-column"><a class="mega-title" href="/crypto">가상자산·코인 ↗</a><a href="/crypto/listing">코인 상장 자문</a><a href="/crypto/ico-compliance">ICO·토큰 발행 규제</a><a href="/crypto/exchange-dispute">거래소 분쟁</a><a href="/crypto/fraud-defense">코인 사기 혐의 대응</a><a href="/crypto/seizure">가상자산 압류·가압류</a><a href="/crypto/tax">가상자산 과세 쟁점</a><a href="/crypto/defi">DeFi·NFT·DAO</a></div><div class="mega-column"><a class="mega-title" href="/voice-phishing">보이스피싱 ↗</a><a href="/voice-phishing/cash-delivery">현금 수거·전달 연루</a><a href="/voice-phishing/account-access">계좌·체크카드 제공</a><a href="/voice-phishing/job-scam">구인광고·아르바이트 연루</a><a href="/voice-phishing/account-freeze">계좌 지급정지·명의인 대응</a><a href="/voice-phishing/investigation">수사·구속·재판 대응</a></div></div></details><a href="/#lawyers">변호사 소개</a><a href="/centers">피해자 전문센터 ↗</a><a href="/cases">성공사례</a><a class="nav-cta" href="#contact">상담 안내 ↗</a></nav></header>'''

CONTACT_SECTION = '''<section class="contact" id="contact"><span class="eyebrow">LET'S TALK ABOUT YOUR NEXT STEP</span><h2>다음 선택,<br/>함께 생각하겠습니다.</h2><p>사건의 경위와 현재 단계를 알려주세요.<br/>대표변호사와의 상담으로 대응 방향을 확인하세요.</p><div class="actions"><a class="pill" href="tel:0322078788">032-207-8788 <span>↗</span></a><a class="text-link" href="/consultation" rel="noopener">상담 신청 ↗</a></div></section>'''

FOOTER = '''<footer><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><p>대표변호사 이유림 · 노채은<br/>사업자등록번호 <span style="white-space:nowrap">164-53-00955</span><br/>경기도 부천시 부일로205번길 54, 205호<br/>032-207-8788 · © ROH &amp; LEE. All rights reserved.</p><p class="production-footer-links"><a href="/lawyers">변호사 소개</a> · <a href="/blog">법률 칼럼</a> · <a href="/directions">오시는 길</a> · <a href="/privacy">개인정보처리방침</a> · <a href="/terms">이용약관</a> · </p></footer>'''

LEGAL_SERVICE_JSON = '{"@context":"https://schema.org","@type":"LegalService","@id":"https://lawfirmrohandlee.com/#legalservice","name":"법률사무소 로앤이","url":"https://lawfirmrohandlee.com","telephone":"+82-32-207-8788","address":{"@type":"PostalAddress","streetAddress":"부일로205번길 54, 205호","addressLocality":"부천시","addressRegion":"경기도","postalCode":"14544","addressCountry":"KR"}}'


def md_to_html(md_text):
    """Convert markdown body to HTML paragraphs and headings."""
    lines = md_text.split('\n')
    result = []
    in_list = False
    for line in lines:
        line = line.strip()
        if not line:
            if in_list:
                result.append('</ul>')
                in_list = False
            continue
        # Headings
        if line.startswith('## '):
            if in_list:
                result.append('</ul>')
                in_list = False
            result.append(f'<h2>{html.escape(line[3:])}</h2>')
        elif line.startswith('### '):
            if in_list:
                result.append('</ul>')
                in_list = False
            result.append(f'<h3>{html.escape(line[4:])}</h3>')
        elif line.startswith('- '):
            if not in_list:
                result.append('<ul>')
                in_list = True
            # Handle markdown links in list items
            item = line[2:]
            item = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', item)
            item = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', item)
            result.append(f'<li>{item}</li>')
        elif re.match(r'^\d+\.\s', line):
            if not in_list:
                result.append('<ul>')
                in_list = True
            item = re.sub(r'^\d+\.\s', '', line)
            item = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', item)
            item = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', item)
            result.append(f'<li>{item}</li>')
        else:
            if in_list:
                result.append('</ul>')
                in_list = False
            # Handle inline formatting
            p = html.escape(line)
            p = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', p)
            p = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', html.unescape(p))
            result.append(f'<p>{p}</p>')
    if in_list:
        result.append('</ul>')
    return '\n'.join(result)


def generate_blog_page(slug, title, excerpt, body, canonical_path, breadcrumbs, category='법률상식'):
    """Generate a full static HTML page for a blog post."""
    e_title = html.escape(title)
    e_excerpt = html.escape(excerpt[:160]) if excerpt else e_title
    canonical = f'{SITE_URL}{canonical_path}'
    body_html = md_to_html(body)

    bc_items = ','.join([
        f'{{"@type":"ListItem","position":{i+1},"name":"{html.escape(b["name"])}","item":"{b["url"]}"}}'
        for i, b in enumerate(breadcrumbs)
    ])

    jsonld = json.dumps([
        json.loads(LEGAL_SERVICE_JSON),
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": title,
            "description": excerpt[:200] if excerpt else title,
            "url": canonical,
            "author": {"@type": "Organization", "name": "법률사무소 로앤이"},
            "publisher": {"@type": "Organization", "name": "법률사무소 로앤이"},
            "datePublished": "2026-12-28",
            "dateModified": "2026-12-28",
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": json.loads(f'[{bc_items}]'),
        }
    ], ensure_ascii=False)

    return f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/><title>{e_title} | 법률사무소 로앤이</title><meta content="{e_excerpt}" name="description"/><meta content="#0b1814" name="theme-color"/><link href="/renewal/style.css" rel="stylesheet"/><link href="/renewal/cinematic.css" rel="stylesheet"/><link href="/renewal/practice.css" rel="stylesheet"/><script defer="" src="/renewal/app.js"></script><script defer="" src="/renewal/cinematic.js"></script><script defer="" src="/renewal/practice.js"></script><meta content="index,follow,max-image-preview:large" name="robots"/><link href="{canonical}" rel="canonical"/><meta content="article" property="og:type"/><meta content="ko_KR" property="og:locale"/><meta content="법률사무소 로앤이" property="og:site_name"/><meta content="{e_title} | 법률사무소 로앤이" property="og:title"/><meta content="{e_excerpt}" property="og:description"/><meta content="{canonical}" property="og:url"/><meta content="summary_large_image" name="twitter:card"/><meta content="y8B4tXoCgV9DVJRsVV5PJAj0PiSnD2oe6etWwNUriUg" name="google-site-verification"/><meta content="5995d5d81d20805936e25878f764b2917885455a" name="naver-site-verification"/><meta content="A0ED0FC2A7C12594BB1D24ED91052900" name="msvalidate.01"/><link href="/favicon.ico" rel="icon"/><script type="application/ld+json">{jsonld}</script><script defer="" src="/renewal/analytics.js"></script></head><body class="">{HEADER_NAV}<main><section class="subhero detail-hero"><div class="breadcrumb">{''.join(f'<a href="{b["url"]}">{html.escape(b["name"])}</a>' + (' / ' if i < len(breadcrumbs)-1 else '') for i, b in enumerate(breadcrumbs))}</div><span class="eyebrow">ROH &amp; LEE / {html.escape(category)}</span><h1>{e_title}</h1><p>{e_excerpt}</p></section><article class="rich-section"><div class="rich-copy">{body_html}</div></article>{CONTACT_SECTION}</main>{FOOTER}</body></html>'''


def validate_perspective(data_file, slug, title, body):
    """Validate that defense guides are written from suspect/defendant perspective,
    not victim perspective. Returns list of warnings."""
    warnings = []
    if 'defense' not in data_file:
        return warnings  # Only check defense guides

    # Victim-action phrases that should NOT appear in defense guides
    # (피의자/피고인이 읽는 글에 "고소하세요" 같은 피해자 행동 안내가 있으면 안 됨)
    victim_instructions = [
        '고소하세요', '고소를 진행하', '고소장을 작성하', '고소장을 제출하',
        '신고하세요', '피해 신고를 하', '피해 접수를 하',
        '피해자가 직접 고소', '피해자분은 고소',
    ]
    for phrase in victim_instructions:
        if phrase in body:
            warnings.append(f'PERSPECTIVE: "{phrase}" found in defense guide {slug} — defense guides should be for suspects/defendants, not victims')

    return warnings


def assign_author(data_file, slug, title):
    """Auto-assign author based on content category.
    이유림: 성범죄, 스토킹, 디지털성범죄, 피해자 대리
    노채은: 구치소 접견, 재산범죄, 사기·횡령, 보이스피싱, 채권추심, 피의자·피고인 형사
    """
    # Detention guides → 노채은
    if 'detention' in data_file:
        return '노채은'

    # Collection guides → 노채은
    if 'collection' in data_file:
        return '노채은'

    # Defense guides — check by topic
    if 'defense' in data_file:
        # 성범죄 혐의 대응 (d03- prefix) → 이유림
        if slug.startswith('d03-'):
            return '이유림'
        # Everything else in defense → 노채은
        return '노채은'

    # Case guides — check by topic
    sex_keywords = ['성범죄', '성폭력', '강제추행', '스토킹', '촬영', '딥페이크', 'lgbtq', '성소수자']
    if any(kw in title for kw in sex_keywords):
        return '이유림'

    return '노채은'


def process_guides(data_file, url_prefix, bc_parent_name, bc_parent_url, category):
    """Process a JSON guide file and generate static pages."""
    with open(os.path.join(DATA_DIR, data_file)) as f:
        guides = json.load(f)

    count = 0
    perspective_warnings = []
    for g in guides:
        slug = g.get('slug', '')
        title = g.get('title', '')
        excerpt = g.get('excerpt', g.get('summary', ''))
        body = g.get('body', '')

        # For case-guides, body might be in sections
        if not body and 'sections' in g:
            parts = []
            for sec in g['sections']:
                if sec.get('heading'):
                    parts.append(f"## {sec['heading']}")
                if sec.get('body'):
                    parts.append(sec['body'])
            body = '\n\n'.join(parts)

        if not body or not title:
            continue

        # Validate perspective (defense guides must be suspect/defendant POV)
        warnings = validate_perspective(data_file, slug, title, body)
        perspective_warnings.extend(warnings)

        # Auto-assign author
        author = assign_author(data_file, slug, title)

        canonical_path = f'{url_prefix}/{slug}'
        out_dir = os.path.join(BASE_DIR, url_prefix.lstrip('/'), slug)
        os.makedirs(out_dir, exist_ok=True)

        breadcrumbs = [
            {"name": "홈", "url": SITE_URL},
            {"name": bc_parent_name, "url": f"{SITE_URL}{bc_parent_url}"},
            {"name": title[:30], "url": f"{SITE_URL}{canonical_path}"},
        ]

        page_html = generate_blog_page(slug, title, excerpt, body, canonical_path, breadcrumbs, category)

        out_file = os.path.join(out_dir, 'index.html')
        with open(out_file, 'w') as f:
            f.write(page_html)
        count += 1

    if perspective_warnings:
        print(f'\n⚠️  Perspective warnings ({len(perspective_warnings)}):')
        for w in perspective_warnings:
            print(f'  {w}')

    return count


if __name__ == '__main__':
    total = 0

    # Defense guides (120) → /blog/[slug]
    n = process_guides('defense/guides.json', '/blog', '법률 칼럼', '/blog', '형사 대응 가이드')
    print(f'Defense guides: {n} pages')
    total += n

    # Collection guides (30) → /blog/[slug]
    n = process_guides('collection/guides.json', '/blog', '법률 칼럼', '/blog', '채권추심 가이드')
    print(f'Collection guides: {n} pages')
    total += n

    # Detention guides (36) → /blog/[slug]
    n = process_guides('detention/guides.json', '/blog', '법률 칼럼', '/blog', '구치소 접견 가이드')
    print(f'Detention guides: {n} pages')
    total += n

    # Case guides (21) → /case-guides/[slug]
    n = process_guides('case-guides.json', '/case-guides', '사건 가이드', '/case-guides', '사건 대응 가이드')
    print(f'Case guides: {n} pages')
    total += n

    print(f'\nTotal: {total} static pages generated')
