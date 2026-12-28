import assert from 'node:assert/strict'
import { buildSync } from 'esbuild'
const js = buildSync({ stdin: { contents: "export * from './src/lib/blog-intent-policy'; export * from './src/data/blog-center-categories'; export * from './src/lib/blog-audience-policy'", resolveDir: process.cwd(), loader:'ts' }, bundle:true, platform:'node', format:'esm', write:false, tsconfig:'tsconfig.json' }).outputFiles[0].text
const { allocateIntentCategories, isConsultationIntentTitle, intentKeywordHint, BLOG_TOPIC_CATEGORY_KEYS, isDefenseBlogTitle } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
const warrant = '형사사건 · 구속영장·긴급체포'
const victim = '피해자 전문센터 · 성범죄 피해자 전담센터'
const other = '기업법무 · 계약서 검토·작성'
const selected = [warrant, victim, other]
const slots = allocateIntentCategories(selected, 30)
assert.equal(slots.length, 30)
assert.ok(slots.every(k=>selected.includes(k)))
assert.ok(selected.every(k=>slots.includes(k)))
assert.ok(slots.filter(k=>k===warrant).length > slots.filter(k=>k===other).length)
assert.deepEqual(allocateIntentCategories([other],30), Array(30).fill(other))
const all = allocateIntentCategories(BLOG_TOPIC_CATEGORY_KEYS,30)
assert.equal(all.length,30)
assert.ok(all.filter(k=>k===warrant).length>=2)
assert.ok(all.filter(k=>k===victim).length>=2)
assert.ok(all.every(k=>BLOG_TOPIC_CATEGORY_KEYS.includes(k)))
assert.notEqual(intentKeywordHint(warrant,0,0),intentKeywordHint(warrant,1,1))
for (const title of ['소보원 신고 절차 및 변호사 상담','한국소비자원 무료 상담','법률구조공단 이용 방법','법률 용어 뜻 정리','형법이란 무엇인가']) assert.equal(isConsultationIntentTitle(title),false,title)
for (const title of ['인천구치소 구속적부심 변호사 상담 준비','부천 음주운전 재범 피의자 경찰조사 대응','성범죄피해자변호사 상담 전 준비할 자료','스토킹 피해자 접근금지 신청 상담','코인 사기 혐의 변호사 선임']) assert.equal(isConsultationIntentTitle(title),true,title)
assert.equal(isDefenseBlogTitle('폭행 피해자 고소대리 변호사 상담'),false)
assert.equal(isDefenseBlogTitle('폭행 혐의 피의자 경찰조사 대응'),true)
console.log('Blog intent: weighted allocation, selected categories, consultation title gate and defense audience verified')
