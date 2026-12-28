# Ro&Lee multisite release candidate — 2026-12-29

## Release gates
- Representative attorney reported review of legal-information content completed.
- This branch is review-only. Do not set ROHANDLEE_MULTISITE_RELEASE=1, attach/move domains, promote or submit sitemaps before smoke tests.
- Existing Next.js application, API endpoints, database, admin routes, paid consultation webhooks and original blog URLs are retained. No database migration or writes are part of this candidate.
- Review host: /?_review=hub|protect|finance|justice|general (one-hour review cookie).
- Test each site independently: root, mobile menu, legal library, article, published case, booking, Kakao, images and accessibility.
- Verify central consultation in a sandbox or explicitly approved test record; verify payment webhook configuration (no real test payment); verify admin access and blog generation with a draft only.
- Keep original full case URLs and legacy unmatched paths; generated case summaries are noindex, not substitutes for full case records.
- Existing hub sitemap remains on /sitemap.xml; new center URLs on /sitemap-centers.xml. Satellite sitemap is /sitemap.xml.
- Production switch only after all checks. Domain routing assumes all five domains point to the same Next.js project; no domain transfer is made by this branch. Before moving satellite domains save their current Vercel project assignments and rollback deployments.
- Noindex on review responses; production eligibility limited to canonical unique routes. Do not reuse existing Naver verification tokens for other domains. Authenticate each domain separately in Search Advisor. Submit exact sitemap URLs, inspect actual crawl/index status; rankings are not guaranteed.

## Editorial plan
Maintain one canonical primary domain for each query intent. Avoid repeating the same article on five domains. Keep existing central published blog URLs until individual migration mapping is validated. Use original case links only where the facts and outcome match. Author approval before public indexing; do not represent an article as personally written unless confirmed. Verify current law and official sources.
- Hub: 범죄피해자 변호사, 피해자 고소 절차, 피해자 보호조치.
- Protect: 녹음 없는 성폭력 신고, 강간 피해 증거, 불송치 이의신청, 스토킹 접근금지.
- Finance: 투자사기 피해금 회수, 코인 리딩방 사기, 보이스피싱 지급정지, 횡령 배임 피해.
- Justice: 폭행 상해 피해, 협박 보호조치, 학교폭력, 가정폭력 이혼.
- General: 채권추심 비용, 통장압류, 지급명령, 구치소 접견, 이혼·재산분할, 민사소송, 가상자산 분쟁.
- Start with 2–4 reviewed articles per week per active center; expand based on query impressions and consultation relevance rather than volume alone.
- Naver Blog: unique summary and related exact canonical link; no bulk duplicate content.
- Week 1: DNS/TLS, canonical, redirects, sitemap, verification. Weeks 2–4: crawl/index diagnostics and query impressions. Months 2–3: enrich successful pages, monitor consultations, compare organic conversion and ads.
