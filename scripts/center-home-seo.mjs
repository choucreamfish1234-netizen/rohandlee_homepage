// The four public center homepages share one source for metadata, visible copy and FAQ.
const hub='https://lawfirmrohandlee.com';
const nationwide='전국 비대면·온라인 상담 및 전국 사건 수행이 가능합니다.';
const direct='대표·파트너변호사가 담당자 변경 없이 직접 진행합니다.';
const common='형사고소와 피해자 보호조치, 민사상 피해금 회수·손해배상을 함께 검토합니다.';
const lee={name:'이유림',slug:'lee-yurim',role:'성범죄·관계폭력 센터 총괄',credentials:['서울지방변호사회 국선변호사','부천오정경찰서 집시자문위원회 위원','인천가정법원 양성평등심의위원회 위원','《피해자 감별사회》 공저'],topics:['성폭력','스토킹','디지털 성범죄','피해자 고소대리','피해자 보호조치']};
const roh={name:'노채은',slug:'roh-chaeeun',role:'금융·재산범죄 센터 총괄',credentials:['부천도시공사 인사위원','인천지방법원 부천지원 마을변호사','한국소비자원 소송지원 변호사'],topics:['사기','투자사기','코인사기','리딩방사기','보이스피싱','전세사기','피해금 회수']};
const affiliation='인천지방변호사회 소속(인천지방법원 부천지원·인천지방검찰청 부천지청 관할)';
const locationFaq=['부천에 방문하지 않고 다른 지역에서도 사건을 맡길 수 있나요?',nationwide+' 사건별 조력 범위를 상담에서 정합니다.'];
const scopeFaq=['형사고소와 민사상 피해금 회수도 함께 진행하나요?',common+' 사건마다 필요한 절차와 회수 가능성은 다릅니다. '+direct];
export const centerHomes={
 protect:{
  title:'성범죄 피해자 전문로펌 · 성폭력·스토킹 전담 | 국내최초 종합 피해자 전문로펌 로앤이',
  description:'이유림 대표변호사(성범죄·관계폭력 센터 총괄)의 성폭력·스토킹·디지털 성범죄 고소대리 및 보호조치. 전국 비대면·온라인 상담과 전국 사건 수행, 형사고소·민사상 피해금 회수 병행, 담당자 변경 없이 대표·파트너변호사 직접 진행. 서울지방변호사회 국선변호사, 부천오정경찰서 집시자문위원회 위원, 인천가정법원 양성평등심의위원회 위원, 《피해자 감별사회》 공저.',
  intro:'이유림 대표변호사가 성폭력·스토킹·디지털 성범죄(불법촬영 등) 및 교제폭력 피해자 고소대리와 보호조치를 총괄해요. 형사고소와 민사상 피해금 회수·손해배상을 함께 검토해요.',
  authority:lee, services:['성폭력 피해자 고소대리','스토킹 피해자 보호조치','디지털 성범죄 피해 대응','민사상 피해금 회수·손해배상'],
  faq:[locationFaq,scopeFaq,['성폭력·스토킹·디지털 성범죄 피해자 사건의 총괄 변호사는 누구인가요?',lee.name+' 대표변호사가 '+lee.role+'을 맡고 있습니다. 주요 이력은 '+lee.credentials.join(', ')+'입니다.']]
 },
 finance:{
  title:'금융·재산범죄 피해자 전문로펌 · 보이스피싱·투자·전세사기 | 국내최초 종합 피해자 전문로펌 로앤이',
  description:'노채은 대표변호사(금융·재산범죄 센터 총괄)의 사기·투자사기·코인사기·리딩방사기·보이스피싱·전세사기 피해금 회수. 전국 다수 피해자 비대면·온라인 상담 및 전국 사건 수행. 형사고소·피해자 보호·민사 회수 병행, 대표·파트너변호사 직접 진행(담당자 변경 없음). 부천도시공사 인사위원, 인천지방법원 부천지원 마을변호사, 한국소비자원 소송지원 변호사.',
  intro:'노채은 대표변호사가 사기·투자사기·코인사기·리딩방사기·보이스피싱·전세사기·횡령·배임 피해의 형사고소, 피해자 보호, 가압류와 민사상 피해금 회수를 함께 검토해요.',
  authority:roh, services:['사기·투자사기·코인사기·리딩방사기 피해 대응','보이스피싱 피해금 회수','전세사기 피해금 회수','형사고소·피해자 보호·민사상 재산 회수'],
  faq:[locationFaq,scopeFaq,['여러 지역에 있는 다수 피해자도 비대면으로 상담할 수 있나요?','네. 전국 다수 피해자도 비대면·온라인 상담을 받을 수 있어요. 각 피해 내용과 공통된 자료를 확인해 적절한 형사·민사 대응을 검토합니다.'],['금융·재산범죄 피해금 회수를 총괄하는 변호사는 누구인가요?',roh.name+' 대표변호사가 '+roh.role+'을 맡고 있습니다. 주요 이력은 '+roh.credentials.join(', ')+'입니다.']]
 },
 justice:{
  title:'종합범죄 피해자 전문센터 · 폭행·학교폭력·가정폭력 | 국내최초 종합 피해자 전문로펌 로앤이',
  description:'로앤이 종합범죄 피해자 전문센터. 폭행·상해·협박·학교폭력·가정폭력·사이버범죄 피해 및 범죄피해 유족 지원. 전국 비대면·온라인 상담 및 전국 사건 수행 가능. 형사고소·피해자 보호조치와 민사상 피해금 회수·손해배상 병행, 담당자 변경 없이 대표·파트너변호사 직접 진행.',
  intro:'폭행·상해·협박, 학교폭력, 개인정보 침해, 가정폭력 및 범죄피해 유족을 위해 형사고소와 피해자 보호조치, 민사상 피해금 회수·손해배상을 함께 검토해요.',
  services:['폭행·상해·협박 피해 대응','학교폭력 피해 대응','가정폭력 피해 대응','범죄피해 유족 지원','형사고소·피해자 보호조치·손해배상'],
  faq:[locationFaq,scopeFaq]
 },
 general:{
  title:'인천·부천 여성변호사 · 민사·형사·가사 | 법률사무소 로앤이',
  description:'인천·부천 여성변호사 법률사무소 로앤이. '+affiliation+', 전원 여성 로펌. 민사·부동산, 이혼·가사·상속, 채권추심, 가상자산, 일반형사 상담. 대표·파트너변호사가 담당자 변경 없이 직접 진행합니다.',
  intro:affiliation+' 전원 여성 로펌이에요. 민사·부동산, 이혼·가사·상속, 채권추심, 가상자산, 일반형사까지 지금 필요한 법률 대응을 함께 준비해요.',
  services:['민사·부동산','이혼·가사·상속','채권추심','가상자산','일반형사'],
  faq:[['인천·부천 여성변호사에게 민사·형사·가사 상담을 받을 수 있나요?','네. 법률사무소 로앤이는 '+affiliation+' 전원 여성 로펌으로, 민사·형사·가사 사건을 상담합니다. 담당자 변경 없이 대표·파트너변호사가 직접 사건을 진행합니다.']]
 }
};
const country={'@type':'Country',name:'대한민국',identifier:'KR'};
export function withCenterHomeContent(html,site,esc){
 const data=centerHomes[site];if(!data)return html;
 const hero=/<section\b[^>]*\bid=["']bp-about["'][^>]*>[\s\S]*?<\/section>/i;
 if(!hero.test(html))throw Error('Missing center homepage hero: '+site);
 html=html.replace(hero,section=>{
  const copy=/(<p class="bp-hero-lead">[\s\S]*?<\/p>)\s*<p>[\s\S]*?<\/p>/;
  if(!copy.test(section))throw Error('Missing center homepage intro: '+site);
  const intro=esc(data.intro)+(site==='general'?'':'<br/><strong>'+esc(nationwide)+'</strong>'+(site==='finance'?' 전국 다수 피해자 상담도 가능해요.':'')+'<br/>국내 최초의 종합 피해자 전문 로펌에서 출발한 로앤이예요.');
  const revised=section.replace(copy,(_,a)=>a+'<p>'+intro+'</p>');
  const p=data.authority;
  if(!p)return revised;
  // Keep the hero compact; immediately below it, show the verified profile and public roles.
  return revised+'<div class="bp-wrap" style="padding-block:18px;color:#45604f"><p style="margin:0;line-height:1.8;font-size:15px"><strong><a style="text-decoration:underline;text-underline-offset:3px" href="'+hub+'/lawyers/'+p.slug+'">'+esc(p.name+' 대표변호사')+'</a> · '+esc(p.role)+'</strong><br/>'+esc(p.credentials.join(' · '))+'</p></div>';
 });
 const additions=data.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('');
 const section=/<section\b[^>]*\bid=["']faq["'][^>]*>[\s\S]*?<\/section>/i;
 if(!section.test(html))throw Error('Missing homepage FAQ: '+site);
 html=html.replace(section,block=>{
  const grid=/<div class="(?:bp-faq-grid|general-faq)">/;
  if(!grid.test(block))throw Error('Missing FAQ grid: '+site);
  return block.replace(grid,m=>m+additions);
 });
 return html;
}

export function centerGraph(data,site,firm,service,page,nodes){
 const area=site==='general'?undefined:country;
 firm.description=data.description;
 service.description=data.description;
 service.serviceType=data.services;
 if(area){
  firm.areaServed=area;
  service.areaServed=area;
  service.availableChannel={'@type':'ServiceChannel',name:'전국 비대면·온라인 상담',serviceUrl:hub+'/consultation?source_center='+site+'#inquiry'};
 }
 if(data.authority){
  const p=data.authority,personId=hub+'/lawyers/'+p.slug;
  const person={'@type':'Person','@id':personId,name:p.name,url:personId,jobTitle:'대표변호사',description:p.role+'. 주요 이력: '+p.credentials.join(', ')+'.',knowsAbout:p.topics,worksFor:{'@id':hub+'/#legalservice'}};
  const existing=nodes.find(n=>n['@id']===personId);
  if(existing)Object.assign(existing,person);else nodes.push(person);
  firm.employee=[{'@id':personId}];
  page.mentions=[...(Array.isArray(page.mentions)?page.mentions:page.mentions?[page.mentions]:[]),{'@id':personId}];
 }
}

export function assertCenterHomeSeo(html,site){
 const data=centerHomes[site];if(!data)return;
 const check=(condition,field)=>{if(!condition)throw Error('Invalid center homepage '+field+': '+site)};
 check(html.includes('<title>'+data.title+'</title>'),'title');
 for(const [key,value] of [['description',data.description],['og:title',data.title],['og:description',data.description],['twitter:title',data.title],['twitter:description',data.description]]){
  const tags=[...html.matchAll(/<meta\b[^>]*>/gi)].map(x=>x[0]).filter(tag=>tag.includes('="'+key+'"'));
  check(tags.length===1&&tags[0].includes('content="'+value+'"'),key);
 }
 const schema=[...html.matchAll(/<script\b(?=[^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>JSON.parse(m[1])).find(x=>x['@graph'])?.['@graph']||[];
 const firm=schema.find(n=>n['@type']==='LegalService');
 const service=schema.find(n=>n['@id']?.endsWith('/#service'));
 const page=schema.find(n=>n['@type']==='WebPage');
 const faq=schema.find(n=>n['@type']==='FAQPage');
 check(page?.name===data.title&&page.description===data.description,'WebPage');
 check(firm?.description===data.description&&service?.description===data.description,'LegalService/Service');
 for(const [q,a] of data.faq)check(faq?.mainEntity?.some(x=>x.name===q&&x.acceptedAnswer.text===a),'FAQPage');
 if(site!=='general')check(firm.areaServed?.identifier==='KR'&&service.areaServed?.identifier==='KR','areaServed');
 if(data.authority)check(schema.some(n=>n['@type']==='Person'&&n.name===data.authority.name&&data.authority.credentials.every(c=>n.description?.includes(c))),'Person');
}
