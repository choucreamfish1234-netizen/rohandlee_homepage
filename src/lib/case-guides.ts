import raw from '@/data/case-guides.json'
import linkData from '@/data/case-center-links.json'

export const CASE_GUIDE_DATE = '2026-12-20'
export const SITE = 'https://lawfirmrohandlee.com'
export interface CaseGuide {
  slug: string
  title: string
  summary: string
  centers: string[]
  kind: 'guide' | 'precedent'
  sources: { label: string; url: string }[]
  sections: { heading: string; text: string }[]
  faq: { q: string; a: string }[]
  related: string[][]
}

export const caseGuides = raw as CaseGuide[]
const centerLabels = linkData.centers as Record<string, string>
const caseCenters = linkData.cases as Record<string, string[]>
export const centerLabel = (href: string) => centerLabels[href] || href
export const guideLabel = (g: CaseGuide) => g.kind === 'precedent' ? '공개 판례 분석' : '사건 대응 가이드'
export const guideHref = (g: CaseGuide) => '/case-guides/' + g.slug
export const guideDisclosure = (g: CaseGuide) => g.kind === 'precedent'
  ? '법원이 공개한 사건에 대한 일반화된 분석입니다. 법률사무소 로앤이의 수임 사건이 아닙니다.'
  : '법령과 공식 자료를 바탕으로 정리한 일반 법률 안내입니다. 실제 수임 사례나 특정 결과를 보장하는 내용이 아닙니다.'
export function guidesForCenter(href: string) {
  return caseGuides.filter(g => g.centers.includes(href))
}
export function centersForCase(slug: string) {
  return (caseCenters[slug] || []).map(href => ({href, label: centerLabel(href)}))
}
export function guidesForCase(slug: string) {
  const relevant = new Set(caseCenters[slug] || [])
  return caseGuides.filter(g => g.centers.some(href => relevant.has(href))).slice(0, 3)
}
