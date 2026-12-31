// Public homepages share one source for metadata, visible copy and FAQ.
const hub='https://lawfirmrohandlee.com';
const nationwide='서울·수도권을 비롯해 전국 비대면·온라인 상담 및 전국 사건 수행이 가능합니다.';
const direct='대표·파트너변호사가 담당자 변경 없이 직접 진행합니다.';
const common='형사고소와 피해자 보호조치, 민사상 피해금 회수·손해배상을 함께 검토합니다.';
const lee={name:'이유림',slug:'lee-yurim',role:'성범죄·관계폭력 센터 총괄',credentials:['서울지방변호사회 국선변호사','부천오정경찰서 집시자문위원회 위원','인천가정법원 양성평등심의위원회 위원','《피해자 감별사회》 공저'],topics:['성폭력','스토킹','디지털 성범죄','피해자 고소대리','피해자 보호조치']};
const roh={name:'노채은',slug:'roh-chaeeun',role:'금융·재산범죄 센터 총괄',credentials:['부천도시공사 인사위원','인천지방법원 부천지원 마을변호사','한국소비자원 소송지원 변호사'],topics:['사기','투자사기','코인사기','리딩방사기','보이스피싱','전세사기','피해금 회수']};
const affiliation='인천지방변호사회 소속(인천지방법원 부천지원·인천지방검찰청 부천지청 관할)';
const locationFaq=['부천에 방문하지 않고 다른 지역에서도 사건을 맡길 수 있나요?',nationwide+' 사건별 조력 범위를 상담에서 정합니다.'];
const seoulFaq=['서울에 거주하는 범죄피해자도 로앤이에 사건을 맡길 수 있나요?','네. 실제 사무소는 경기도 부천에 있으며, 서울·수도권을 비롯한 전국에서 전화·온라인으로 상담을 받고 사건을 맡길 수 있습니다. 필요한 현장 대응은 사건별로 함께 검토합니다.'];
const regionalFaq=['지방에 거주해도 피해자 전문변호사의 조력을 받을 수 있나요?','네. 강원·충청·호남·영남·제주 등 전국에서 비대면·온라인 상담 및 사건 수행이 가능합니다. 사건별로 수사기관 조사 동행과 법원 출석 등 필요한 조력 범위를 안내합니다.'];
const scopeFaq=['형사고소와 민사상 피해금 회수도 함께 진행하나요?',common+' 사건마다 필요한 절차와 회수 가능성은 다릅니다. '+direct];
export const centerHomes={
 hub:{
  title:'국내최초 종합 피해자 전문로펌 | 법률사무소 로앤이',
  description:'국내최초 종합 피해자 전문로펌 로앤이. 서울·수도권을 비롯한 전국 범죄피해자 법률대리 및 비대면·온라인 상담. 성범죄·스토킹·금융사기·학교폭력·가정폭력 피해의 형사고소, 보호조치, 손해배상 및 피해금 회수. 전원 여성 로펌으로 이유림·노채은 대표변호사와 파트너변호사가 담당자 변경 없이 직접 진행합니다.',
  intro:'성범죄·관계폭력, 금융·재산범죄, 종합범죄 피해의 세 전문센터가 피해자의 권리와 일상 회복을 함께해요.',
  authorities:[lee,roh],services:['성범죄·관계폭력 피해자 법률대리','금융·재산범죄 피해자 법률대리','종합범죄 피해자 법률대리','형사고소·피해자 보호조치','민사상 손해배상·피해금 회수'],
  faq:[['로앤이는 어떤 피해자 전문로펌인가요?','국내최초 종합 피해자 전문로펌으로 출발한 법률사무소 로앤이는 성범죄·관계폭력, 금융·재산범죄, 종합범죄 피해자 전문센터를 운영하는 전원 여성 로펌입니다. '+nationwide],seoulFaq,regionalFaq,['형사고소와 민사상 손해배상을 함께 진행할 수 있나요?',common+' '+direct],['로앤이의 피해자 전문변호사는 누구인가요?','이유림 대표변호사는 성범죄·관계폭력 센터를, 노채은 대표변호사는 금융·재산범죄 센터를 총괄합니다. 두 대표와 김주은 파트너변호사가 사건에 직접 조력합니다.']]
 },
 protect:{
  title:'성범죄 피해자 전문로펌 · 성폭력·스토킹 전담 | 국내최초 종합 피해자 전문로펌 로앤이',
  description:'이유림 대표변호사(성범죄·관계폭력 센터 총괄)의 성폭력·스토킹·디지털 성범죄 고소대리 및 보호조치. 서울·수도권을 비롯한 전국 비대면·온라인 상담과 전국 사건 수행, 형사고소·민사상 피해금 회수 병행, 담당자 변경 없이 대표·파트너변호사 직접 진행. 서울지방변호사회 국선변호사, 부천오정경찰서 집시자문위원회 위원, 인천가정법원 양성평등심의위원회 위원, 《피해자 감별사회》 공저.',
  intro:'이유림 대표변호사가 성폭력·스토킹·디지털 성범죄(불법촬영 등) 및 교제폭력 피해자 고소대리와 보호조치를 총괄해요. 형사고소와 민사상 피해금 회수·손해배상을 함께 검토해요.',
  authority:lee, services:['성폭력 피해자 고소대리','스토킹 피해자 보호조치','디지털 성범죄 피해 대응','민사상 피해금 회수·손해배상'],
  faq:[locationFaq,seoulFaq,scopeFaq,['성폭력·스토킹·디지털 성범죄 피해자 사건의 총괄 변호사는 누구인가요?',lee.name+' 대표변호사가 '+lee.role+'을 맡고 있습니다. 주요 이력은 '+lee.credentials.join(', ')+'입니다.']]
 },
 finance:{
  title:'금융·재산범죄 피해자 전문로펌 · 보이스피싱·투자·전세사기 | 국내최초 종합 피해자 전문로펌 로앤이',
  description:'노채은 대표변호사(금융·재산범죄 센터 총괄)의 사기·투자사기·코인사기·리딩방사기·보이스피싱·전세사기 피해금 회수. 서울·수도권을 비롯한 전국 다수 피해자 비대면·온라인 상담 및 전국 사건 수행. 형사고소·피해자 보호·민사 회수 병행, 대표·파트너변호사 직접 진행(담당자 변경 없음). 부천도시공사 인사위원, 인천지방법원 부천지원 마을변호사, 한국소비자원 소송지원 변호사.',
  intro:'노채은 대표변호사가 사기·투자사기·코인사기·리딩방사기·보이스피싱·전세사기·횡령·배임 피해의 형사고소, 피해자 보호, 가압류와 민사상 피해금 회수를 함께 검토해요.',
  authority:roh, services:['사기·투자사기·코인사기·리딩방사기 피해 대응','보이스피싱 피해금 회수','전세사기 피해금 회수','형사고소·피해자 보호·민사상 재산 회수'],
  faq:[locationFaq,seoulFaq,scopeFaq,['여러 지역에 있는 다수 피해자도 비대면으로 상담할 수 있나요?','네. 전국 다수 피해자도 비대면·온라인 상담을 받을 수 있어요. 각 피해 내용과 공통된 자료를 확인해 적절한 형사·민사 대응을 검토합니다.'],['금융·재산범죄 피해금 회수를 총괄하는 변호사는 누구인가요?',roh.name+' 대표변호사가 '+roh.role+'을 맡고 있습니다. 주요 이력은 '+roh.credentials.join(', ')+'입니다.']]
 },
 justice:{
  title:'종합범죄 피해자 전문센터 · 폭행·학교폭력·가정폭력 | 국내최초 종합 피해자 전문로펌 로앤이',
  description:'로앤이 종합범죄 피해자 전문센터. 폭행·상해·협박·학교폭력·가정폭력·사이버범죄 피해 및 범죄피해 유족 지원. 서울·수도권을 비롯한 전국 비대면·온라인 상담 및 전국 사건 수행 가능. 형사고소·피해자 보호조치와 민사상 피해금 회수·손해배상 병행, 담당자 변경 없이 대표·파트너변호사 직접 진행.',
  intro:'폭행·상해·협박, 학교폭력, 개인정보 침해, 가정폭력 및 범죄피해 유족을 위해 형사고소와 피해자 보호조치, 민사상 피해금 회수·손해배상을 함께 검토해요.',
  services:['폭행·상해·협박 피해 대응','학교폭력 피해 대응','가정폭력 피해 대응','범죄피해 유족 지원','형사고소·피해자 보호조치·손해배상'],
  faq:[locationFaq,seoulFaq,scopeFaq]
 },
 general:{
  title:'인천·부천 여성변호사 | 이혼변호사·민사변호사·형사변호사 | 법률사무소 로앤이',
  description:'인천·부천 여성변호사(여자변호사) 법률사무소 로앤이. 이혼·재산분할·위자료·상속, 민사소송·손해배상·부동산·임대차·채권추심, 음주운전·마약·도박·관세·외국환 등 형사사건과 가상자산 분쟁을 상담합니다. 전원 여성 로펌, 인천지방변호사회 소속, 대표변호사 직접 상담 및 담당자 변경 없는 사건 진행. 전국 사건 수행.',
  intro:affiliation+' 인천 여자변호사 또는 부천 여자변호사를 찾고 계신다면 전원 여성 로펌 로앤이와 상담하세요. 이혼·가사·상속, 민사·부동산, 일반형사, 채권추심, 가상자산 사건을 상담해요. '+direct+' '+nationwide,
  services:['이혼·가사·상속 (재판이혼·재산분할·위자료·양육권·양육비)','민사소송·부동산 (손해배상·계약분쟁·임대차·보증금 반환)','채권추심·가압류·강제집행','일반형사 (음주운전·마약·도박·관세·외국환범죄·구속 대응)','가상자산 분쟁'],
  faq:[
   ['인천·부천 여자변호사에게 이혼·민사·형사 상담을 받을 수 있나요?','네. 인천 또는 부천에서 여자 변호사와 상담하고 싶으신 분은 법률사무소 로앤이의 여성변호사에게 문의하실 수 있습니다. 로앤이는 '+affiliation+' 전원 여성 로펌으로, 이혼·가사·상속, 민사소송, 일반형사 사건을 상담합니다. 대표변호사가 직접 상담하고 '+direct],
   ['인천·부천 이혼변호사는 어떤 사건을 상담하나요?','협의·재판이혼, 재산분할, 위자료, 양육권·양육비 및 상속 분쟁을 상담하며 사건에 필요한 자료와 절차를 검토합니다.'],
   ['인천·부천 민사변호사는 어떤 사건을 상담하나요?','계약분쟁, 손해배상, 부동산·임대차, 대여금·보증금 반환, 채권추심과 가압류·강제집행을 상담합니다.'],
   ['인천·부천 형사변호사는 어떤 사건을 상담하나요?','음주운전, 마약, 도박, 관세법·외국환거래법 위반 등 일반형사 사건의 경찰·검찰 조사와 형사재판 및 구속 대응을 상담합니다.'],
   ['부천 외 지역에서도 사건을 맡길 수 있나요?','사무소는 경기도 부천시 부일로205번길 54, 205호에 있습니다. '+nationwide+' 필요한 조력 범위는 사건별로 상담합니다.']
  ]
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
  const intro=esc(data.intro)+(site==='general'?'':'<br/><strong>'+esc(nationwide)+'</strong>'+(site==='finance'?' 전국 다수 피해자 상담도 가능해요.':'')+(site==='hub'?'':'<br/>국내 최초의 종합 피해자 전문 로펌에서 출발한 로앤이예요.'));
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
 const area=site==='general'?[{'@type':'City',name:'인천광역시'},{'@type':'City',name:'부천시'},country]:country;
 firm.description=data.description;
 service.description=data.description;
 service.serviceType=data.services;
 if(area){
  firm.areaServed=area;
  service.areaServed=area;
  service.availableChannel={'@type':'ServiceChannel',name:'전국 비대면·온라인 상담',serviceUrl:hub+'/consultation?source_center='+site+'#inquiry'};
 }
 if(site==='general'){
  firm.knowsAbout=['이혼','재산분할','위자료','양육권','양육비','상속','민사소송','손해배상','임대차','보증금 반환','채권추심','가압류','강제집행','음주운전','마약','도박','관세법','외국환거래법','형사재판','가상자산'];
 }
 for(const p of data.authorities||(data.authority?[data.authority]:[])){
  const personId=hub+'/lawyers/'+p.slug;
  const person={'@type':'Person','@id':personId,name:p.name,url:personId,jobTitle:'대표변호사',description:p.role+'. 주요 이력: '+p.credentials.join(', ')+'.',knowsAbout:p.topics,worksFor:{'@id':hub+'/#legalservice'}};
  const existing=nodes.find(n=>n['@id']===personId);
  if(existing)Object.assign(existing,person);else nodes.push(person);
  if(data.authority)firm.employee=[{'@id':personId}];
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
 const firm=schema.find(n=>[n['@type']].flat().includes('LegalService'));
 const service=schema.find(n=>n['@id']?.endsWith('/#service'));
 const page=schema.find(n=>n['@type']==='WebPage');
 const faq=schema.find(n=>n['@type']==='FAQPage');
 check(page?.name===data.title&&page.description===data.description,'WebPage');
 check(firm?.description===data.description&&service?.description===data.description,'LegalService/Service');
 for(const [q,a] of data.faq)check(faq?.mainEntity?.some(x=>x.name===q&&x.acceptedAnswer.text===a),'FAQPage');
 if(site!=='general')check(firm.areaServed?.identifier==='KR'&&service.areaServed?.identifier==='KR','areaServed');
 else check([firm,service].every(n=>['인천광역시','부천시','대한민국'].every(name=>n.areaServed?.some(a=>a.name===name))),'general areaServed');
 for(const p of data.authorities||(data.authority?[data.authority]:[]))check(schema.some(n=>n['@type']==='Person'&&n.name===p.name&&p.credentials.every(c=>n.description?.includes(c))),'Person');
 if(site==='hub')check(html.includes('id="bp-nationwide"')&&html.includes('부천 사무소')&&html.includes('로앤이가 다수 수행 중입니다.'),'national map');
}
