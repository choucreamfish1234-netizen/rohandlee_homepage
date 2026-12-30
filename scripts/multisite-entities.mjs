// Stable public identities. Do not infer case outcomes, authorship or review dates from the build time.
const hub='https://lawfirmrohandlee.com';
const firmId=hub+'/#legalservice';
const ref=id=>({'@id':id});
const person=(name,slug,lawtalk)=>({
 '@type':'Person','@id':slug?hub+'/lawyers/'+slug:hub+'/#kim-jueun',
 name,jobTitle:slug?'대표변호사':'파트너변호사',url:slug?hub+'/lawyers/'+slug:hub+'/#bp-lawyers',
 worksFor:ref(firmId),...(lawtalk?{sameAs:['https://www.lawtalk.co.kr/directory/profile/'+lawtalk+'-'+encodeURIComponent(name)]}:{})
});
const team=[person('이유림','lee-yurim','8292'),person('노채은','roh-chaeeun','7587'),person('김주은')];
const byName=Object.fromEntries(team.map(p=>[p.name,p]));
const victimTitle = center => '국내 최초의 피해자 종합 전문로펌 로앤이 ㅣ ' + center;
const meta={
 protect:['성범죄 피해자 전문로펌 · 성폭력·스토킹 전담 | 로앤이','이유림 대표변호사가 성범죄·관계폭력 피해자의 고소와 조사 동행, 보호조치를 안내합니다. 강간·준강간, 강제추행, 스토킹, 불법촬영 피해별 법률정보와 수행 사례를 살펴보세요.'],
 finance:[victimTitle('재산범죄피해자전담센터'),'노채은 대표변호사가 투자사기·전세사기·코인사기와 횡령·배임 등 재산범죄 피해자의 고소, 가압류, 민사소송과 보이스피싱 피해금 회복 절차를 안내합니다.'],
 justice:['종합범죄피해자 전문센터 | 폭행·학교폭력·가정폭력 · 법률사무소 로앤이','로앤이 종합범죄피해자 전문센터에서 폭행·상해, 협박, 학교폭력, 가정폭력 피해자와 범죄피해 유족을 위한 법률정보와 수행 사례를 살펴보세요. 신고 이후의 보호조치, 형사절차와 손해배상을 안내합니다.'],
 general:['인천·부천 여성 형사변호사 | 음주운전·마약·도박 •관세•외국환범죄대응 | 로앤이','인천·부천 여성 형사변호사가 음주운전·무면허운전, 마약, 도박, 관세·외국환범죄의 조사와 재판에 함께합니다. 로앤이 민·형사 종합법률센터에서 민사·부동산, 이혼·상속, 채권추심과 가상자산 상담도 안내합니다.']
};
const types=(n,t)=>[n?.['@type']].flat().includes(t);
const firstPublished=new Set(['/legal-information/impersonation-after-breakup','/legal-information/extortion-after-transfer','/civil/eviction']);
const identity=x=>{
 if(Array.isArray(x))return x.map(identity);
 if(!x||typeof x!=='object')return x;
 if(types(x,'Person')&&byName[x.name])Object.assign(x,byName[x.name]);
 if(x['@id']===hub+'/#organization')x['@id']=firmId;
 for(const k in x)x[k]=identity(x[k]);
 return x;
};
export function connectGraph(html,nodes,sites,site,route,canon,clean,esc){
 html=html.replaceAll('href="/#lawyers"','href="/#bp-lawyers"').replaceAll('https://rohandlee-finance.com/#issues','https://rohandlee-finance.com/#bp-types');
 const home='https://'+sites[site].host+'/',id=home+'#legalservice',root=route==='/',label=sites[site].label;
 const find=t=>nodes.find(x=>types(x,t));
 const ensure=t=>{const prev=find(t);if(prev)return prev;const entry={'@type':t};nodes.push(entry);return entry};
 const firm=find('LegalService'),company=site==='hub'?firm:{'@id':firmId,'@type':['Organization','LegalService'],name:'법률사무소 로앤이',url:hub+'/',telephone:firm.telephone,address:firm.address};
 if(company!==firm){
  nodes.push(company);
  firm.parentOrganization=ref(firmId);firm.name='로앤이 '+label;firm.url=home;
  delete firm.founder;delete firm.employee;
 }else{
  firm['@type']=['Organization','LegalService'];firm.url=home;
  if(root)firm.department=Object.entries(sites).filter(([k])=>k!=='hub').map(([,v])=>({'@type':'LegalService','@id':'https://'+v.host+'/#legalservice',name:'로앤이 '+v.label,url:'https://'+v.host+'/',parentOrganization:ref(firmId),telephone:firm.telephone,address:firm.address}));
 }
 company.sameAs=['https://pf.kakao.com/_YxgWxcn'];
 company.founder=team.slice(0,2);company.employee=team;
 const web=ensure('WebSite');
 Object.assign(web,{'@id':home+'#website',url:home,name:site==='hub'?company.name:firm.name,inLanguage:'ko-KR',publisher:ref(firmId)});
 const listing=find('CollectionPage');
 const page=find('ProfilePage')||find('WebPage')||listing||ensure('WebPage');
 if(listing&&page===listing)page['@type']=['WebPage','CollectionPage'];
 const title=meta[site]&&root?meta[site][0]:clean(html.match(/<title>(.*?)<\/title>/is)?.[1]||label);
 if(root&&meta[site]){
  const desc=meta[site][1];
  html=html.replace(/<title>.*?<\/title>/is,'<title>'+esc(title)+'</title>').replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:description|(?:og|twitter):(?:title|description))["'])[^>]*>/gi,m=>m.replace(/content=["'][^"']*["']/i,'content="'+esc(/:title/i.test(m)?title:desc)+'"'));
  page.description=desc;
 }
 const pageUrl=canon.replace(/^https:\/\/([^/]+)$/,'https://$1/');
 page['@id']=types(page,'ProfilePage')?pageUrl+'#profilepage':pageUrl+'#webpage';
 Object.assign(page,{url:pageUrl,name:title,isPartOf:ref(home+'#website'),inLanguage:'ko-KR'});
 if(root||!page.about)page.about=ref(id);
 // Describe only destinations actually linked by the main navigation.
 if(site==='hub' && root && html.includes('href="https://'+sites.protect.host+'/"')){
  const menu=html.match(/<nav\b[^>]*id="bp-navigation"[^>]*>([\s\S]*?)<\/nav>/i)?.[1]||'';
  const targets=new Map([
   ['https://'+sites.protect.host+'/','성범죄피해센터'],
   ['https://'+sites.finance.host+'/','재산범죄피해센터'],
   ['https://'+sites.justice.host+'/','기타범죄피해센터'],
   ['/centers/cases','성공사례']
  ]);
  const links=[];
  for(const [,href,labelHtml] of menu.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)){
   if(!targets.has(href))continue;
   const name=clean(labelHtml).replace(/\s*↗$/, '').trim();
   links.push({'@type':'SiteNavigationElement',name,alternateName:targets.get(href),url:new URL(href,home).href,position:links.length+1});
  }
  if(new Set(links.map(link=>link.url)).size!==targets.size)throw new Error('Missing primary victim navigation destination');
  page.hasPart=links;
 }
 const crumbs=find('BreadcrumbList');
 if(crumbs){
  for(let i=nodes.length-1;i>=0;i--)if(types(nodes[i],'BreadcrumbList')&&nodes[i]!==crumbs)nodes.splice(i,1);
  if(site==='protect'&&route.startsWith('/centers/sexual-crime/')&&!route.includes('/guide/')){
   crumbs.itemListElement=[{'@type':'ListItem',position:1,name:label,item:home},{'@type':'ListItem',position:2,name:clean(html.match(/<h1[^>]*>(.*?)<\/h1>/is)?.[1]||title),item:pageUrl}];
  }
  crumbs['@id']=pageUrl+'#breadcrumb';page.breadcrumb=ref(crumbs['@id']);
  for(const li of crumbs.itemListElement||[]){
   if(typeof li.item==='string'&&/\/centers\/(sexual-crime|financial-fraud|general-crime)$/.test(li.item)&&site!=='hub')li.item=home;
  }
 }
 const faq=find('FAQPage');
 if(faq){faq['@id']=pageUrl+'#faq';faq.isPartOf=ref(page['@id']);faq.inLanguage='ko-KR'}
 const service=find('Service')||((root||route.startsWith('/centers/sexual-crime/'))?ensure('Service'):null);
 if(service){
  Object.assign(service,{'@id':pageUrl+'#service',url:pageUrl,provider:ref(id)});
  service.name=service.name||(root?label:clean(html.match(/<h1[^>]*>(.*?)<\/h1>/is)?.[1]||title));
  page.about=ref(service['@id']);
 }
 const book=find('Book');
 if(book&&book.name==='피해자 감별사회'){
  Object.assign(book,{'@id':'https://kobic.net/book/bookInfo/view.do?isbn=9791130303468',isbn:'9791130303468',datePublished:'2026-08-20',author:team.slice(0,2)});
  page.mentions=[ref(book['@id'])];
 }
 if(root&&html.includes('href="'+hub+'/apps/sincerity"')){
  const tool=hub+'/apps/sincerity';
  nodes.push({'@type':'Service','@id':tool+'#service',url:tool,name:'진심의무게',serviceType:'AI 엄벌탄원서 작성 지원',provider:ref(firmId)});
  page.mentions=[...(page.mentions||[]),ref(tool+'#service')];
 }
 const interview='https://woman.chosun.com/news/articleView.html?idxno=125719';
 if(root&&html.includes(interview)){
  const press={'@type':'Article','@id':hub+'/#woman-chosun-202605-interview',url:interview,headline:'여성조선 이유림·노채은 변호사 인터뷰',publisher:{'@type':'Organization',name:'여성조선'},about:team.slice(0,2).map(p=>ref(p['@id']))};
  nodes.push(press);company.subjectOf=ref(press['@id']);page.citation=ref(press['@id']);
 }
 if(/^\/(?:centers\/)?news\//.test(route)){
  const ext=[...html.matchAll(/<a\b[^>]*href=["'](https?:\/\/[^"']+)["'][^>]*>(.*?)<\/a>/gis)].find(m=>/원문/.test(clean(m[2]))&&!m[1].includes('lawtalk.co.kr/directory'));
  if(ext)page.citation={'@type':'NewsArticle',url:ext[1].replaceAll('&amp;','&'),name:clean(html.match(/<h1[^>]*>(.*?)<\/h1>/is)?.[1]||title)};
 }
 const article=find('Article');
 if(article&&/^\/(legal-information|defense|civil|crypto|collection|family)\//.test(route)){
  article['@id']=pageUrl+'#article';article.url=pageUrl;article.publisher=ref(firmId);
  article.mainEntityOfPage=ref(page['@id']);page.mainEntity=ref(article['@id']);
  if(site==='justice'&&!article.author)article.author={'@type':'Organization','@id':firmId,name:company.name,url:hub+'/'};
  if(article.author?.name&&!/<meta [^>]*name="author"/i.test(html))html=html.replace('</head>','<meta name="author" content="'+esc(article.author.name)+'"/></head>');
  if(site==='general'&&article.author?.name==='노채은')html=html.replace(/(<p class="general-note">[^<]*?센터 · )(담당 변호사 검수 완료)/,'$1노채은 대표변호사 · $2');
  if(firstPublished.has(route)){
   article.datePublished=article.dateModified='2026-12-29';
   html=html.replace(/(<(?:div class="bp-legal-byline"|p class="general-note")>.*?)(<\/(?:div|p)>)/s,'$1 · 게시 및 최종 수정 <time datetime="2026-12-29">2026.12.29</time>$2');
  }
 }
 for(const n of nodes)identity(n);
 return html;
}

export function readingGuide(site,sites,urls,titles){
 const home='https://'+sites[site].host+'/';
 const docs=urls.filter(url=>url!==home&&!url.includes('/lawyers/'));
 const link=(name,url)=>'- ['+name.replace(/[\[\]\r\n]/g,' ')+']('+url+')';
 return ['# 법률사무소 로앤이 · '+sites[site].label,'','> '+sites[site].description+' 법률사무소 로앤이의 공식 안내입니다.','','## 주요 페이지',link(sites[site].label,home),link('이유림 대표변호사',hub+'/lawyers/lee-yurim'),link('노채은 대표변호사',hub+'/lawyers/roh-chaeeun'),link('김주은 파트너변호사 및 변호사 소개',hub+'/#bp-lawyers'),...(site==='hub'?[]:[link('법률사무소 로앤이',hub+'/')]),...(site==='hub'?[link('진심의무게',hub+'/apps/sincerity'),...Object.entries(sites).filter(([k])=>k!=='hub').map(([,s])=>link(s.label,'https://'+s.host+'/'))]:[]),'','## 분야별 안내와 원문',...docs.sort().map(u=>link(titles[u]||u,u)),''].join('\n');
}
