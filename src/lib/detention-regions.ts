import regions from '@/data/detention/regions.json'
export const DETENTION_UPDATED = '2026-12-22'
export const DETENTION_ROOT = '/defense/warrant'
export const detentionRegions = regions
export const detentionRegionHref = (slug: string) => DETENTION_ROOT + '/' + slug
export const detentionRegionForCity = (city: string) => detentionRegions.find(region => region.name === city)
export const DETENTION_CATEGORY = '형사사건 · 구속영장·긴급체포'
export const detentionFocusTerms = detentionRegions.flatMap(r => [r.name, ...r.police, ...r.police.map(s=>s.replace(/^서울|^인천/, ''))]).concat(['동부구치소','성동구치소','수원중부경찰서','수원남부경찰서','수원서부경찰서'])
export const isDetentionTopic = (title: string) => detentionFocusTerms.some(term => title.includes(term))
export const detentionFocusPrompt = '구속영장·긴급체포 콘텐츠의 지역은 인천구치소, 서울구치소(의왕), 수원구치소, 서울동부구치소(송파) 및 주변 경찰관서 유치 상황으로만 한정한다. 제목에 해당 구치소 또는 다음 경찰서 명칭 중 하나를 명시한다: ' + detentionRegions.flatMap(r=>r.police).join(', ') + '. 경찰서에 유치장이 운영 중인지, 배정·이송 기관, 접견 시간, 즉시 접견 가능 여부는 확인되지 않았으면 단정하지 않으며 담당 수사기관 문의를 안내한다. 서울구치소와 서울동부구치소는 별개 기관이고 수원 경찰서는 현행 명칭을 사용한다. 공식 교정본부와 국가법령정보센터 안내 근거로 일반 법률정보만 작성하고 실제 사건이나 수임 결과는 창작하지 않는다.'
