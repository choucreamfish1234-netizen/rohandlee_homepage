export function redesignRoot(html,key,site,origin){
 const protect=key==='protect',portrait='/renewal/assets/portraits/'+(protect?'lee-yurim':'roh-chaeeun')+'.webp';
 const title=protect?'성범죄·관계폭력<br>피해자 전문센터':'금융·재산범죄<br>피해자 전문센터';
 const subtitle=protect?'고소부터 회복까지, 당신의 편에서.':'고소부터 피해금 회수까지, 함께.';
 const desc=protect?'성폭력·불법촬영·스토킹·교제폭력 사건의 증거 확보, 고소대리, 피해자 보호와 손해배상까지.':'투자사기·보이스피싱·전세사기·횡령·배임 사건의 형사 고소와 재산 회복을 함께 검토합니다.';
 const s=[...html.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(m=>m[0]);
 const by=id=>s.find(x=>x.match(/^<section[^>]*>/)?.[0].includes('id="'+id+'"'))||'';
 const hero='<section class="ind-hero"><div class="ind-hero-copy"><p class="ind-brandline">ROH &amp; LEE '+(protect?'PROTECT':'FINANCE')+'</p><h1>'+title+'</h1><p class="ind-hero-lead">'+subtitle+'</p><p class="ind-hero-desc">'+desc+'</p><div class="ind-hero-actions"><a class="ind-primary" href="'+origin+'/consultation">대표변호사 상담 예약 <span>↗</span></a><a class="ind-secondary" href="#cases">실제 수행 사례 보기 ↓</a></div><p class="ind-hero-foot">국내 최초의 종합 피해자 전문 로펌에서 출발한 로앤이</p></div><figure class="ind-portrait"><img src="'+portrait+'" alt="'+site.lawyer+' 대표변호사" width="'+(protect?'1024':'1105')+'" height="'+(protect?'1536':'1423')+'" fetchpriority="high" decoding="async"><figcaption><span>센터 대표변호사</span><a href="/lawyer"><strong>'+site.lawyer+'</strong> <span>프로필 ↗</span></a></figcaption></figure></section>';
 const shortcuts='<div class="ind-shortcuts" aria-label="주요 메뉴"><a href="#'+(protect?'victim-types':'issues')+'"><b>피해 유형별 업무분야</b><span>↘</span></a><a href="/cases"><b>실제 수행 사례</b><span>↗</span></a><a href="/procedures"><b>고소·피해자 절차 안내</b><span>↗</span></a><a href="/lawyer"><b>대표변호사 소개</b><span>↗</span></a></div>';
 const specialty=by('victim-specialty').replace('class="rich-section"','class="rich-section ind-specialty"');
 const support=by('support-cards');
 const supportLinks=support?[...support.matchAll(/<a class="botanical-card" href="([^"]+)">[\s\S]*?<img[^>]*alt="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)].map(m=>'<a href="'+m[1]+'"><strong>'+m[2].split(' — ')[0]+'</strong><span>자세히 보기 ↗</span></a>').join(''):'';
 const supportSection=supportLinks?'<section class="ind-support" id="support-cards"><h2>피해자 지원 안내</h2><div>'+supportLinks+'</div></section>':'';
 const relation=s.find(x=>x.includes('<h2>관계폭력 피해자 법률지원</h2>'))||'';
 const press=by('victim-press').replace('class="rich-section"','class="rich-section ind-press"').replace('<div class="rich-heading">','<div class="rich-heading"><div class="ind-press-photo"><img src="/renewal/assets/partners-cutout.png" alt="로앤이 이유림·노채은 대표변호사" loading="lazy" width="1254" height="1254"></div>');
 const extra=s.find(x=>x.startsWith('<section class="source-guide"'))||'';
 const cross=html.match(/<aside class="cross-reference">[\s\S]*?<\/aside>/)?.[0]||'';
 const main=hero+shortcuts+specialty+(protect?by('victim-types')+by('issues')+relation:by('issues'))+by('cases')+supportSection+by('victim-guides')+by('case-guides')+by('faq')+press+extra+cross+by('contact');
 return html.replace(/<main>[\s\S]*?<\/main>/,'<main class="ind-home">'+main+'</main>');
}
export function improveShell(html,home=false){
 return html.replace(/<body(?:\s+class="([^"]*)")?([^>]*)>/,(_,cls='',other)=>'<body class="'+cls+' center-independent'+(home?' ind-root':'')+'"'+other+'>').replace('</head>','<link rel="stylesheet" href="/renewal/independent-design.css"/><script defer src="/renewal/independent-design.js"></script></head>');
}
