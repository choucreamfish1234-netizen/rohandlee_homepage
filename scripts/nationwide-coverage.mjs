// The static SVG preserves the approved map and includes Dublin Core image metadata.
// Actual case regions have been confirmed by the representative attorney.
export const nationwideMapPath='/renewal/assets/seo/rohandlee-nationwide-victim-case-map.svg';
export const nationwideMapUrl='https://lawfirmrohandlee.com'+nationwideMapPath;
export const nationwideMapName='법률사무소 로앤이 전국 피해사건 실제 수임 지역 지도';
export const nationwideMapDescription='법률사무소 로앤이는 서울·수도권, 강원권, 충청권, 호남권, 대구·경북, 부산·울산·경남, 제주권에서 실제 사건을 수임했습니다. 붉은 화살표는 각 권역에서 부천 사무소로 향하는 사건 의뢰를 표현하며 지역별 수임 건수나 분사무소를 나타내지 않습니다.';
const alt='전국 피해자 전문로펌 로앤이의 실제 수임 지역 지도. 서울·수도권, 강원·충청·호남·영남·제주에서 부천 사무소로 향하는 붉은 화살표.';
export function nationwideMapImageObject(){
 return {'@type':'ImageObject','@id':nationwideMapUrl+'#image',url:nationwideMapUrl,contentUrl:nationwideMapUrl,name:nationwideMapName,description:nationwideMapDescription,caption:'전국의 피해사건, 로앤이가 다수 수행 중입니다.',encodingFormat:'image/svg+xml',width:560,height:510,inLanguage:'ko-KR',creator:{'@id':'https://lawfirmrohandlee.com/#legalservice'},creditText:'법률사무소 로앤이',about:{'@id':'https://lawfirmrohandlee.com/#legalservice'}};
}
export function withNationwideMap(html){
 const section=/<section\b[^>]*\bid=["']subcenters["'][^>]*>[\s\S]*?<\/section>/i;
 if(!section.test(html))throw Error('Missing hub center cards for nationwide section');
 const block='<section class="bp-nationwide-section" id="bp-nationwide" aria-labelledby="bp-nationwide-heading"><div class="bp-wrap bp-nationwide-layout"><div class="bp-nationwide-copy"><h2 id="bp-nationwide-heading">전국의 피해사건,<br/>로앤이가 다수 수행 중입니다.</h2></div><figure class="bp-nationwide-figure"><img class="bp-nationwide-map" src="'+nationwideMapPath+'" alt="'+alt+'" width="560" height="510" loading="lazy" decoding="async"/></figure></div></section>';
 return html.replace(section,existing=>existing+block).replace('</head>','<link rel="stylesheet" href="/renewal/nationwide-coverage.css"/></head>');
}
