import {withFeaturedPress} from './featured-press.mjs';
import {withHomepageCommunication} from './homepage-communication.mjs';
import {withHomepageLayout,withSuccessCaseLabels} from './homepage-layout.mjs';
import {withConsultationShortcuts} from './consultation-shortcuts.mjs';
import {enhancePractice} from './center-updates.mjs';
import {withLegalDirectory} from './legal-directory.mjs';
import { replaceOldLinks } from '../src/lib/retired-centers.mjs';
import { markDefenseLinks, removeVictimDefenseLinks } from '../src/lib/naver-sublinks.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {readingGuide} from './multisite-entities.mjs';
import {feedItem,buildFeed} from './center-feed.mjs';
import {enhanceSeo,siteDetails,plainText} from './multisite-seo.mjs';
import {withGeneralMobile} from './general-mobile.mjs';
import {assertCenterHomeSeo} from './center-home-seo.mjs';
import {nationwideMapUrl} from './nationwide-coverage.mjs';
const release=process.env.VERCEL_ENV==='production'&&process.env.ROHANDLEE_MULTISITE_RELEASE==='1';
const sites={hub:'lawfirmrohandlee.com',protect:'rohandlee-protect.com',finance:'rohandlee-finance.com',justice:'rohandlee-justice.com',general:'rohandlee-defense.com'};
const previous={hub:'rohandlee-homepage-3lnwi2dmb-yurimlees-projects-0690ba71.vercel.app',protect:'rohandlee-protect-qvxee4epj-yurimlees-projects-0690ba71.vercel.app',finance:'rohandlee-finance-nwyq68gsj-yurimlees-projects-0690ba71.vercel.app',justice:'rohandlee-justice-m6qgqdiu8-yurimlees-projects-0690ba71.vercel.app'};
const latest={protect:'rohandlee-protect-bhts1vxzk-yurimlees-projects-0690ba71.vercel.app',finance:'rohandlee-finance-hzapfuq60-yurimlees-projects-0690ba71.vercel.app',justice:'rohandlee-justice-gx5ritq2c-yurimlees-projects-0690ba71.vercel.app',general:'rohandlee-homepage-eh6rosjud-yurimlees-projects-0690ba71.vercel.app'};
const nativeProtectCases=new Set(Object.entries(JSON.parse(fs.readFileSync('src/data/protect-published-cases.json','utf8'))).filter(([,c])=>c.native).map(([slug])=>'/cases/'+slug));
const root='public/_rohandlee_release',manifest={},canonical={};
fs.rmSync(root,{recursive:true,force:true});fs.mkdirSync(root,{recursive:true});
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)])}
for(const [site,host] of Object.entries(sites)){
 execFileSync(process.execPath,['scripts/build-'+site+'-botanical-preview.mjs'],{stdio:'inherit'});
 const all=files('dist-botanical').filter(x=>x.endsWith('/index.html')&&!x.startsWith('dist-botanical/renewal/'));
 manifest[site]={};canonical[site]=[];const titles={}, feed=[];
 for(const f of all){
  const r=f.slice('dist-botanical'.length).replace(/\/index\.html$/,'')||'/';
  let html=fs.readFileSync(f,'utf8');
  const canonicalUrl=html.match(/<link\b(?=[^>]*rel=["']canonical["'])[^>]*href=["']([^"']+)["']/i)?.[1];
  // Only genuinely distinct pages are eligible. Keep full original cases
  // on their established URLs, and keep replicated profile/news pages out of satellite indexes.
  const own='https://'+host+(r==='/'?'/':r);
  const unique=(canonicalUrl===own||canonicalUrl===own.replace(/\/$/,'')) && (!/^\/(?:centers\/cases|cases)(?:\/|$)/.test(r)||(site==='hub'&&r==='/centers/cases')||(site==='protect'&&nativeProtectCases.has(r))) && (site==='hub'||!/^\/(?:lawyers|centers\/news|news)(?:\/|$)/.test(r)) && !/\/guide\//.test(r);
  html=html.replace(/<meta\b(?=[^>]*name=["']robots["'])[^>]*>/gi,'').replace('</head>','<meta name="robots" content="'+(release&&unique?'index,follow':'noindex,follow')+'"/></head>');
  if(release&&r==='/')html=html.replace('</head>',({"hub":["00322665746129a32390e46d1d7395cf3c0deca6","5995d5d81d20805936e25878f764b2917885455a"],"protect":["541977777719de3ef55a97027f70baa3882e9df4","d9fcc7552c1e1570d4c60973722e85d78bcd7f33"],"finance":["03d01c272741b1512a67a0169db3fd78ecffaf7c","6fbbfa9d9061acb91f50c881d89e76f24e006e83"],"justice":["1cd5ea67c8b3630bad738fdc47733963a8b67b92","da560d7599fd45c9c9568e075ce6a594aa45a9e1"],"general":["2fa561422fb4c4e0feb1f9114d897d5b72db384e","61c63b87fcbbbf07e0f6b0662c517405851c6312"]})[site].map(token=>'<meta name="naver-site-verification" content="'+token+'"/>').join('')+'</head>');
  // Keep the existing source content; review approval was provided by the representative attorney.
  html=html.replaceAll('공개 전 담당변호사 검토 예정','담당 변호사 검수 완료').replaceAll('담당 변호사 검토 예정','담당 변호사 검수 완료');
  for(const [key,domain] of [...Object.entries(previous),...Object.entries(latest)]){
    html=html.replaceAll('https://'+domain,release?'https://'+sites[key]:'/?_review='+key);
  }
  // Each site's inquiry goes to the shared existing consultation form.
  // Review links stay on the preview host; production links use the central hub.
  const inquiry=(release?'https://'+sites.hub:'')+'/consultation?source_center='+site+'#inquiry';
  html=html.replace(/(\bhref=["'])(?:https:\/\/lawfirmrohandlee\.com)?\/consultation(?:\?[^"'#]*)?(?:#[^"']*)?(["'])/gi, (_,a,b)=>a+inquiry+b);
  // Preview URLs above are root links. Remove trailing slash from query values.
  html=html.replace(/(\?_review=(?:hub|protect|finance|justice|general))\//g,'$1');
  if(release&&r==='/')html=html.replace('</head>','<meta name="msvalidate.01" content="A0ED0FC2A7C12594BB1D24ED91052900"/></head>');
  if(site!=='hub' && /^\/lawyers\/(?:lee-yurim|roh-chaeeun)$/.test(r)){
   html=html.replace(/<link\b(?=[^>]*rel=["']canonical["'])[^>]*>/gi,'<link rel="canonical" href="https://'+sites.hub+r+'"/>');
  }
  if(release&&r==='/'){
   const google={hub:'y8B4tXoCgV9DVJRsVV5PJAj0PiSnD2oe6etWwNUriUg',protect:'HzmgJVyZGBWDr4agwGmsF8kpGBG5hTVK9RTzqstgDmM',finance:'kE_JwVRco43rzEMq1G-g-196P_M15jlbLqUmwWKAvsM'}[site];
   if(google&&!html.includes(google))html=html.replace('</head>','<meta name="google-site-verification" content="'+google+'"/></head>');
  }
  if(release&&site!=='hub')html=html.replace(/href="(\/lawyers\/(?:lee-yurim|roh-chaeeun)|\/blog(?:[\/?][^"]*)?)"/g,'href="https://lawfirmrohandlee.com$1"');
  if(release)html=replaceOldLinks(html,'https://'+host);
  html=withLegalDirectory(html,r,site);
  html=enhancePractice(html,site,r);
  html=enhanceSeo(html,site,r,release);
  if(site==='general')html=withGeneralMobile(html);
  if(r==='/'){
   html=withFeaturedPress(html,site);
   html=withHomepageCommunication(html);
   html=withHomepageLayout(html,site);
  }
  html=withSuccessCaseLabels(html);
  html=withConsultationShortcuts(html);
  if(['protect','finance','justice'].includes(site))html=removeVictimDefenseLinks(html);
  else if(release&&site==='hub')html=markDefenseLinks(html);
  if(release&&unique){
   html=html.replace('</head>','<link rel="alternate" type="application/rss+xml" title="로앤이 '+siteDetails[site].label+' 법률정보" href="https://'+host+'/rss.xml"/></head>');
   if(site!=='hub'){
    const item=feedItem(html,own,plainText);
    if(item)feed.push(item);
   }
  }
  // Normalize only Justice metadata, after all head tags and JSON-LD have been generated.
  // Leave visible page content and every other center untouched.
  if(site==='justice'&&r!=='/')html=html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i,head=>head.replace(/기타\s*범죄\s*피해자?\s*(?:전담|전문)?\s*센터|종합\s*범죄\s*피해자\s*(?:전담|전문)\s*센터/g,'종합범죄피해자 전문센터'));
  if(r==='/')assertCenterHomeSeo(html,site);
  if(release&&site==='general'&&r==='/defense'&&!/<a\b[^>]*href=["'](?:https:\/\/rohandlee-defense\.com)?\/defense\/voice-phishing["'][^>]*>\s*<span>[^<]*<\/span>\s*<h3>보이스피싱 수거책·전달책<\/h3>/.test(html))throw Error('Missing active voice-phishing topic card');
  if(unique)titles[own]=(html.match(/<title>([^<]+)<\/title>/i)?.[1]||r).split(' | ')[0].replaceAll('&amp;','&');
  if(release&&r==='/'&&(!unique||!html.includes('naver-site-verification')||!html.includes('msvalidate.01')))throw Error('Invalid root SEO for '+site);
  if(release&&unique&&(/vercel\.app/.test(html)||/<meta[^>]+name="robots"[^>]*noindex/i.test(html)))throw Error('Preview metadata leaked at '+own);
  const dest=path.join(root,site,r==='/'?'':r.slice(1),'index.html');
  fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,html);
  manifest[site][r]='/'+dest.slice('public/'.length);
  if(unique)canonical[site].push(own);
 }
 // Key pages must remain self-canonical and eligible for the generated sitemap.
 const required={protect:['/','/cases/rape-victim-access-ban-injunction','/legal-information/sexual-assault-access-ban'],finance:['/','/legal-information/reading-room-fraud','/legal-information/investment-fraud','/legal-information/recovery'],justice:['/','/legal-information'],general:['/','/civil','/defense/customs-foreign-exchange']}[site]||[];
 for(const p of required)if(!manifest[site][p]||!canonical[site].includes('https://'+host+p))throw Error('SEO target missing from canonical sitemap: '+site+p);
 if(release&&site!=='hub')fs.writeFileSync(path.join(root,site,'rss.xml'),buildFeed(siteDetails[site],feed));
 const mapSitemap=site==='hub';
 const sitemap='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'+(mapSitemap?' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"':'')+'>'+canonical[site].map(u=>'<url><loc>'+u+'</loc>'+(mapSitemap&&u==='https://'+host+'/'?'<image:image><image:loc>'+nationwideMapUrl+'</image:loc></image:image>':'')+'</url>').join('')+'</urlset>';
 fs.writeFileSync(path.join(root,site,'sitemap.xml'),sitemap);
 fs.writeFileSync(path.join(root,site,'llms.txt'),release?readingGuide(site,siteDetails,canonical[site],titles):'# Preview\n');
 fs.writeFileSync(path.join(root,site,'robots.txt'),release?'User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\nDisallow: /_rohandlee_release/\nSitemap: https://'+host+'/sitemap.xml\n'+(site==='hub'?'Sitemap: https://'+host+'/sitemap-centers.xml\nSitemap: https://'+host+'/sitemap-images.xml\n':''):'User-agent: *\nDisallow: /\n');
 console.log(site,Object.keys(manifest[site]).length,'routes;',canonical[site].length,'canonical sitemap entries');
}
fs.writeFileSync('src/data/multisite-release-routes.json',JSON.stringify(manifest,null,2));
fs.writeFileSync('src/data/multisite-indexable.json',JSON.stringify(canonical,null,2));
fs.rmSync('dist-botanical',{recursive:true,force:true});
