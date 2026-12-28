import fs from 'node:fs';
import path from 'node:path';
import {warmPage,warmText} from './warm-botanical-copy.mjs';
const out='dist-botanical', origin='https://lawfirmrohandlee.com', booking='https://www.latpeed.com/products/vy4Pu';
const roots=['/centers','/centers/sexual-crime','/centers/financial-fraud','/centers/general-crime'];
const routes=JSON.parse(fs.readFileSync('src/data/renewal-routes.json','utf8'));
const matchRoute=r=>r.source==='/centers/sexual-crime'||r.source.startsWith('/centers/sexual-crime/')||r.source==='/lawyers/lee-yurim';
const chosen=routes.filter(matchRoute), allowed=new Set(chosen.map(r=>r.source));
allowed.add('/');
const read=url=>{const r=routes.find(x=>x.source===url);if(!r)throw Error('Missing source '+url);return fs.readFileSync('public'+r.destination,'utf8')};
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const strip=s=>s.replace(/<[^>]+>/g,'').trim();
const clean=s=>s.replaceAll('&amp;','&');
const anchor=(href,label)=>'<a href="'+esc(href)+'">'+esc(label)+' <span aria-hidden="true">↗</span></a>';
const navGroup=(label,items)=>'<details><summary>'+esc(label)+'</summary><div class="bp-submenu">'+items.map(([href,name])=>anchor(href,name)).join('')+'</div></details>';
const centers=[['/centers/sexual-crime','성범죄·관계폭력'],['/centers/financial-fraud','금융·재산범죄'],['/centers/general-crime','종합범죄피해']];
const protectGroups=[
 ['성폭력·위계에 의한 피해',[['/centers/sexual-crime/rape','강간·준강간'],['/centers/sexual-crime/molestation','강제추행'],['/centers/sexual-crime/intoxication','음주·약물 관련 피해'],['/centers/sexual-crime/minors','미성년자 피해'],['/centers/sexual-crime/family','친족 성폭력']]],
 ['디지털·촬영물 피해',[['/centers/sexual-crime/hidden-camera','불법촬영'],['/centers/sexual-crime/distribution','촬영물 유포·협박'],['/centers/sexual-crime/deepfake','딥페이크'],['/centers/sexual-crime/online','온라인 성범죄']]],
 ['관계와 생활 속 피해',[['/centers/sexual-crime/stalking','스토킹·교제폭력'],['/centers/sexual-crime/workplace','직장 내 성희롱·성추행'],['/centers/sexual-crime/std','성병 감염 관련 피해'],['/centers/lgbtq-crime','성소수자 피해 지원']]]];
const financeGroups=[
 ['기망·투자 피해',[['/centers/financial-fraud#issues','투자·코인 사기'],['/centers/financial-fraud#issues','보이스피싱'],['/centers/financial-fraud#issues','거래·계약 사기']]],
 ['주거·재산 피해',[['/centers/real-estate','전세사기·부동산'],['/centers/property-crime','횡령·배임'],['/centers/financial-fraud#issues','재산범죄 고소']]],
 ['금전 회복',[['/centers/asset-recovery','피해금 회수'],['/centers/financial-fraud#victim-guides','민사·보전절차'],['/centers/procedures','형사 절차 대응']]]];
const justiceGroups=[
 ['신체·안전 피해',[['/centers/physical-crime','폭행·상해·협박'],['/centers/general-crime#issues','강력범죄·범죄피해 유족'],['/centers/school-violence','학교폭력·학대']]],
 ['생활·권리 피해',[['/centers/corporate','개인정보·사이버범죄'],['/centers/domestic-violence-divorce','가정폭력 피해로 인한 이혼'],['/centers/general-crime#issues','기타 범죄 피해']]],
 ['다양한 피해자 지원',[['/centers/foreign-victim','외국인 피해자'],['/centers/lgbtq-crime','성소수자 피해자'],['/centers/procedures','고소·보호·권리 회복']]]];
const guideItems=[['/centers/sexual-crime/guide/evidence','증거를 남기는 방법','사건 경위와 대화·진료·거래 기록 정리'],['/centers/sexual-crime/guide/investigation','고소와 피해자 조사','고소장 준비부터 조사 절차까지'],['/centers/sexual-crime/guide/appeal','수사 결과에 대한 대응','불송치·불기소 처분 이후'],['/centers/sexual-crime/guide/trial','재판 과정에서의 조력','의견 제출과 피해자 권리'],['/centers/sexual-crime/guide/settlement','형사합의','의사와 조건, 합의의 효과'],['/centers/sexual-crime/guide/damages','손해배상·권리 회복','손해 입증과 민사 절차']];
const generalGuide=[['/centers/procedures','피해 상황과 증거 정리','상담 전 준비할 자료를 확인합니다.'],['/centers/procedures','고소·수사 절차','수사기관에서 진행하는 절차를 확인합니다.'],['/centers/procedures','불송치 이후 대응','처분 결과와 후속 절차를 검토합니다.'],['/centers/procedures','보호조치','안전 확보와 필요한 법률지원을 확인합니다.'],['/centers/procedures','합의와 형사조정','사건 단계에 맞는 대응을 살펴봅니다.'],['/centers/asset-recovery','민사상 손해와 회복','피해금 및 손해배상 관련 안내']];
function typeSection(groups,title='나의 피해 상황을 찾아보세요.',id='bp-types'){return '<section class="bp-section" id="'+id+'"><div class="bp-wrap"><div class="bp-heading"><div><h2>'+title+'</h2><p>피해 유형에 맞는 정보를 확인하세요.</p></div></div><div class="bp-types">'+groups.map(([t,items])=>'<div class="bp-type-group"><h3>'+esc(t)+'</h3>'+items.map(([href,label])=>anchor(href,label)).join('')+'</div>').join('')+'</div></div></section>'}
function guideSection(items){return '<section class="bp-section bp-tinted" id="bp-guides"><div class="bp-wrap"><div class="bp-heading"><div><h2>지금 필요한 절차부터.</h2><p>현재 상황에서 무엇을 준비해야 하는지 확인하세요.</p></div><a href="/centers/procedures">전체 절차 안내 ↗</a></div><div class="bp-guide-grid">'+items.map(([href,title,description])=>'<a class="bp-guide-card" href="'+esc(href)+'"><strong>'+esc(title)+'</strong><p>'+esc(description)+'</p><span>안내 보기 ↗</span></a>').join('')+'</div></div></section>'}
function shell(html,url){const isProtect=url.startsWith('/centers/sexual-crime'),isFinance=url.startsWith('/centers/financial-fraud'),isJustice=url.startsWith('/centers/general-crime'),isCenter=isProtect||isFinance||isJustice;const base=isProtect?roots[1]:isFinance?roots[2]:isJustice?roots[3]:roots[0], groups=isProtect?protectGroups:isFinance?financeGroups:isJustice?justiceGroups:null;
 const nav='<header class="bp-header"><a class="brand" href="/"><img alt="법률사무소 로앤이" width="453" height="95" src="/renewal/assets/logo.svg"/></a><button class="bp-menu-button" aria-controls="bp-navigation" aria-expanded="false" type="button">메뉴 <span aria-hidden="true">☷</span></button><button type="button" class="bp-overlay" aria-label="메뉴 닫기" tabindex="-1"></button><nav id="bp-navigation" class="bp-nav" aria-label="주 메뉴"><button type="button" class="bp-menu-close">필요한 안내를 찾아보세요 <span aria-hidden="true">✕</span></button><a href="/centers/sexual-crime#bp-about">센터 소개</a><a href="'+(isProtect?'/lawyers/lee-yurim':isFinance?'/lawyers/roh-chaeeun':'/lawyers')+'">변호사 소개</a>'+navGroup(isCenter?'피해 유형':'전문센터',isCenter?groups.flatMap(g=>g[1]):centers)+navGroup('절차 안내',(isProtect?guideItems:generalGuide).map(g=>g.slice(0,2)))+'<a href="'+base+'#cases">수행 사례</a>'+navGroup('뉴스·칼럼',[['/centers/news','언론 보도'],['/centers/columns','법률 칼럼']])+'<a class="bp-nav-cta" href="'+base+'#contact">비밀 상담 시작하기 ↗</a><a class="bp-nav-phone" href="tel:0322078788">032-207-8788</a></nav></header>';
 html=html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/,nav);
 html=html.replace(/<body(?:\s+class="([^"]*)")?([^>]*)>/,(_,cls='',attrs)=>'<body class="'+cls+' botanical-preview"'+attrs+'>');
 html=html.replace(/<meta\b[^>]*name=["']robots["'][^>]*>/gi,'').replace(/<meta\b[^>]*(?:site-verification|msvalidate\.01)[^>]*>/gi,'');
 html=html.replace(/<\/head>/,'<meta name="robots" content="noindex,nofollow"/><link rel="stylesheet" href="/renewal/botanical-preview.css"/></head>');
 html=html.replace(/<script\b[^>]*src=["'][^"']*(?:analytics|topic-clusters)\.js["'][^>]*><\/script>/gi,'').replace(/\sdata-victim-live-center="[^"]*"/g,'');
 if(roots.includes(url))html=html.replace(/<script\b[^>]*src=["']\/renewal\/victim-preview\.js["'][^>]*><\/script>/gi,'');
 html=html.replace(/<\/body>/,'<script defer src="/renewal/botanical-preview.js"></script></body>');
 return html.replace(/(<a\b[^>]*\bhref=")([^"]+)(")/g,(_,pre,href,post)=>{const raw=clean(href);if(raw==='/')return pre+'/'+post;if(raw==='/#lawyers')return pre+'/lawyers/lee-yurim'+post;if(!raw.startsWith('/')||raw.startsWith('//')||raw.startsWith('/renewal/')||raw.startsWith('/images/'))return pre+href+post;const [p]=raw.split(/[?#]/);if(p==='/consultation')return pre+origin+href+post;return pre+(allowed.has(p)?href:origin+href)+post});
}
const archive=read('/centers/cases');
const records=new Map();
const record=(href,group,category,result,title,outcomes='')=>{if(!href||!title)return;let key;try{key=decodeURIComponent(href)}catch{key=href}if(!records.has(key))records.set(key,{href,group,category,result,title,outcomes})};
for(const m of archive.matchAll(/<article class="archive-entry" data-group="([^"]+)" data-outcomes="([^"]*)">([\s\S]*?)<\/article>/g)){
 const b=m[3],a=b.match(/<h2><a href="([^"]+)">([\s\S]*?)<\/a><\/h2>/);if(!a)continue;record(a[1],m[1],strip(b.match(/<span class="archive-tag">([\s\S]*?)<\/span>/)?.[1]||m[1]),strip(b.match(/<strong class="archive-result">([\s\S]*?)<\/strong>/)?.[1]||''),strip(a[2]),m[2]);
}
for(const [i,url] of roots.entries()){if(!i)continue;const group=['','관계','금융','종합'][i];for(const m of read(url).matchAll(/<a class="victim-case-tile" href="([^"]+)">([\s\S]*?)<\/a>/g)){const b=m[2];const result=strip(b.match(/<strong[^>]*>([\s\S]*?)<\/strong>/)?.[1]||'');record(m[1],group,strip(b.match(/<span class="victim-tile-category">([\s\S]*?)<\/span>/)?.[1]||group),result,strip(b.match(/<h3>([\s\S]*?)<\/h3>/)?.[1]||''),result)}}
function cases(group){const list=[...records.values()].filter(r=>!group||r.group===group);const outcomes=[...new Set(list.flatMap(r=>r.outcomes.split('|').filter(Boolean)))];return '<section class="case-section victim-case-section bp-case-section" id="cases"><div class="bp-wrap"><div class="bp-heading"><div><h2>실제 수행 사례</h2><p>로앤이가 공개한 피해자 대리 기록입니다. 사건별 결과는 달라질 수 있습니다.</p></div><a href="/centers/cases">로앤이 전체 사례 ↗</a></div><div class="bp-case-controls"><input aria-label="사건 검색" type="search" placeholder="사건명 또는 결과 검색"/><select aria-label="사건 결과 선택"><option value="">전체 결과</option>'+outcomes.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select><span class="bp-case-count" aria-live="polite">'+list.length+'건의 공개 사례</span></div><div class="victim-case-tiles">'+list.map(r=>'<a class="victim-case-tile" data-outcomes="'+esc(r.outcomes)+'" href="'+esc(r.href)+'"><span class="victim-tile-category">'+r.category+'</span><strong class="victim-tile-result">'+r.result+'</strong><h3>'+r.title+'</h3><span class="victim-tile-link">사례 상세보기 <span aria-hidden="true">↗</span></span></a>').join('')+'</div><p class="bp-case-empty" hidden>조건에 맞는 사례가 없습니다.</p><div class="victim-case-more"><button type="button" class="victim-case-more-button" hidden aria-expanded="false">더 많은 사례 보기 +</button></div></div></section>'}
function hero(key){const c={protect:['성범죄·관계폭력','피해자 전문센터','이유림','lee-yurim','지금까지 혼자 버텨오느라 많이 힘드셨죠.','성폭력·불법촬영·스토킹·교제폭력 피해의 증거부터 고소와 권리 회복까지 함께해요.'],finance:['금융·재산범죄','피해자 전문센터','노채은','roh-chaeeun','막막한 마음, 혼자 감당하지 마세요.','투자사기·보이스피싱·전세사기·횡령·배임 피해의 형사 고소와 재산 회복을 함께 검토합니다.'],justice:['종합범죄','피해자 전문센터','이유림 · 노채은','duo','어떤 피해도 혼자 감당하실 필요는 없어요.','폭행·상해·학교폭력·가정폭력 이혼과 범죄피해 유족 등 다양한 피해에 필요한 법률 절차를 검토합니다.']}[key];const duo=c[3]==='duo',photo=duo?'/renewal/assets/partners-cutout.png':'/renewal/assets/portraits/'+c[3]+'.webp',profile=duo?'/lawyers':'/lawyers/'+c[3];return '<section class="bp-hero" id="bp-about"><div class="bp-hero-copy"><p class="bp-hero-kicker">ROH &amp; LEE · '+key.toUpperCase()+'</p><h1>'+c[0]+'<span>'+c[1]+'</span></h1><p class="bp-hero-lead">'+c[4]+'</p><p>'+c[5]+'<br/>국내 최초의 종합 피해자 전문 로펌에서 출발한 로앤이.</p><div class="bp-hero-actions"><a class="bp-cta" href="'+booking+'">대표변호사와 이야기 나누기 ↗</a><a href="#cases">실제 수행 사례 보기</a></div></div><figure class="'+(duo?'bp-duo':'')+'"><img src="'+photo+'" alt="'+c[2]+' 대표변호사" fetchpriority="high"/><figcaption>대표변호사<strong>'+c[2]+'</strong><a href="'+profile+'">프로필 보기 ↗</a></figcaption></figure></section>'}
const shortcuts='<div class="bp-shortcuts" aria-label="센터 주요 안내">'+[['#bp-types','피해 유형'],['#bp-guides','절차 가이드'],['#cases','실제 수행 사례'],['#contact','비밀 상담']].map(x=>anchor(...x)).join('')+'</div>';
const contact='<section class="contact" id="contact"><h2>당신의 이야기를 듣겠습니다.</h2><p>현재 상황에 필요한 절차를 대표변호사와 함께 검토합니다.</p><div class="actions"><a class="pill" href="'+booking+'">대표변호사와 이야기 나누기 ↗</a><a class="text-link" href="tel:0322078788">032-207-8788</a></div></section>';
function section(html,p){return [...html.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(x=>x[0]).find(p)||''}
function home(html){let dir=section(html,s=>s.includes('id="subcenters"'));dir=dir.replace('class="hub-centers"','class="hub-centers bp-office-centers"');const oldDir=section(html,s=>s.includes('id="subcenters"')),oldCases=section(html,s=>s.includes('id="cases"'));html=html.replace(oldDir,'').replace(oldCases,'');const manifesto=section(html,s=>s.startsWith('<section class="manifesto"'));html=html.replace(manifesto,manifesto+dir+cases(null));html=html.replace('<section class="intro">','<section class="intro" id="bp-about">');return html}
function welcome(key){
 const message={protect:'지금 당장 모든 것을 설명하지 않으셔도 괜찮아요. 증거와 고소 절차, 피해자 보호부터 차근차근 함께 살펴볼게요.',finance:'피해 사실을 알게 된 뒤의 불안과 막막함을 혼자 감당하지 마세요. 지금 확보할 수 있는 자료와 회수에 필요한 절차부터 함께 살펴봐요.',justice:'당신이 겪은 일과 마음을 함부로 판단하지 않을게요. 어떤 절차가 필요한지, 어디서부터 시작할지 함께 고민해요.'}[key];
 return '<section class="bp-welcome" id="support-cards"><div class="bp-welcome-inner"><h2>혼자서 애쓰지 않으셔도 돼요.</h2><p>'+message+'</p><div class="bp-welcome-actions"><a class="bp-cta" href="#bp-guides">절차부터 알아볼게요 ↗</a><a class="bp-gentle" href="#contact">이야기 나눠보기 ↗</a></div></div></section>'
}
function center(html,key){const pick=id=>section(html,s=>s.match(/^<section[^>]+>/)?.[0].includes('id="'+id+'"'));const rich=pick('victim-specialty');const group=key==='protect'?'관계':key==='finance'?'금융':'종합';const groups=key==='protect'?protectGroups:key==='finance'?financeGroups:justiceGroups;const extra=key==='protect'?section(html,s=>s.includes('<h2>관계폭력 피해자 법률지원</h2>')):key==='finance'?pick('victim-guides')+pick('case-guides'):section(html,s=>s.startsWith('<section class="media-list">')).replace('<section class="media-list">','<section class="media-list" id="issues">');const press=pick('victim-press')||(key==='justice'?section(read(roots[1]),s=>s.includes('id="victim-press"')):'');const source=section(html,s=>s.startsWith('<section class="source-guide"'));
 const main=hero(key)+shortcuts+welcome(key)+typeSection(groups)+cases(group)+guideSection(key==='protect'?guideItems:generalGuide)+rich+extra+pick('issues')+pick('faq')+press+source+(pick('contact')||contact);
 return html.replace(/<main>[\s\S]*?<\/main>/,'<main>'+main+'</main>');
}
// Replace older baked-in marketing tiles on any retained subpage with clean text links.
function replacePromoTiles(html){
 return html.replace(/<section class="botanical-card-section"[^>]*>[\s\S]*?<\/section>/g,section=>{
  const heading=strip(section.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1]||'피해자 지원 안내');
  const links=[...section.matchAll(/<a class="botanical-card" href="([^"]+)">[\s\S]*?<img[^>]*alt="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)];
  const note=section.match(/<p class="botanical-card-note">([\s\S]*?)<\/p>/)?.[1]||'';
  if(!links.length)return '';
  return '<section class="bp-section bp-tinted" id="support-cards"><div class="bp-wrap"><div class="bp-heading"><h2>'+heading+'</h2></div><div class="bp-guide-grid">'+links.map(([,href,alt])=>{const [title,...desc]=alt.split(' — ');return '<a class="bp-guide-card" href="'+href+'"><strong>'+title+'</strong>'+(desc.length?'<p>'+desc.join(' · ')+'</p>':'')+'<span>안내 보기 ↗</span></a>'}).join('')+'</div>'+(note?'<p class="bp-note">'+note+'</p>':'')+'</div></section>';
 });
}
function transform(html,url){if(url===roots[0])html=home(html);else if(roots.includes(url))html=center(html,['','protect','finance','justice'][roots.indexOf(url)]);return warmPage(shell(replacePromoTiles(html),url))}
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const pub=path.resolve('public');
for(const name of fs.readdirSync(pub)){if(name==='renewal'||['images','fonts','assets','uploads','media'].includes(name)||/\.(ico|svg|png|jpg|jpeg|webp|woff2?)$/i.test(name)){fs.cpSync(path.join(pub,name),path.join(out,name),{recursive:true,filter:p=>!p.startsWith(path.join(pub,'renewal','pages'))})}}
const dynamic=path.join(out,'renewal','victim-second-home.js');if(fs.existsSync(dynamic)){let js=fs.readFileSync(dynamic,'utf8');js=js.replace(/'([^'\n]*[가-힣][^'\n]*)'/g,(_,v)=>"'"+warmText(v)+"'");fs.writeFileSync(dynamic,js)}
for(const r of chosen){const dest=path.join(out,r.source.slice(1),'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,transform(read(r.source),r.source))}
fs.writeFileSync(path.join(out,'index.html'),transform(read('/centers/sexual-crime'),'/centers/sexual-crime'));fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');console.log('Botanical review built:',chosen.length+1,'pages;',records.size,'unique public cases.');

