import fs from 'node:fs';
import path from 'node:path';
import {redesignRoot, redesignJustice, improveShell} from './independent-design.mjs';
const key=process.argv[2];
const settings={
 protect:{domain:'rohandlee-protect.com',base:'/centers/sexual-crime',label:'성범죄·관계폭력 피해자 전문센터',lawyer:'이유림',profile:'/lawyers/lee-yurim',group:'관계',intro:'강간·강제추행·불법촬영·스토킹·교제폭력 피해자 법률지원',other:'https://rohandlee-finance.com'},
 finance:{domain:'rohandlee-finance.com',base:'/centers/financial-fraud',label:'금융·재산범죄 피해자 전문센터',lawyer:'노채은',profile:'/lawyers/roh-chaeeun',group:'금융',intro:'투자사기·코인사기·전세사기·횡령·배임 피해 고소와 피해금 회수',other:'https://rohandlee-protect.com'},
 justice:{domain:'rohandlee-justice.com',base:'/centers/general-crime',label:'종합범죄 피해자 전문센터',lawyer:'이유림 · 노채은',profile:'/lawyers',group:'종합',intro:'폭행·상해·협박·학교폭력·개인정보 침해·가정폭력 이혼·범죄피해 유족 법률지원',other:'https://rohandlee-protect.com'}
};
const site=settings[key];if(!site)throw new Error('Specify protect, finance or justice');
const origin='https://lawfirmrohandlee.com',domain='https://'+site.domain,out='dist-center';
const routes=JSON.parse(fs.readFileSync('src/data/renewal-routes.json','utf8'));
const all=JSON.parse(fs.readFileSync('src/data/independent-public-cases.json','utf8'));
const cases=all.filter(x=>x.group===key);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const read=route=>{const r=routes.find(x=>x.source===route);if(!r)throw new Error('Missing source '+route);return fs.readFileSync('public'+r.destination,'utf8')};
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const pub=path.resolve('public');for(const n of fs.readdirSync(pub)){if(n==='renewal'||n==='images'||n==='fonts'||n==='assets'||n==='uploads'||n==='media'||/\.(ico|svg|png|jpg|jpeg|webp|woff2?)$/i.test(n)){const source=path.join(pub,n);fs.cpSync(source,path.join(out,n),{recursive:true,filter:p=>!p.startsWith(path.join(pub,'renewal','pages'))})}}
const mapped=new Map([[site.base,'/'],[site.profile,'/lawyer'],['/centers/news','/news'],['/centers/procedures','/procedures'],['/centers/columns','/blog'],['/centers/cases','/cases']]);
for(const r of routes){if(r.source.startsWith(site.base+'/'))mapped.set(r.source,r.source.slice(site.base.length))}
if(key==='justice'){for(const p of ['physical-crime','school-violence','corporate','domestic-violence-divorce'])mapped.set('/centers/'+p,'/'+p);for(const p of ['lee-yurim','roh-chaeeun'])mapped.set('/lawyers/'+p,'/lawyer/'+p)}
for(const c of cases)mapped.set('/cases/'+encodeURIComponent(c.slug),'/cases/'+encodeURIComponent(c.slug));
const nav='<nav id="navigation" class="victim-media-menu"><a href="/#issues">업무분야</a><a href="/cases">성공사례</a><a href="/procedures">피해자 절차대응</a><a href="/news">뉴스</a><a href="/blog">칼럼</a><a href="/lawyer">변호사 소개</a><a href="'+origin+'">로앤이 본사 ↗</a><a class="nav-cta" href="/#contact">상담 예약 ↗</a></nav>';
const header='<header><a class="brand" href="/"><img src="/renewal/assets/logo.svg" width="453" height="95" alt="법률사무소 로앤이"/></a><button class="menu" aria-controls="navigation" aria-expanded="false">메뉴 +</button>'+nav+'</header>';
const footer='<footer><a class="brand" href="/"><img src="/renewal/assets/logo.svg" width="453" height="95" alt="법률사무소 로앤이"/></a><p>법률사무소 로앤이 · '+esc(site.label)+'<br/>대표변호사 이유림 · 노채은<br/>사업자등록번호 164-53-00955<br/>경기도 부천시 부일로205번길 54, 205호<br/>032-207-8788</p><p class="production-footer-links"><a href="'+origin+'">로앤이 본사</a> · <a href="'+origin+'/privacy">개인정보처리방침</a> · <a href="'+origin+'/terms">이용약관</a></p></footer>';
const linkTo=href=>{
 if(!href.startsWith('/')||href.startsWith('//')||href.startsWith('/renewal/')||href.startsWith('/images/')||href.startsWith('/assets/')||href.startsWith('/fonts/')||/\.(ico|png|webp|jpg|jpeg|svg|css|js|woff2?)(?:$|\?)/i.test(href))return href;
 const ix=href.search(/[?#]/), original=ix===-1?href:href.slice(0,ix), suffix=ix===-1?'':href.slice(ix);
 if(original==='/'&&suffix==='#contact')return '/#contact';
 if(original==='/'&&suffix==='#lawyers')return '/lawyer';
 if(original==='/')return '/'+suffix;
 if(original==='/lawyers')return '/lawyer';
 if(['/procedures','/news','/lawyer'].includes(original))return href;
 if(original==='/blog'&&!suffix)return '/blog';
 if(original==='/cases'&&!suffix)return '/cases';
 if(mapped.has(original))return mapped.get(original)+suffix;
 // Retain old public content URLs and cross-center links during verification, rather than duplicate the full firm.
 return origin+href;
};
const canon=(html,canonical)=>{
 html=html.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi,'').replace(/<meta\b[^>]*(?:site-verification|msvalidate\.01)[^>]*>/gi,'').replace(/<meta\b[^>]*\bname=["']robots["'][^>]*>/gi,'');
 html=html.replace(/<meta\b[^>]*\bproperty=["']og:url["'][^>]*>/gi,'');
 return html.replace('</head>','<link rel="canonical" href="'+esc(canonical)+'"/><meta property="og:url" content="'+esc(canonical)+'"/><meta name="robots" content="noindex,nofollow"/></head>');
};
const transform=(html,original,local)=>{
 const canonical=local==='/'?domain+'/':origin+original;
 html=html.replace(/<header>[\s\S]*?<\/header>/,header).replace(/<footer>[\s\S]*?<\/footer>/,footer);
 html=html.replace(/(<a\b[^>]*\bhref=")([^"]+)(")/g,(_,a,h,b)=>a+esc(linkTo(h.replaceAll('&amp;','&')))+b);
 // The original analytics plugin submits to its own application. Keep the original central booking flow instead of copying credentials.
 html=html.replace(/<script\b[^>]*src=["']\/renewal\/(?:analytics|topic-clusters)\.js["'][^>]*><\/script>/gi,'').replace(/\sdata-victim-live-center="[^"]*"/g,'');
 // Root center WebPage points at the new center while the LegalService identity remains the original law firm.
 if(local==='/'){html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(whole,raw)=>{try{const d=JSON.parse(raw);const walk=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(walk);return}if(o['@type']==='WebPage'&&typeof o.url==='string'&&o.url.replace(/\/$/,'')===origin+original){o.url=domain+'/';o['@id']=domain+'/#page'}Object.values(o).forEach(walk)};walk(d);return '<script type="application/ld+json">'+JSON.stringify(d).replaceAll('<','\\u003c')+'</script>'}catch{return whole}})}
 html=canon(html,canonical);
 if(local==='/'){html=key==='justice'?redesignJustice(html,origin,read('/centers/sexual-crime')):redesignRoot(html,key,site,origin);html=html.replace(/<script\b[^>]*src=["']\/renewal\/victim-preview\.js["'][^>]*><\/script>/gi,'');}
 return improveShell(html,local==='/');
};
const page=(title,description,canonical,body)=>'<!doctype html><html lang="ko"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"/><link rel="canonical" href="'+esc(canonical)+'"/><meta name="robots" content="noindex,nofollow"/><meta property="og:title" content="'+esc(title)+'"/><meta property="og:description" content="'+esc(description)+'"/><meta property="og:url" content="'+esc(canonical)+'"/><link rel="icon" href="/favicon.ico"/><link rel="stylesheet" href="/renewal/style.css"/><link rel="stylesheet" href="/renewal/practice.css"/><link rel="stylesheet" href="/renewal/case-content.css"/><link rel="stylesheet" href="/renewal/victim-media.css"/><link rel="stylesheet" href="/renewal/victim-preview.css"/><script defer src="/renewal/app.js"></script><script defer src="/renewal/victim-preview.js"></script></head><body class="victim-media-page victim-preview">'+header+'<main>'+body+'</main>'+footer+'</body></html>';
const saved=[];
const write=(uri,html)=>{const decoded=decodeURIComponent(uri);const target=uri==='/'?path.join(out,'index.html'):path.join(out,decoded.slice(1)+'.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html.includes('center-independent')?html:improveShell(html));saved.push(uri)};
for(const [original,local] of mapped){if(original.startsWith('/cases/')||['/centers/cases','/centers/columns'].includes(original))continue;try{write(local,transform(read(original),original,local))}catch(e){if(original===site.base)throw e;console.warn('Source not present: '+original)}}
const caseHref=c=>'/cases/'+encodeURIComponent(c.slug);
const cards=cases.map(c=>'<article class="archive-entry" data-group="'+esc(site.group)+'" data-outcomes="'+esc(c.badge)+'"><span class="archive-tag">'+esc(c.tag)+'</span><strong class="archive-result">'+esc(c.badge)+'</strong><h2><a href="'+caseHref(c)+'">'+esc(c.title)+'</a></h2><p>'+esc(c.summary)+'</p><div class="archive-meta">법률사무소 로앤이 <a href="'+caseHref(c)+'">사례 자세히 보기 ↗</a></div></article>').join('');
const intro=(heading,desc)=>'<section class="media-intro"><div class="breadcrumb"><a href="/">홈</a> / '+esc(heading)+'</div><h1>'+esc(heading)+'</h1><p>'+esc(desc)+'</p></section>';
const outcomes=[...new Set(cases.map(c=>c.badge))];
write('/cases',page(site.label+' 성공사례 | 로앤이',site.intro+' 실제 수행 사례 검색',domain+'/cases',intro('실제 수행 사례',site.intro)+'<section class="media-list"><div class="archive-controls"><label for="case-search">사건 검색</label><input id="case-search" type="search" placeholder="사건 유형·결과·키워드 검색"/><label>사건 결과 <select id="case-outcome"><option value="">전체 결과</option>'+outcomes.map(o=>'<option>'+esc(o)+'</option>').join('')+'</select></label></div><p id="archive-count" aria-live="polite">'+cases.length+'건의 공개 사례</p><div class="archive-list">'+cards+'</div><p id="archive-empty" hidden>검색 결과가 없습니다.</p><p class="media-note">개별 사건의 결과는 사실관계와 증거에 따라 달라집니다.</p></section>'));
const renderContent=s=>String(s??'').split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map(l=>/^#{1,6}\s/.test(l)?'<h2>'+esc(l.replace(/^#{1,6}\s+/,''))+'</h2>':'<p>'+esc(l.replace(/^\*\*(.+)\*\*$/,'$1'))+'</p>').join('');
for(const c of cases){const uri=caseHref(c);write(uri,page(c.seo_title,c.seo_description,origin+uri,intro(c.title,c.summary)+'<section class="media-list"><div class="archive-entry"><span class="archive-tag">'+esc(c.tag)+'</span><strong class="archive-result">'+esc(c.badge)+'</strong></div><div class="case-article">'+renderContent(c.content)+'</div><p class="media-note">기존에 공개된 수행 사례입니다. 사건별 결과는 다를 수 있습니다.</p><p><a class="archive-link" href="'+origin+uri+'">기존 공개 사례 원문 ↗</a></p><p><a class="archive-link" href="/cases">전체 사례 보기 ↗</a> · <a class="archive-link" href="/#contact">상담 문의 ↗</a></p></section>'))}
const columnSource=read('/centers/columns');const columns=[...columnSource.matchAll(/<article class="media-entry">[\s\S]*?<\/article>/g)].map(m=>m[0]).filter(a=>key==='protect'?/성범죄|스토킹|관계폭력/.test(a):key==='finance'?/금융사기|사기 피해|코인|전세/.test(a):/학교폭력|가정폭력|폭행|상해|개인정보|피해자 조사|불송치|피해자 절차|손해배상/.test(a));
const columnMarkup=columns.map(a=>a.replace(/(<a\b[^>]*\bhref=")([^"]+)(")/g,(_,x,h,z)=>x+esc(linkTo(h))+z)).join('');
write('/blog',page(site.label+' 법률 칼럼 | 로앤이',site.intro+' 관련 법률정보',domain+'/blog',intro('피해자 법률 칼럼',site.intro)+'<section class="media-list">'+columnMarkup+'<p><a class="archive-link" href="'+origin+'/centers/columns">본사 법률 칼럼 전체 보기 ↗</a></p></section>'));
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nDisallow: /\nSitemap: '+domain+'/sitemap.xml\n');
fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/cases','/blog'].map(u=>'<url><loc>'+esc(domain+u)+'</loc></url>').join('')+'</urlset>');
fs.writeFileSync(path.join(out,'404.html'),page('페이지를 찾을 수 없습니다 | 로앤이','페이지를 찾을 수 없습니다',domain+'/',intro('페이지를 찾을 수 없습니다','메인으로 이동해 주세요.')+'<section class="media-list"><a href="/">센터 홈페이지 ↗</a></section>'));
console.log(site.domain+': '+saved.length+' pages; '+cases.length+' public case records; preview noindex; no database or cron writes');
