#!/usr/bin/env node
/**
 * Generate static HTML pages for sexual crime center sub-pages from TypeScript data.
 */
const fs = require('fs');
const path = require('path');

const { SEXUAL_CRIME_TYPES } = require('../src/data/sexual-crime-types.ts');
const { SEXUAL_CRIME_GUIDES } = require('../src/data/sexual-crime-guides.ts');

const BASE = path.join(__dirname, '..', 'public', 'renewal', 'pages');
const SITE = 'https://lawfirmrohandlee.com';

const HEADER = '<header><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><button aria-controls="navigation" aria-expanded="false" class="menu">메뉴 +</button><nav id="navigation"><a href="/defense">형사 사건 대응</a><details class="nav-mega"><summary>업무 분야 <span>+</span></summary><div class="mega-content"><div class="mega-column"><a class="mega-title" href="/defense">형사사건 ↗</a><a href="/defense/dui">음주운전</a><a href="/defense/drugs">마약</a><a href="/defense/sexual-offense">성범죄 혐의 대응</a><a href="/defense/traffic">교통사고·교통범죄</a><a href="/defense/assault">폭행·상해</a><a href="/defense/fraud">사기·횡령·배임</a><a href="/defense/defamation">명예훼손·모욕</a><a href="/defense/gambling">도박</a><a href="/defense/medical">의료사건</a><a href="/defense/corporate">기업 형사</a><a href="/defense/warrant">구속영장·긴급체포</a></div><div class="mega-column"><a class="mega-title" href="/civil">민사·가사 ↗</a><a href="/civil/damages">손해배상</a><a href="/civil/contract">계약·대금 반환</a><a href="/civil/loan-deposit">대여금·보증금 분쟁</a><a href="/civil/real-estate">부동산·임대차·명도</a><a href="/civil/construction">공사·하자 분쟁</a><a href="/civil/divorce">이혼·재산분할</a><a href="/civil/parenting">양육권·양육비·면접교섭</a><a href="/civil/inheritance">상속·유류분</a><a href="/civil/labor">노동·임금 분쟁</a><a href="/business">기업·계약 자문</a></div><div class="mega-column"><a class="mega-title" href="/collection">채권추심 ↗</a><a href="/collection/b2b">기업 미수금</a><a href="/collection/personal-loan">개인 대여금</a><a href="/collection/fraud-recovery">사기 피해금 환수</a><a href="/collection/crypto-recovery">가상자산 추심</a><a href="/collection/wage">임금·퇴직금</a><a href="/collection/alimony">미지급 양육비</a><a href="/collection/construction">공사대금</a><a href="/collection/process">가압류·강제집행·회수 절차</a></div><div class="mega-column"><a class="mega-title" href="/crypto">가상자산·코인 ↗</a><a href="/crypto/listing">코인 상장 자문</a><a href="/crypto/ico-compliance">ICO·토큰 발행 규제</a><a href="/crypto/exchange-dispute">거래소 분쟁</a><a href="/crypto/fraud-defense">코인 사기 혐의 대응</a><a href="/crypto/seizure">가상자산 압류·가압류</a><a href="/crypto/tax">가상자산 과세 쟁점</a><a href="/crypto/defi">DeFi·NFT·DAO</a></div><div class="mega-column"><a class="mega-title" href="/voice-phishing">보이스피싱 ↗</a><a href="/voice-phishing/cash-delivery">현금 수거·전달 연루</a><a href="/voice-phishing/account-access">계좌·체크카드 제공</a><a href="/voice-phishing/job-scam">구인광고·아르바이트 연루</a><a href="/voice-phishing/account-freeze">계좌 지급정지·명의인 대응</a><a href="/voice-phishing/investigation">수사·구속·재판 대응</a></div></div></details><a href="/#lawyers">변호사 소개</a><a href="/centers">피해자 전문센터 ↗</a><a href="/cases">성공사례</a><a class="nav-cta" href="#contact">상담 안내 ↗</a></nav></header>';

const CONTACT = '<section class="contact" id="contact"><span class="eyebrow">LET\'S TALK ABOUT YOUR NEXT STEP</span><h2>다음 선택,<br/>함께 생각하겠습니다.</h2><p>사건의 경위와 현재 단계를 알려주세요.<br/>대표변호사와의 상담으로 대응 방향을 확인하세요.</p><div class="actions"><a class="pill" href="tel:0322078788">032-207-8788 <span>↗</span></a><a class="text-link" href="/consultation" rel="noopener">상담 신청 ↗</a></div></section>';

const FOOTER = '<footer><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" src="/renewal/assets/logo.svg" width="453"/></a><p>대표변호사 이유림 · 노채은<br/>사업자등록번호 <span style="white-space:nowrap">164-53-00955</span><br/>경기도 부천시 부일로205번길 54, 205호<br/>032-207-8788 · © ROH &amp; LEE. All rights reserved.</p><p class="production-footer-links"><a href="/lawyers">변호사 소개</a> · <a href="/blog">법률 칼럼</a> · <a href="/directions">오시는 길</a> · <a href="/privacy">개인정보처리방침</a> · <a href="/terms">이용약관</a> · </p></footer>';

const LS_JSON = '{"@context":"https://schema.org","@type":"LegalService","@id":"https://lawfirmrohandlee.com/#legalservice","name":"법률사무소 로앤이","url":"https://lawfirmrohandlee.com","telephone":"+82-32-207-8788","address":{"@type":"PostalAddress","streetAddress":"부일로205번길 54, 205호","addressLocality":"부천시","addressRegion":"경기도","postalCode":"14544","addressCountry":"KR"}}';

function esc(s) { return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function textToHtml(text) {
  if (!text) return '';
  return text.split('\n').filter(l => l.trim()).map(line => {
    line = line.trim();
    if (line.startsWith('■ ')) return `<h3>${esc(line.slice(2))}</h3>`;
    if (line.startsWith('[') && line.endsWith(']')) return `<h3>${esc(line.slice(1,-1))}</h3>`;
    if (/^\(\d+\)\s/.test(line)) return `<p>• ${esc(line.replace(/^\(\d+\)\s*/, ''))}</p>`;
    if (/^\d+[\.)]\s/.test(line)) return `<p>• ${esc(line.replace(/^\d+[\.)]\s*/, ''))}</p>`;
    if (line.startsWith('- ')) return `<p>• ${esc(line.slice(2))}</p>`;
    return `<p>${esc(line)}</p>`;
  }).join('\n');
}

function buildPage(item, canonicalPath, breadcrumbs) {
  const eTitle = esc(item.metaTitle || item.title);
  const eDesc = esc((item.metaDescription || '').slice(0, 160));
  const canonical = `${SITE}${canonicalPath}`;
  const title = item.title;

  let bodyParts = [];
  if (item.empathy) bodyParts.push(`<p><em>${esc(item.empathy)}</em></p>`);
  if (item.law) bodyParts.push(`<p><strong>관련 법률:</strong> ${esc(item.law)}</p>`);
  if (item.legalExplanation) { bodyParts.push('<h2>법률 해설</h2>'); bodyParts.push(textToHtml(item.legalExplanation)); }
  if (item.content) bodyParts.push(textToHtml(item.content));
  if (item.practicalGuide) { bodyParts.push('<h2>대응 방법</h2>'); bodyParts.push(textToHtml(item.practicalGuide)); }
  if (item.bookReference?.content) { bodyParts.push(`<h2>《피해자 감별사회》에서</h2>`); bodyParts.push(textToHtml(item.bookReference.content)); }
  if (item.comprehensiveBlock?.description) {
    bodyParts.push(`<p>${esc(item.comprehensiveBlock.description)}</p>`);
    if (item.comprehensiveBlock.linkedCenters?.length) {
      bodyParts.push('<p>관련 센터: ' + item.comprehensiveBlock.linkedCenters.map(c => `<a href="${c.path}">${esc(c.name)}</a>`).join(', ') + '</p>');
    }
  }
  if (item.geoStatement) bodyParts.push(`<section class="source-guide"><span class="eyebrow">FIELD NOTES</span><div><p>${esc(item.geoStatement)}</p></div></section>`);

  let faqHtml = '';
  let faqJsonLd = '';
  if (item.faqs?.length) {
    const faqItems = item.faqs.map(f => `<details data-aeo=""><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
    faqHtml = `<section class="rich-section faq-section" id="faq"><div class="rich-heading"><span class="eyebrow">QUESTIONS &amp; ANSWERS</span><h2>자주 묻는 질문</h2></div><div class="rich-faq">${faqItems}</div></section>`;
    const faqEntries = item.faqs.map(f => `{"@type":"Question","name":${JSON.stringify(f.q)},"acceptedAnswer":{"@type":"Answer","text":${JSON.stringify(f.a)}}}`).join(',');
    faqJsonLd = `<script type="application/ld+json" data-aeo="">[{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[${faqEntries}]}]</script>`;
  }

  const bcItems = breadcrumbs.map((b,i) => `{"@type":"ListItem","position":${i+1},"name":${JSON.stringify(b.name)},"item":"${b.url}"}`).join(',');
  const jsonld = JSON.stringify([
    JSON.parse(LS_JSON),
    {"@context":"https://schema.org","@type":"WebPage","name":title,"description":(item.metaDescription||'').slice(0,200),"url":canonical},
    {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":JSON.parse(`[${bcItems}]`)}
  ]);

  const bcHtml = breadcrumbs.map((b,i) => `<a href="${b.url}">${esc(b.name)}</a>${i < breadcrumbs.length-1 ? ' / ' : ''}`).join('');

  return `<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/><title>${eTitle} | 법률사무소 로앤이</title><meta content="${eDesc}" name="description"/><meta content="#0b1814" name="theme-color"/><link href="/renewal/style.css" rel="stylesheet"/><link href="/renewal/cinematic.css" rel="stylesheet"/><link href="/renewal/practice.css" rel="stylesheet"/><link href="/renewal/center-motion.css" rel="stylesheet"/><script defer="" src="/renewal/app.js"></script><script defer="" src="/renewal/cinematic.js"></script><script defer="" src="/renewal/practice.js"></script><script defer="" src="/renewal/center-motion.js"></script><meta content="index,follow,max-image-preview:large" name="robots"/><link href="${canonical}" rel="canonical"/><meta content="article" property="og:type"/><meta content="ko_KR" property="og:locale"/><meta content="법률사무소 로앤이" property="og:site_name"/><meta content="${eTitle} | 법률사무소 로앤이" property="og:title"/><meta content="${eDesc}" property="og:description"/><meta content="${canonical}" property="og:url"/><meta content="summary_large_image" name="twitter:card"/><meta content="y8B4tXoCgV9DVJRsVV5PJAj0PiSnD2oe6etWwNUriUg" name="google-site-verification"/><meta content="5995d5d81d20805936e25878f764b2917885455a" name="naver-site-verification"/><meta content="A0ED0FC2A7C12594BB1D24ED91052900" name="msvalidate.01"/><link href="/favicon.ico" rel="icon"/><script type="application/ld+json">${jsonld}</script>${faqJsonLd}<script defer="" src="/renewal/analytics.js"></script></head><body class="">${HEADER}<main><section class="subhero detail-hero"><div class="breadcrumb">${bcHtml}</div><span class="eyebrow">ROH &amp; LEE / 성범죄 피해자 전담센터</span><h1>${esc(title)}</h1></section><article class="rich-section"><div class="rich-copy">${bodyParts.join('\n')}</div></article>${faqHtml}${CONTACT}</main>${FOOTER}</body></html>`;
}

let count = 0;

// Crime types
for (const item of SEXUAL_CRIME_TYPES) {
  const urlPath = `/centers/sexual-crime/${item.slug}`;
  const outDir = path.join(BASE, 'centers', 'sexual-crime', item.slug);
  fs.mkdirSync(outDir, { recursive: true });
  const bc = [
    { name: '홈', url: SITE },
    { name: '피해자 전문센터', url: `${SITE}/centers` },
    { name: '성범죄 피해자 전담센터', url: `${SITE}/centers/sexual-crime` },
    { name: item.title.slice(0, 25), url: `${SITE}${urlPath}` },
  ];
  fs.writeFileSync(path.join(outDir, 'index.html'), buildPage(item, urlPath, bc));
  console.log(`  ✓ ${urlPath}`);
  count++;
}

// Guides
for (const item of SEXUAL_CRIME_GUIDES) {
  const urlPath = `/centers/sexual-crime/guide/${item.slug}`;
  const outDir = path.join(BASE, 'centers', 'sexual-crime', 'guide', item.slug);
  fs.mkdirSync(outDir, { recursive: true });
  const bc = [
    { name: '홈', url: SITE },
    { name: '피해자 전문센터', url: `${SITE}/centers` },
    { name: '성범죄 피해자 전담센터', url: `${SITE}/centers/sexual-crime` },
    { name: item.title.slice(0, 25), url: `${SITE}${urlPath}` },
  ];
  fs.writeFileSync(path.join(outDir, 'index.html'), buildPage(item, urlPath, bc));
  console.log(`  ✓ ${urlPath}`);
  count++;
}

console.log(`\nTotal: ${count} pages generated`);
