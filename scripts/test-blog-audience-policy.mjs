import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'

const source = readFileSync(new URL('../src/lib/blog-audience-policy.ts', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
})
const { isDefenseCategory, isDefenseBlogTitle, blogAudiencePrompt, verifyDefenseAudience } =
  await import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'))

const cases = [
  ['폭행으로 고소당한 피의자의 경찰 조사 준비', true],
  ['사기 혐의로 입건됐을 때 거래자료 확인', true],
  ['강제추행 피고인의 재판 준비', true],
  ['인천구치소 구속영장 심사 전 피의자 가족이 확인할 자료', true],
  ['음주운전 적발 후 형사재판 준비', true],
  ['피의자가 피해자와 합의할 때 유의할 점', true],
  ['피해자가 진술을 번복하면 피고인의 재판 대응', true],
  ['성범죄 피해자의 고소장 작성 방법', false],
  ['사기 피해금 돌려받는 법', false],
  ['폭행 가해자 처벌을 위한 고소 방법', false],
  ['피의자 혐의와 피해자 보호 및 신고 절차', false],
  ['강제추행 신고 절차와 증거 수집', false],
  ['사기죄란 무엇인가', false],
  ['피의자 가족의 고소장 작성 방법', false],
  ['명예훼손 고소장을 받은 경우 대응', true],
]
for (const [title, expected] of cases) assert.equal(isDefenseBlogTitle(title), expected, title)
assert(isDefenseCategory('형사사건 · 음주운전'))
assert(!isDefenseCategory('피해자 전문센터 · 성범죄 피해자 전담센터'))
assert(blogAudiencePrompt('형사사건 · 명예훼손·모욕').includes('공연성'))
assert(blogAudiencePrompt('피해자 전문센터 · 성범죄 피해자 전담센터').includes('피해 당사자'))

const cat = '형사사건 · 폭행·상해'
const title = cases[0][0]
const originalFetch = globalThis.fetch
try {
  for (const [reply, expected] of [['PASS', 'pass'], ['MISMATCH', 'mismatch'], ['unexpected', 'unverified']]) {
    globalThis.fetch = async () => new Response(JSON.stringify({ content: [{ type: 'text', text: reply }] }))
    assert.equal(await verifyDefenseAudience('dummy', cat, title, 'mock'), expected)
  }
  globalThis.fetch = async () => { throw new Error('test') }
  assert.equal(await verifyDefenseAudience('dummy', cat, title, 'test'), 'unverified')
  assert.equal(await verifyDefenseAudience('dummy', '피해자 전문센터 · 신체범죄 피해 전담센터', '폭행 고소 방법', 'test'), 'pass')
} finally {
  globalThis.fetch = originalFetch
}
console.log('Audience policy regression checks passed.')
