import {connectGraph} from './multisite-entities.mjs';
import {withCenterHomeContent} from './center-home-seo.mjs';
import {withNationwideMap,nationwideMapImageObject} from './nationwide-coverage.mjs';
const sites={
 hub:{host:'lawfirmrohandlee.com',label:'종합 피해자 전문로펌',image:'/og-image.png',description:'성범죄·관계폭력, 금융·재산범죄, 종합범죄 피해자 대리 및 피해자 절차 지원.'},
 protect:{host:'rohandlee-protect.com',label:'성범죄·관계폭력 피해자 전문센터',image:'/renewal/assets/center-cards/sexual-crime-center.jpg',description:'성폭력·불법촬영·스토킹·교제폭력 피해자 고소, 조사 동행 및 권리 회복.'},
 finance:{host:'rohandlee-finance.com',label:'금융·재산범죄 피해자 전문센터',image:'/renewal/assets/green-centers/fraud.webp',description:'투자사기·보이스피싱·전세사기·횡령·배임 피해 대응과 피해금 회복.'},
 justice:{host:'rohandlee-justice.com',label:'종합범죄 피해자 전문센터',image:'/renewal/assets/office/consultation.webp',description:'폭행·상해·협박·학교폭력·사이버범죄 및 가정폭력 피해 대응.'},
 general:{host:'rohandlee-defense.com',label:'민·형사 종합법률센터',image:'/renewal/assets/office/lounge.webp',description:'민사·부동산, 이혼·가사·상속, 채권추심, 가상자산, 일반형사(음주운전·마약·도박·관세·외국환범죄).'}
};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const clean=s=>String(s).replace(/<[^>]*>/g,' ').replace(/&(?:amp|lt|gt|quot|#39|nbsp|apos);/g,v=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'",'&apos;':"'",'&nbsp;':' '})[v]).replace(/\s+/g,' ').trim();
const script=x=>'<script type="application/ld+json">'+JSON.stringify(x).replaceAll('<','\\u003c')+'</script>';
const type=(x,t)=>[x?.['@type']].flat().includes(t);
const forbidden=new Set(['aggregateRating','review','reviews','reviewRating']);
function scrub(x){if(Array.isArray(x))return x.filter(y=>!type(y,'Review')&&!type(y,'AggregateRating')).map(scrub);if(x&&typeof x==='object'){return Object.fromEntries(Object.entries(x).filter(([k,v])=>!forbidden.has(k)&&!type(v,'Review')&&!type(v,'AggregateRating')).map(([k,v])=>[k,scrub(v)]))}return x;}
export function enhanceSeo(html,site,route,release){
 html=html.replace(/( \| 법률사무소 로앤이)\1(?=<\/title>|["'])/g,'$1');
 const s=sites[site],origin='https://'+s.host,hub='https://'+sites.hub.host,home=origin+'/',canon=html.match(/<link\b(?=[^>]*rel=["']canonical["'])[^>]*href=["']([^"']+)["']/i)?.[1]||origin+route;
 html=html.replace(/무료\s*비밀\s*상담\s*신청/g,'비밀 상담 신청').replace(/무료\s*상담\s*(신청|예약)/g,'상담 $1');
 if(site==='general'&&route==='/'&&!/<details[^>]*>\s*<summary[^>]*>[^<]+<\/summary>\s*<p/i.test(html)){
  const faq=[['어떤 법률 문제를 상담할 수 있나요?','민사·부동산, 이혼·가사·상속, 채권추심, 가상자산과 일반형사 사건을 상담해요. 일반형사센터에서는 음주운전, 마약, 도박, 관세·외국환범죄를 다뤄요.'],['대표변호사 상담 후 사건은 누가 맡나요?','로앤이의 대표변호사와 파트너변호사가 직접 사건을 진행해요.'],['상담을 어떻게 신청하나요?','비밀 상담 신청 또는 전화·방문 상담 예약을 이용해 주세요.']];
  html=html.replace('</main>','<section class="bp-section bp-faq" id="faq"><div class="bp-wrap"><h2>상담 전에 궁금한 이야기.</h2><div class="general-faq">'+faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</div></div></section></main>');
 }
 if(route==='/')html=withCenterHomeContent(html,site,esc);
 if(route==='/'&&site==='hub')html=withNationwideMap(html);
 const faq=[];
 html=html.replace(/<details\b([^>]*)>([\s\S]*?)<\/details>/gi,(all,attrs,inner)=>{
  const qa=inner.match(/^\s*<summary\b[^>]*>([\s\S]*?)<\/summary>\s*<p\b[^>]*>([\s\S]*?)<\/p>/i);
  if(!qa)return all;
  faq.push({'@type':'Question',name:clean(qa[1]),acceptedAnswer:{'@type':'Answer',text:clean(qa[2])}});
  return '<details'+attrs.replace(/\sdata-aeo(?:=["'][^"']*["'])?/g,'')+' data-aeo="">'+inner+'</details>';
 });
 // Preserve article, person, book and other existing data while replacing duplicate FAQ nodes.
 const found=[];let existingFirm={};const schemaPattern=/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi;
 html=html.replace(schemaPattern,(all,raw)=>{
  let value;try{value=JSON.parse(raw)}catch{return all}
  const nodes=Array.isArray(value)?value:value['@graph']||[value];
  for(const node of nodes){
   if(!node||typeof node!=='object'||type(node,'Review')||type(node,'AggregateRating'))continue;
   if(type(node,'FAQPage')){if(!faq.length)found.push(scrub(node));continue;}
   if(type(node,'LegalService')){existingFirm={...existingFirm,...scrub(node)};continue;}
   if(type(node,'Article') && !(site==='general' && node.author && (route.startsWith('/legal-information/d') || (route.startsWith('/defense/') && node.author['@type']==='Organization'))) && (site==='protect'||site==='finance'||site==='general') && (/^\/legal-information\//.test(route)||/^\/(?:civil|defense|crypto)\//.test(route))){
    const person=site==='protect'?['이유림','lee-yurim']:['노채은','roh-chaeeun'];
    node.author={'@type':'Person',name:person[0],jobTitle:'대표변호사',url:hub+'/lawyers/'+person[1]};
   }
   found.push(scrub(node));
  }
  return '';
 });
 const firm={...existingFirm,'@type':'LegalService','@id':origin+'/#legalservice',name:'법률사무소 로앤이',url:origin,description:s.description,telephone:'+82-32-207-8788',address:{'@type':'PostalAddress',streetAddress:'부일로205번길 54, 205호',addressLocality:'부천시',addressRegion:'경기도',postalCode:'14544',addressCountry:'KR'},founder:[['이유림','lee-yurim'],['노채은','roh-chaeeun']].map(([name,slug])=>({'@type':'Person','@id':hub+'/lawyers/'+slug,name,jobTitle:'대표변호사',url:hub+'/lawyers/'+slug})),...(site==='hub'?{}:{parentOrganization:{'@type':'LegalService','@id':hub+'/#legalservice',name:'법률사무소 로앤이',url:hub}})};
 found.unshift(firm);
 if(faq.length)found.push({'@type':'FAQPage','@id':canon+'#faq',mainEntity:faq});
 if(route!=='/'&&!found.some(x=>type(x,'BreadcrumbList'))){
  const parts=route.split('/').filter(Boolean),label=clean(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]||html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]||s.label);
  const crumbs=[['홈',home]];
  if(parts.length>1){const prefix=parts.slice(0,-1).join('/');const known={'legal-information':'법률정보','centers/cases':'실제 수행 사례','centers/news':'뉴스·칼럼','cases':'실제 수행 사례','lawyers':'변호사 소개','centers/sexual-crime':'성범죄·관계폭력 피해자 전문센터','centers/financial-fraud':'금융·재산범죄 피해자 전문센터','centers/general-crime':'종합범죄 피해자 전문센터',civil:'민사·부동산센터',family:'이혼·가사·상속센터',collection:'채권추심센터',crypto:'가상자산센터',defense:'일반형사센터'};
   if(known[prefix])crumbs.push([known[prefix],prefix==='lawyers'?hub+'/lawyers':origin+'/'+prefix]);
  }
  crumbs.push([label,canon]);found.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
 }
 html=connectGraph(html,found,sites,site,route,canon,clean,esc);
 if(site==='hub'&&route==='/'){
  const image=nationwideMapImageObject();
  const page=found.find(n=>type(n,'WebPage'));
  if(!page)throw Error('Missing hub WebPage for map image');
  page.image=[...(page.image?[page.image].flat():[]),{'@id':image['@id']}];
  found.push(image);
 }
 html=html.replace('</head>',script({'@context':'https://schema.org','@graph':found})+'</head>');
 if(route==='/'||!/<meta\b(?=[^>]*property=["']og:image["'])/i.test(html)){
  html=html.replace(/<meta\b(?=[^>]*(?:property=["']og:image(?::[^"']+)?["']|name=["']twitter:(?:image|card)["']))[^>]*>/gi,'');
  const image=origin+s.image;
  html=html.replace('</head>','<meta property="og:image" content="'+esc(image)+'"/><meta property="og:image:alt" content="'+esc('로앤이 '+s.label)+'"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:image" content="'+esc(image)+'"/></head>');
 }
 if(route==='/'){
  const links=Object.entries(sites).filter(([k])=>k!==site&&(!['protect','finance','justice'].includes(site)||k!=='general')).map(([k,v])=>'<li><a href="'+(release?'https://'+v.host+'/':'/?_review='+k)+'" style="text-decoration:underline;text-underline-offset:3px">'+esc('로앤이 '+v.label)+'</a></li>').join('');
  const block='<section class="bp-section" aria-labelledby="related-centers"><div class="bp-wrap"><h2 id="related-centers">다른 법률 도움이 필요하신가요?</h2><p>피해 유형과 법률 문제에 맞는 로앤이의 전문센터를 살펴보세요.</p><ul style="display:grid;gap:12px;padding-left:1.25em">'+links+'</ul></div></section>';
  const faqSection=/<section\b[^>]*\bid=["']faq["'][^>]*>/i;
  html=faqSection.test(html)?html.replace(faqSection,m=>block+m):html.replace('</main>',block+'</main>');
 }
 return html;
}

export {sites as siteDetails, clean as plainText};
