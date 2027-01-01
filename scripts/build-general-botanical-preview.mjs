import {criminalPractices as basePractices} from './general-criminal-practices.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const out='dist-botanical', brand='법률사무소 로앤이', live='https://lawfirmrohandlee.com', domain='https://rohandlee-defense.com', booking='https://www.latpeed.com/products/vy4Pu', inquiry=live+'/consultation#inquiry', kakao='https://pf.kakao.com/_YxgWxcn/chat', victim='https://rohandlee-homepage-3lnwi2dmb-yurimlees-projects-0690ba71.vercel.app/';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const strip=s=>s.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').trim();

const voiceGuide = {
 path:'/defense/voice-phishing', name:'보이스피싱 수거책·전달책',
 summary:'피의자·경찰조사 대응｜현금을 받거나 인출해 전달한 경위와 당시 주고받은 지시를 살펴봐요.',
 title:'보이스피싱 수거책·전달책 변호사 | 인천·부천 형사 대응 · 법률사무소 로앤이',
 description:'보이스피싱 현금수거책·인출책·전달책 혐의로 경찰조사·구공판·영장실질심사를 앞둔 분들을 위한 형사 대응 안내. 인천·부천 여성 형사변호사 직접 상담.',
 lead:'현금수거책·인출책·전달책으로 조사받게 됐다면, 처음 제안받은 업무와 현장에서 실제로 한 일을 날짜별로 나눠 보세요.',
 heading:'첫 연락부터 마지막 전달까지, 언제 무엇을 알았나요?',
 answer:'구인 공고에는 서류 배송이라고 쓰여 있었는데 현장에서 현금을 받으라고 했다면, 그 지시가 바뀐 시점이 중요해요. 이유를 물은 대화, 상대의 설명, 그 뒤에 한 행동을 순서대로 보존하세요.',
 sections:[
 ['아르바이트로 알았다는 설명과 미필적 고의','사기에 가담할 가능성을 인식하고도 이를 받아들였는지가 쟁점이에요. 나중에 돌아보면 이상했다는 사정만으로 당시 인식과 용인을 단정할 수는 없어요. 보수와 업무 난이도, 다른 회사 직원을 사칭하라는 지시, 은행의 경고를 들은 시점, 그 뒤에도 전달을 계속했는지 등을 거래별로 살펴봐요.'],
 ['대출이나 취업을 미끼로 속았다면','대출 실행을 위해 거래 실적이 필요하다는 설명을 들었다면 본인이 먼저 송금한 돈부터 확인하세요. 취업 제안이었다면 구인 공고 원본과 면접 기록, 근로계약서, 업무 지시가 이어지는 대화를 함께 보관해요. 수수료를 받지 않았다면 약정한 지급일 전후의 거래 내역과 지급을 문의한 메시지도 남겨 두세요.'],
 ['경찰 첫 조사와 디지털포렌식','출석 요청을 한 부서와 혐의, 조사 대상 날짜를 확인해요. 현금을 받은 사람, 인출한 계좌, 전달한 장소를 구분하고 기억이 흐린 부분은 추측하지 마세요. 휴대전화를 초기화하거나 대화를 지우지 말고 원본을 보존하세요. 임의제출 요청인지 영장 집행인지 확인한 뒤 전자정보 선별 범위와 참여 절차를 변호사와 검토해요.'],
 ['구속영장실질심사를 앞둔 가족이 할 일','영장 청구 사유와 심문 일정을 먼저 확인하세요. 실제 거주 자료, 재직·부양 자료, 조사에 응한 기록을 준비하고 압수된 기기와 남아 있는 자료를 구분해요. 관계자에게 연락해 진술을 맞추려 하지 마세요.'],
 ['구공판 통지 이후와 보석 청구','구공판은 정식 재판을 청구했다는 뜻이에요. 공소장에 적힌 일시별로 참여 여부, 금액, 지시 내용을 대조합니다. 기소 후 구속된 피고인은 보석 청구를 검토할 수 있어요. 주거와 출석 계획, 접촉 제한 등 실제 지킬 수 있는 조건을 준비해요.'],
 ['항소심에서는 무엇이 달라지나요?','선고 직후 항소 기한부터 확인하세요. 판결문에서 고의를 인정한 근거와 형을 정한 사정을 나누고, 대화의 앞뒤 맥락이 누락됐는지와 선고 후 새로 이루어진 피해 회복을 각각 정리해요.'],
 ['피해 회복·합의와 형사공탁','여러 거래가 있다면 각 피해액과 이미 반환된 금액을 구분하세요. 상대방의 연락 의사를 존중하고 반복해서 직접 연락하지 마세요. 합의서에는 지급액과 지급일, 민사상 정산 범위를 확인해요. 형사공탁은 적용 요건과 절차를 따로 확인해야 하며 상대방의 합의나 처벌불원 의사를 대신하지 않아요.']
 ],
 checklist:['공고 주소와 캡처, 면접·대출 상담 메시지 전체','날짜별 수령·인출·전달 금액, 영수증, 이동 기록','본인의 선행 송금 내역, 보수 약정과 실제 입금 기록, 출석 통지'],
 faq:[['초범도 실형을 선고받을 수 있나요?','네. 초범이라는 사정만으로 실형 가능성이 사라지지는 않아요. 유죄가 인정되는 경우 역할과 가담 기간, 피해 규모와 회복 정도 등을 함께 살펴봐요.'],['첫 경찰조사 전 무엇을 가져가야 하나요?','출석 안내와 구인 공고, 처음부터 이어지는 대화 원본, 거래 내역을 챙기세요. 각 전달 건 옆에 그때 받은 설명을 한 줄씩 적으면 상담에 도움이 돼요.'],['상담한 변호사가 직접 진행하나요?','로앤이는 대표변호사가 직접 상담하고 담당 변호사가 사건을 진행해요. 선임 전 조사 동석과 재판 출석을 포함한 담당 범위를 확인하실 수 있어요.']],
 guides:[['경찰 출석요구서와 첫 조사','d01-police-summons-first-steps'],['조사 전 변호사 상담 준비','d01-lawyer-before-police-interview']],
 sources:[['대법원 판례 · 미필적 고의의 의미','https://www.law.go.kr/LSW/precInfoP.do?precSeq=102733'],['형사소송법 제94조 · 보석의 청구','https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029126593'],['공탁법 제5조의2 · 형사공탁의 특례','https://www.law.go.kr/법령/공탁법/제5조의2']]
};
const criminalPractices=basePractices.map(p=>p.path!=='/defense/customs-foreign-exchange'?p:{
 ...p,
 title:'인천·부천 관세·외국환범죄 변호사 | 세관조사·외화 미신고 대응 · 법률사무소 로앤이',
 description:'인천공항·인천항 세관조사, 외화 미신고, 외국환거래법 위반, 관세법 위반·환치기 사건 초기 대응 안내. 인천·부천 법률사무소 로앤이 직접 상담.',
 heading:'인천공항·인천항 세관조사와 외화 미신고 대응',
 sections:[
 ['출국·입국 때 외화 미신고로 적발됐다면','인천공항이나 인천항에서 확인받은 통화별 금액과 수표 등 지급수단의 종류를 적어 두세요. 입국인지 출국인지, 거주자 구분과 휴대 목적에 따라 신고·확인 절차가 달라질 수 있어요. 환전 영수증과 출금 기록, 항공권이나 승선권으로 자금 출처와 이동 일정을 연결해요.'],
 ['돈을 세관에 두고 왔다면','먼저 받은 서류에서 일시 보관인지 형사절차상 압수인지 확인하세요. 압수라면 압수목록에 적힌 통화·수량과 실제 금액을 대조하고 차이가 있으면 즉시 기록하세요. 담당 부서와 사건번호를 확인한 뒤 소유관계 자료를 바탕으로 환부·가환부 신청 가능성을 검토해요.'],
 ['세관 범칙조사 전 경위서 작성','참고인으로 연락받았더라도 본인의 거래에 관한 질문이 이어지면 현재 조사 신분과 혐의부터 확인하세요. 직접 본 사실과 거래처에서 들은 설명을 나누고, 기억나지 않는 환율이나 거래일은 원자료를 확인한 뒤 기재하세요. 피의자 조사에서는 진술거부권과 변호인 참여 안내를 확인하고 서명 전 조서의 잘못된 부분은 정정을 요청하세요.'],
 ['해외송금·차명계좌와 미신고 자본거래','계약 당사자와 계좌 명의인, 실제 돈을 받는 사람이 다르면 그 이유를 계약서와 송금증에 표시하세요. 해외 대여금이나 지분 투자라면 자본거래 신고 대상과 예외를 먼저 확인하고, 제3자 지급 등 결제 방식에 관한 신고 문제는 별도로 살펴봐요.'],
 ...p.sections,
 ['인천공항 외화 미신고: 환부 상담 전 준비','세관에서 받은 보관증·압수목록 등 서류와 금액, 환전 영수증, 출금 내역 및 출입국 일정을 한곳에 모으세요. 돈의 반환을 요청하는 절차는 해당 조치의 성격에 따라 달라질 수 있으므로 받은 서류를 먼저 확인해요.'],
 ['해외직구 물품 재판매로 세관조사를 받는다면','주문 내역, 통관 신고 자료, 결제 금액과 판매 내역을 물품별로 정리하세요. 개인 사용 목적 구매인지 판매 목적 거래인지에 관한 실제 경위와 수량, 반복 거래 여부를 확인할 자료도 준비해요.'],
 ['가상자산 환치기 의심 조사: 거래 흐름 정리','거래소 입출금 내역, 지갑 주소와 거래 해시, 원화 및 외화 송금 내역, 거래 상대방과의 대화 기록을 보존하세요. 각 거래의 목적과 당사자 관계를 확인한 뒤 적용 법령과 신고 여부를 검토해요.'],
 ['인천·부천에서 관세·외국환 사건을 상담할 때','인천공항세관 등 통지서에 표시된 기관명과 사건번호를 알려 주세요. 로앤이는 부천에 있는 인천지방변호사회 소속 법률사무소입니다. 인천지방법원 본원 또는 부천지원 등 실제 담당 법원은 사건별로 확인해요. 부천지원·인천지방검찰청 부천지청 관할 지역에 거주하더라도 조사 기관과 재판 장소가 같다고 단정할 수 없어요.']],
 faq:[['외화 미신고 세관조사에는 어떤 서류가 필요한가요?','세관이 교부한 서류, 출입국 일정, 환전증과 출금 내역을 준비하세요. 다른 사람의 돈이라면 맡긴 이유와 반환 약정을 확인할 대화도 필요해요.'],['경위서를 이미 제출했다면 어떻게 하나요?','제출한 내용과 거래 기록을 대조하세요. 차이가 있다면 어느 문장이 왜 다른지, 이를 확인할 자료가 무엇인지 정리해 보충 설명 방법을 검토해요.'],['직구 물품을 개인 사용 목적으로 구매했다가 판매했다면 어떤 자료를 가져가야 하나요?','구매 시점과 사용 여부, 통관 기록, 판매 게시물과 대금 수령 내역을 준비하세요. 거래 경위를 사실대로 정리하고 사건별로 검토해요.'],['가상자산 환치기 의심으로 세관 연락을 받았는데 무엇을 준비하나요?','거래소 거래내역과 입출금 내역, 송금증과 거래 목적을 확인할 자료를 보존하세요.'],...p.faq],
 sources:[...p.sources,['관세청 · 출입국시 외환신고제도','https://www.customs.go.kr/kcs/cm/cntnts/cntntsView.do?cntntsId=5124&mi=10369'],['관세청 · 환전영업자 불법행위 유의 및 법령 준수사항 안내','https://www.customs.go.kr/kcs/na/ntt/selectNttInfo.do?mi=10316&nttSn=10088394&nttSnUrl=search'],['관세청 · 불법외환거래 유형','https://www.customs.go.kr/kcs/ad/cntnts/cntntsView.do?cntntsId=868&mi=3110'],['외국환거래법 제18조 · 자본거래 신고','https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031738085']]
});
criminalPractices.splice(4,0,voiceGuide);

const centers=[
{key:'civil',url:'/civil',name:'민사·부동산',tag:'계약과 일상의 분쟁',desc:'계약서부터 손해배상, 부동산·임대차 문제까지 분쟁의 쟁점을 정리하고 해결 방법을 함께 찾아요.',color:'#e7eee3',photo:'lounge',topics:[
['/civil/contract','계약분쟁·계약서 검토','계약서, 합의 내용, 이행 경과와 거래 내역을 함께 검토해요.'],
['/civil/damages','손해배상·부당이득','손해가 발생한 경위, 입증할 자료와 청구 범위를 함께 정리해요.'],
['/civil/real-estate','부동산·임대차','임대차계약서, 보증금, 계약 종료와 관련한 자료부터 살펴봐요.'],
['/civil/loan-deposit','대여금·보증금 반환','돈이 오간 경위와 반환 약정, 연락 기록을 확인해요.'],
['/civil/eviction','건물인도·명도소송','임대차 종료와 실제 점유자, 점유이전금지가처분을 검토해요.'],
['/civil/construction','공사·하자 분쟁','계약 범위와 공사 대금, 하자 관련 자료를 정리해요.']]},
{key:'family',url:'/family',name:'이혼·가사·상속',tag:'관계의 변화와 새로운 시작',desc:'이혼, 재산분할, 자녀와 상속에 관한 복잡한 문제를 차분히 정리하고 앞으로의 일상을 준비해요.',color:'#f1e7dc',photo:'consultation',topics:[
['/civil/divorce','협의·재판이혼','혼인 경과, 현재 갈등과 앞으로 원하는 해결 방향을 상담해요.'],
['/civil/property-division','재산분할·위자료','부부 재산, 채무, 혼인 중 기여와 관련 자료를 검토해요.'],
['/civil/parenting','양육권·양육비','자녀의 현재 생활, 돌봄 상황과 양육에 관한 의견을 살펴봐요.'],
['/civil/inheritance','상속·상속재산 분쟁','가족관계, 상속재산과 채무, 유언 등 관련 자료부터 정리해요.']]},
{key:'collection',url:'/collection',name:'채권추심·강제집행',tag:'받아야 할 돈의 실질적인 회수',desc:'대여금·미수금부터 재산 보전 및 집행까지, 판결뿐 아니라 실제 회수 가능성도 함께 살펴봐요.',color:'#e4ece0',photo:'botanical',topics:[
['/collection/personal-loan','개인 대여금·미수금','차용증, 송금 내역, 변제 약속과 채무자 연락 기록을 확인해요.'],
['/collection/b2b','기업 미수금','계약서, 세금계산서, 납품 내역을 검토해요.'],
['/collection/construction','공사대금','공사계약과 기성금, 미지급 공사대금을 확인해요.'],
['/collection/fraud-recovery','사기 피해금 환수','피해금 회수에 필요한 거래 자료와 집행 가능성을 검토해요.'],
['/collection/crypto-recovery','가상자산 추심','가상자산 거래 자료와 회수 가능성을 검토해요.'],
['/collection/alimony','미지급 양육비','양육비 지급 약정과 미지급 내역을 확인해요.'],
['/collection/process','가압류·강제집행','채권의 근거와 기존 결정·판결, 확인된 재산 정보를 살펴봐요.'],
['/collection/wage','임금·퇴직금','근로계약과 급여명세, 퇴직 경위 및 지급 내역을 정리해요.']]},
{key:'crypto',url:'/crypto',name:'가상자산',tag:'디지털 자산과 새로운 거래의 분쟁',desc:'코인·NFT·거래소 분쟁에서 거래 기록과 계약 구조를 살펴보고 자산 보호 및 반환 가능성을 검토해요.',color:'#e9e8d8',photo:'lounge',topics:[
['/crypto/listing','코인 투자·상장 약정','투자 당시 설명, 상장 관련 약정과 송금 기록을 함께 살펴봐요.'],
['/crypto/exchange-dispute','거래소·출금 분쟁','거래소 공지, 계정 기록, 입출금 내역과 고객지원 답변을 확인해요.'],
['/crypto/defi','NFT·DeFi 거래분쟁','프로젝트 약정 및 공개 자료, 지갑 주소와 거래 기록을 정리해요.'],
['/collection/crypto-recovery','가상자산 반환·회수','거래 기록과 상대방 정보, 회수에 필요한 자료를 검토해요.']]},
{
 key:'defense', url:'/defense', name:'일반형사', tag:'경찰·세관에서 연락을 받았다면',
 desc:'음주운전, 마약, 도박, 관세·외국환, 보이스피싱 수거책·전달책 사건을 상담해요. 인천·부천 여성 형사변호사와 함께 첫 조사에 필요한 자료를 준비해요.',
 color:'#dce7dd', photo:'consultation',
 topics:criminalPractices.map(p=>[p.path,p.name,p.summary]),
 // Preserve existing guide URLs without presenting them as primary services.
 guides:[
['/defense/warrant','영장실질심사·구속 대응','영장 관련 통지, 현재 수사 단계와 가족이 확보한 자료를 확인해요.'],
['/defense/visit','구치소·유치장 접견','수용 장소와 사건 진행 단계 등 확인 가능한 정보를 바탕으로 접견 상담을 진행해요.'],
['/defense/detention-review','구속적부심·보석 검토','구속 여부와 기소 단계, 사건 진행 기록을 토대로 가능한 절차를 살펴봐요.'],
['/defense/assault','정당방위·억울한 형사입건','당시 상황과 진술, 영상·대화 등 보존된 자료를 토대로 사실관계를 검토해요.']]
}
];
const asTopic=(c,[url,title,desc])=>({c,url,title,desc});
const allTopics=centers.flatMap(c=>c.topics.map(t=>asTopic(c,t)));
const defense=centers.find(c=>c.key==='defense');
const existingGuides=defense.guides.map(t=>asTopic(defense,t));
const practiceByPath=new Map(criminalPractices.map(p=>[p.path,p]));
const centerHeading=c=>c.key==='defense'?'일반형사센터':c.name+' 전문센터';
const contactButtons='<div class="bp-hero-actions"><a class="bp-cta" href="'+inquiry+'">무료 비밀 상담 신청 ↗</a><a class="bp-booking-link" href="'+booking+'" target="_blank" rel="noopener noreferrer">전화 및 방문상담 예약하기 ↗</a></div>';
const section=(id,heading,desc,inside,action='')=>'<section class="bp-section general-section" id="'+id+'"><div class="bp-wrap"><div class="bp-heading"><div><h2>'+heading+'</h2>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+action+'</div>'+inside+'</div></section>';
const link=(url,label)=>'<a href="'+esc(url)+'">'+esc(label)+' ↗</a>';
const nav='<header class="bp-header"><a class="brand" href="/"><img alt="법률사무소 로앤이" width="453" height="95" src="/renewal/assets/logo.svg"/></a><button class="bp-menu-button" aria-controls="bp-navigation" aria-expanded="false" type="button">메뉴 <span aria-hidden="true">☷</span></button><button type="button" class="bp-overlay" aria-label="메뉴 닫기" tabindex="-1"></button><nav id="bp-navigation" class="bp-nav" aria-label="주 메뉴"><button type="button" class="bp-menu-close">로앤이 민·형사 종합법률센터 <span aria-hidden="true">✕</span></button><a href="/#bp-about">로앤이 소개</a><details><summary>전문센터</summary><div class="bp-submenu">'+centers.map(c=>link(c.url,c.name+'센터')+(c===defense?link(voiceGuide.path,voiceGuide.name):'')).join('')+'</div></details><a href="/#bp-lawyers">변호사 소개</a><a href="/legal-information">법률정보</a><a href="/cases">실제 수행 사례</a><a href="/news">뉴스·칼럼</a><a class="bp-nav-cta" href="'+inquiry+'">무료 비밀 상담 신청 ↗</a><a class="bp-nav-phone" href="tel:0322078788">032-207-8788</a></nav></header>';
const footer='<footer class="general-footer"><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" width="453" src="/renewal/assets/logo.svg"/></a><p>대표변호사 이유림 · 노채은<br/>사업자등록번호 164-53-00955<br/>경기도 부천시 부일로205번길 54, 205호<br/><a href="tel:0322078788">032-207-8788</a> · © ROH &amp; LEE.</p><p>'+link('/#bp-lawyers','변호사 소개')+' · '+link(live+'/directions','오시는 길')+' · '+link(live+'/privacy','개인정보처리방침')+' · '+link(live+'/terms','이용약관')+'</p><p>'+link(victim,'법률사무소 로앤이 홈페이지')+'</p></footer>';
const org={'@type':'LegalService','@id':domain+'/#legalservice',name:brand,url:domain,telephone:'032-207-8788',address:{'@type':'PostalAddress',streetAddress:'부일로205번길 54, 205호',addressLocality:'부천시',addressRegion:'경기도',addressCountry:'KR'},areaServed:{'@type':'Country',name:'대한민국'}};
function page(url,title,desc,main,extra=[]){let canonical=domain+(url==='/'?'/':url);let schema={'@context':'https://schema.org','@graph':[org,{'@type':'WebSite','@id':domain+'/#website',name:'로앤이 민·형사 종합법률센터',url:domain+'/',publisher:{'@id':org['@id']}},{'@type':'WebPage','@id':canonical+'#webpage',name:title,description:desc,url:canonical,isPartOf:{'@id':domain+'/#website'},inLanguage:'ko-KR'},...extra]};return '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"/><meta name="robots" content="noindex,nofollow"/><link rel="canonical" href="'+canonical+'"/><meta property="og:type" content="website"/><meta property="og:site_name" content="로앤이 민·형사 종합법률센터"/><meta property="og:title" content="'+esc(title)+'"/><meta property="og:description" content="'+esc(desc)+'"/><meta property="og:url" content="'+canonical+'"/><meta property="og:image" content="'+domain+'/renewal/assets/office/lounge.webp"/><meta name="twitter:card" content="summary_large_image"/><link rel="stylesheet" href="/renewal/style.css"/><link rel="stylesheet" href="/renewal/victim-second-home.css"/><link rel="stylesheet" href="/renewal/client-voices.css"/><link rel="stylesheet" href="/renewal/botanical-preview.css"/><link rel="stylesheet" href="/renewal/botanical-hub.css"/><link rel="stylesheet" href="/renewal/botanical-general.css"/><script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script></head><body class="botanical-preview hub-preview general-preview">'+nav+'<main>'+main+'</main>'+footer+'<a class="renewal-kakao" href="'+kakao+'" target="_blank" rel="noopener noreferrer" aria-label="기타 문의 카카오톡"><span class="renewal-kakao-label">기타 문의</span><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path fill="currentColor" d="M14 4C8.477 4 4 7.477 4 11.667c0 2.7 1.737 5.067 4.36 6.433-.14.507-.9 3.267-.933 3.5 0 0-.02.167.087.233 0 0 .107.067.233.033.307-.043 3.56-2.327 4.12-2.733.7.1 1.413.2 2.133.2 5.523 0 10-3.477 10-7.667S19.523 4 14 4z"/></svg></a><script defer src="/renewal/botanical-hub.js"></script><script defer src="/renewal/botanical-general.js"></script></body></html>'}
const contact='<section class="contact general-contact" id="contact"><h2>지금 필요한 해결 방법을 함께 찾아요.</h2><p>대표변호사와 직접 상담하고, 사건의 시작부터 마무리까지 함께해요.</p>'+contactButtons+'</section>';
function hero(){return '<section class="bp-hero hub-hero general-hero" id="bp-about"><div class="bp-hero-copy"><p class="bp-hero-kicker">법률사무소 로앤이 · 민·형사 종합법률센터</p><h1>로앤이 민·형사<span>종합법률센터</span></h1><p class="bp-hero-lead">당신의 권리와 재산, 끝까지 함께 지켜요.</p><p>민사·부동산, 이혼·가사·상속, 채권추심, 가상자산, 일반형사까지. 지금 필요한 법률 대응을 로앤이와 함께 준비해요.</p><div class="bp-hero-promise"><strong>대표변호사 상담 후 담당자가 바뀌지 않아요.</strong><span>대표·파트너변호사가 직접 사건을 진행해요.</span></div>'+contactButtons+'</div><figure class="bp-duo"><img src="/renewal/assets/partners-cutout.png" alt="로앤이 이유림·노채은 대표변호사" fetchpriority="high"/><figcaption>대표변호사<strong>이유림 · 노채은</strong>'+link('/#bp-lawyers','변호사 소개')+'</figcaption></figure></section>'}
function directory(){return section('subcenters','지금 필요한 법률 대응을 찾아보세요.','다섯 개의 전문센터에서 사건의 성격에 맞는 해결 방법을 함께 검토해요.','<div class="general-center-grid">'+centers.map(c=>'<article class="hub-center-card general-center-card" style="--center-photo:url(/renewal/assets/office/'+c.photo+'.webp);--center-color:'+c.color+'"><a class="hub-center-main" href="'+c.url+'"><p class="hub-center-lead">'+c.tag+'</p><h3>'+(c.key==='defense'?centerHeading(c):c.name+'<span>전문센터</span>')+'</h3><p class="hub-center-description">'+c.desc+'</p><ul>'+c.topics.slice(0,4).map(t=>'<li>'+t[1]+'</li>').join('')+'</ul><span class="hub-center-cta">센터 자세히 보기 <span aria-hidden="true">↗</span></span></a>'+(c===defense?'<a href="'+voiceGuide.path+'" style="display:block;position:relative;z-index:2;padding:14px 20px;line-height:1.6;word-break:keep-all;color:#21472e;background:#edf3e9">보이스피싱 수거책·전달책 ↗<br><small>피의자·경찰조사 대응</small></a>':'')+'</article>').join('')+'</div><aside class="general-victim-link"><div><strong>범죄 피해로 도움을 찾고 계신가요?</strong><p>성범죄·관계폭력, 금융·재산범죄, 종합범죄 피해자 전문센터에서 별도로 안내해요.</p></div>'+link(victim,'피해자 전문 홈페이지')+'</aside>')}
const people=[['lee-yurim','이유림','대표변호사',['서울지방변호사회 국선변호사','부천오정경찰서 집시자문위원회 위원','인천가정법원 양성평등심의위원회 위원','충북대학교 법학전문대학원 전문석사']],['roh-chaeeun','노채은','대표변호사',['부천도시공사 인사위원','인천지방법원 부천지원 마을변호사','한국소비자원 소송지원 변호사','경북대학교 법학전문대학원 전문석사']],['kim-jueun','김주은','파트너변호사',['법률사무소 로앤이 파트너변호사']]];
function lawyers(){return section('bp-lawyers','로앤이의 변호사를 소개해요.','','<aside class="bp-counsel-promise"><div><p class="bp-counsel-lead">대표변호사 상담 후</p><h3>담당자가 바뀌지 않아요.</h3></div><p class="bp-counsel-detail">로앤이의 모든 사건은 <strong>대표변호사·파트너변호사가 직접 진행해요.</strong></p></aside><div class="bp-people">'+people.map(([id,n,role,career])=>'<article class="bp-person">'+(fs.existsSync('public/renewal/assets/portraits/'+id+'.webp')?'<div class="bp-person-photo"><img src="/renewal/assets/portraits/'+id+'.webp" alt="'+n+' 변호사" loading="lazy"/></div>':'')+'<div class="bp-person-body"><p class="bp-person-role">'+role+'</p><h3>'+n+'</h3><ul>'+career.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+link('/lawyers/'+id,'전체 이력 보기')+'</div></article>').join('')+'</div>')}
const old=fs.readFileSync('public/renewal/pages/centers/index.html','utf8');
const rail=(id,title,items)=>'<div class="bp-review-carousel" data-review-carousel><div class="bp-conversation-heading"><h3>'+title+'</h3><div class="bp-review-nav"><button type="button" data-review-prev aria-controls="'+id+'" aria-label="이전">←</button><button type="button" data-review-next aria-controls="'+id+'" aria-label="다음">→</button></div></div><div class="bp-review-track" id="'+id+'" tabindex="0" role="region" aria-label="'+title+'">'+items.join('')+'</div><div class="bp-review-foot"><span>좌우로 넘겨보세요</span><span data-review-status aria-live="polite">1 / '+items.length+'</span></div></div>';
function communication(){let chats=[...old.matchAll(/<li class="voice-card">([\s\S]*?)<\/li>/g)].map(m=>'<article class="bp-real-conversation">'+m[1].replace(/<div class="voice-card-top">[\s\S]*?<\/div>/,'')+'</article>');let reviews=[...old.matchAll(/<li class="lawtalk-card">([\s\S]*?)<\/li>/g)].map(m=>'<article class="bp-lawtalk-review">'+m[1]+'</article>');return '<section class="bp-section bp-communication" id="bp-communication"><div class="bp-wrap"><div class="bp-heading"><div><h2>사건을 맡긴 뒤에도, 직접 소통해요.</h2><p>진행 상황과 필요한 자료를 함께 확인해요.</p></div></div><div class="bp-communication-grid"><article class="bp-contact-card"><span class="bp-contact-icon">☎</span><h3>담당 변호사 휴대폰 번호 안내</h3><p>선임 후 담당 변호사의 휴대폰 번호를 안내해 드려요.</p></article><article class="bp-contact-card"><span class="bp-contact-icon">24h</span><h3>카카오톡 단체방 · 24시간 응답</h3><p>선임 후 단체방을 개설해 사건 진행 상황과 필요한 안내를 공유해요. 재판·수사 일정에 따라 답변 시점은 달라질 수 있어요.</p></article></div>'+rail('bp-chat-rail','로앤이 의뢰인과 실제로 나눈 대화',chats)+rail('bp-lawtalk-rail','공개 로톡 상담 후기',reviews)+'<p class="bp-communication-note">기존 홈페이지에 공개된 로앤이 전체 의뢰인 후기 일부이며, 피해자 사건 상담 후기도 포함돼요. 개별 경험은 사건 결과를 보장하지 않아요.</p></div></section>'}
const pressRaw=fs.readFileSync('public/renewal/pages/centers/news/index.html','utf8');
const press=[...pressRaw.matchAll(/<article class="media-entry">([\s\S]*?)<\/article>/g)].map(m=>{const b=m[1],a=b.match(/<h2><a href="([^"]+)"[^>]*>([\s\S]*?)<\/a><\/h2>/),date=b.match(/<time datetime="([^"]+)"/)?.[1],media=strip(b.match(/<div class="media-meta">[\s\S]*?<span>([\s\S]*?)<\/span>/)?.[1]||'');return a&&date?{url:a[1].replaceAll('&amp;','&'),title:strip(a[2]),date,media,summary:strip(b.match(/<p>([\s\S]*?)<\/p>/)?.[1]||'')}:null}).filter(x=>x&&/AI 번역|바이브 코딩|바이브코딩|AI 앱 개발|정당방위|사기 피해금 회수|법.*사람/.test(x.title));
for(const n of press)n.path='/news/'+n.date+'-'+createHash('sha256').update(n.url).digest('hex').slice(0,8);
const pressCards=list=>'<div class="general-news-grid">'+list.map(n=>'<a class="general-news-card" href="'+n.path+'"><span>'+esc(n.media)+' · '+esc(n.date)+'</span><h3>'+esc(n.title)+'</h3><p>'+esc(n.summary)+'</p><small>기사 보기 ↗</small></a>').join('')+'</div>';
function technology(){return section('bp-tech','법률과 기술을 함께 이해해요.','로앤이의 출판과 리걸테크 활동을 소개해요.','<article class="bp-feature general-tech"><figure><img src="/renewal/assets/legaltech/sincerity-weight.webp" alt="대표변호사가 개발한 AI 탄원서 작성 지원 서비스 진심의무게" loading="lazy"/></figure><div class="bp-feature-copy"><p class="bp-feature-label">리걸테크 · 이유림 대표변호사</p><h3>법률 서비스를 더 가까이.</h3><p>이유림 대표변호사는 코딩과 AI 기술을 활용해 법률 서비스를 개발하고 《바이브코딩 바이블》을 출간했어요. 직접 개발한 진심의무게는 피해자 탄원서 작성을 지원하는 서비스예요.</p>'+link(live+'/apps/sincerity','진심의무게 서비스')+'</div></article>')}
function office(){return section('our-space','편안하고 차분한 상담 공간','실제 로앤이 사무실에서 사건에 관한 이야기를 나눠요.','<article class="bp-feature hub-office"><figure><img src="/renewal/assets/office/lounge.webp" alt="실제 로앤이 보타닉 사무실 라운지" loading="lazy"/></figure><div class="bp-feature-copy"><h3>로앤이에 방문해 주세요.</h3><p>경기도 부천시 부일로205번길 54, 205호</p>'+link(live+'/directions','오시는 길')+'<p>'+link(booking,'전화 및 방문상담 예약하기')+'</p></div></article>')}
const caseRaw=fs.readFileSync('public/renewal/pages/centers/cases/index.html','utf8');
const cases=[...caseRaw.matchAll(/<article class="archive-entry" data-group="([^"]+)" data-outcomes="([^"]*)">([\s\S]*?)<\/article>/g)].map(m=>{const b=m[3],a=b.match(/<h2><a href="([^"]+)">([\s\S]*?)<\/a><\/h2>/);if(!a)return null;const t=strip(a[2]);let keys=/전세사기 보증금|퇴직금 미지급/.test(t)?['civil','collection']:/상가 동종영업금지/.test(t)?['civil']:/정당방위 인정/.test(t)?['defense']:/상장 예정 코인|밈코인 러그풀|NFT 프로젝트/.test(t)?['crypto']:[];if(!keys.length)return null;return {keys,title:t,source:a[1],outcomes:m[2],result:strip(b.match(/<strong class="archive-result">([\s\S]*?)<\/strong>/)?.[1]||''),summary:strip(b.match(/<p>([\s\S]*?)<\/p>/)?.[1]||''),path:'/cases/'+createHash('sha256').update(a[1]).digest('hex').slice(0,12)}}).filter(Boolean);
const caseCards=list=>list.length?'<div class="general-case-grid">'+list.map(c=>'<a class="general-case-card" data-case-card data-keys="'+c.keys.join(' ')+'" href="'+c.path+'"><span>'+c.keys.map(k=>centers.find(x=>x.key===k).name).join(' · ')+'</span><strong>'+esc(c.result)+'</strong><h3>'+esc(c.title)+'</h3><small>실제 사례 보기 ↗</small></a>').join('')+'</div>':'<p class="general-notice">이 분야의 공개 사례는 사실관계와 공개 가능 여부 확인 후 추가할 예정이에요.</p>';
function caseSection(list=cases,filter=false){return section('cases','실제 수행 사례','기존 로앤이 홈페이지에 공개된 사례 중 관련 업무 사례를 확인할 수 있어요.',(filter?'<div class="general-filters"><label>사례 검색<input type="search" data-general-case-search placeholder="사건명 또는 결과 검색"/></label><label>전문센터<select data-general-case-filter><option value="">전체</option>'+centers.map(c=>'<option value="'+c.key+'">'+c.name+'</option>').join('')+'</select></label></div><p data-general-case-count aria-live="polite">'+list.length+'건의 공개 사례</p>':'')+caseCards(list)+'<p class="general-note">개별 사건의 결과는 구체적인 사실관계에 따라 달라질 수 있어요. 범죄 피해자 대리로 수행한 사건은 기존 공개 기록에 따른 관련 사례예요.</p>',filter?'':link('/cases','전체 사례 보기'))}
function topicCards(list){return '<div class="general-topic-grid'+(list.length===criminalPractices.length&&list.every(t=>t.c===defense)?' criminal-practices':'')+'">'+list.map(t=>'<a class="general-topic-card" href="'+t.url+'"><span>'+esc(t.c.name)+'</span><h3>'+esc(t.title)+'</h3><p>'+esc(t.desc)+'</p><small>자세히 보기 ↗</small></a>').join('')+'</div>'}
const legalSection=()=>section('bp-guides','센터별 법률정보','분쟁 유형별 상담 준비와 대응 방향을 확인해요.',topicCards(centers.map(c=>allTopics.find(t=>t.c===c))),link('/legal-information','전체 법률정보'));
const breadcrumb=(c,t)=>'<nav class="general-breadcrumb" aria-label="현재 위치"><a href="/">홈</a> / <a href="'+c.url+'">'+c.name+'</a>'+(t?' / '+esc(t.title):'')+'</nav>';
function innerHero(title,desc,pre,photo,criminal=false){return '<section class="general-inner-hero'+(criminal?' criminal-hero':'')+'" style="--inner-photo:url(/renewal/assets/office/'+photo+'.webp)"><div class="bp-wrap">'+pre+'<h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p>'+contactButtons+'</div></section>'}
function faq(c){let q=c.key==='defense'?[['경찰이나 세관에서 전화만 받았는데 상담할 수 있나요?','네. 연락한 기관과 부서, 출석을 요청받은 날짜, 담당자가 물어본 내용을 알려주세요. 통지서가 없어도 현재 확인된 내용부터 살펴봐요.'],['세관 조사를 앞두고 어떤 자료가 필요할까요?','물품에 관한 조사라면 주문서와 신고 서류를, 송금에 관한 조사라면 거래 명세와 대금 지급 경위를 먼저 확인해요. 자료가 일부만 있어도 괜찮아요.'],['어느 분야에서 상담을 시작하면 좋을까요?','출석 요청에 적힌 혐의가 음주운전이나 무면허운전이라면 운전 사건 안내를, 약물 검사나 소지·투약에 관한 내용이라면 마약범죄 안내를 살펴보세요. 온라인 베팅은 도박범죄, 물품 통관이나 환치기 문의는 관세·외국환범죄에서 확인할 수 있어요.'],['인천이나 부천에서 조사받을 예정인데 가족이 먼저 연락해도 되나요?','네. 담당 기관 이름과 연락받은 내용, 조사 예정일을 알려주세요. 가족이 직접 알고 있는 부분부터 확인하고 당사자와 따로 상의해야 할 부분을 안내해 드려요.'],['모든 형사사건을 수임하나요?','로앤이의 피해자 보호 원칙과 이해충돌 여부를 먼저 검토한 후 상담과 수임 가능 여부를 안내해요.']]:[['상담 전에 어떤 자료를 준비하면 좋을까요?',c.topics[0][2]+' 모든 자료가 없어도 현재 상황부터 상담할 수 있어요.'],['대표변호사가 상담과 사건 진행을 직접 하나요?','대표변호사 상담 후 대표변호사·파트너변호사가 사건을 직접 진행해요.']];if(c.key==='civil')q.push(['부천이나 인천에서 여자변호사와 민사소송을 상담할 수 있나요?','네. 로앤이는 인천지방변호사회 소속의 전원 여성 법률사무소이며 부천에 사무소가 있어요. 계약, 손해배상, 임대차 등 민사분쟁을 대표변호사와 상담할 수 있어요.']);return {html:'<div class="general-faq">'+q.map(([question,answer])=>'<details><summary>'+esc(question)+'</summary><p>'+esc(answer)+'</p></details>').join('')+'</div>',schema:{'@type':'FAQPage',mainEntity:q.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}}}
let urls=[];
function write(url,html){const f=path.join(out,url==='/'?'':url.slice(1),'index.html');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,html);urls.push(url)}
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
fs.cpSync('public/renewal',path.join(out,'renewal'),{recursive:true,filter:p=>!p.includes('/pages/')&&!p.endsWith('/pages')&&!p.includes('/assets/press/')&&!p.endsWith('/assets/press')});
const civilPrep=section('consultation-prep','부천 여자변호사 상담 전 준비할 민사소송 자료','인천·부천에서 여성변호사와 민사소송을 상담할 때 필요한 자료를 정리해 보세요.','<article class="general-reading"><ul><li><strong>계약·대금 분쟁:</strong> 계약서, 견적서, 세금계산서, 입출금 내역과 약속한 이행 날짜</li><li><strong>임대차·보증금:</strong> 임대차계약서, 보증금 지급 자료, 계약 종료 통지와 상대방의 답변</li><li><strong>손해배상:</strong> 손해 발생 경위, 비용 지출 증빙, 상대방과 주고받은 연락</li><li><strong>이미 소송 중이라면:</strong> 소장, 답변서, 법원 송달서류와 사건번호, 예정된 기일</li></ul><p>자료가 모두 없어도 상담할 수 있어요. 원하는 해결 방향과 상대방 정보, 가장 급한 문제를 먼저 알려 주세요. 로앤이는 경기도 부천에 있는 전원 여성 법률사무소로, 대표변호사가 직접 상담해요.</p><p>'+link('/civil/contract','계약분쟁')+' · '+link('/civil/real-estate','임대차·부동산')+' · '+link('/civil/damages','손해배상')+'</p></article>');
const home=hero()+directory()+lawyers()+communication()+technology()+office()+section('bp-news','뉴스·언론 보도','로앤이의 법률 활동과 리걸테크 관련 보도를 만나보세요.',pressCards(press.slice(0,6)),link('/news','전체 뉴스 보기'))+legalSection()+section('civil-prep-link','민사소송 상담 준비','','<p>'+link('/civil#consultation-prep','부천 여자변호사 상담 전 준비할 민사소송 자료')+'</p>')+caseSection(cases,true)+contact;
write('/',page('/','로앤이 민·형사 종합법률센터 | 민사·가사·채권추심·가상자산·일반형사','법률사무소 로앤이 민·형사 종합법률센터. 민사·부동산, 이혼·가사·상속, 채권추심·강제집행, 가상자산, 일반형사. 대표변호사 직접 상담과 사건 수행.',home,[{'@type':'ItemList',itemListElement:centers.map((c,i)=>({'@type':'ListItem',position:i+1,name:centerHeading(c),url:domain+c.url}))}]));
for(const c of centers){let f=faq(c);let body=innerHero(centerHeading(c),c.desc,breadcrumb(c),c.photo,c===defense)+section('topics','업무 분야','지금 겪고 있는 문제에 맞는 안내를 찾아보세요.',topicCards(allTopics.filter(t=>t.c===c)))+(c.key==='civil'?civilPrep:'')+section('faq','자주 묻는 질문','',f.html)+caseSection(cases.filter(x=>x.keys.includes(c.key)))+contact;write(c.url,page(c.url,c.key==='defense'?'일반형사센터 | 음주운전·마약·도박·관세·외국환범죄 | 로앤이':c.key==='civil'?'인천·부천 여자변호사 · 민사소송·손해배상·임대차 | 법률사무소 로앤이':centerHeading(c)+' | 로앤이 민·형사 종합법률센터',c.key==='civil'?'인천·부천 여성변호사 로앤이. 민사소송, 계약분쟁, 손해배상, 임대차·보증금 반환 상담과 준비 자료 안내. 대표변호사 직접 상담.':c.desc,body,[{'@type':'Service',name:c.name+' 법률서비스',serviceType:c.name,provider:{'@id':org['@id']},url:domain+c.url},f.schema]));}
const generalLibrary=JSON.parse(fs.readFileSync('src/data/general-legal-library.json','utf8'));
generalLibrary['/civil/eviction']=JSON.parse(fs.readFileSync('scripts/release-articles.json','utf8')).general;
const relevantMatch={
 '/civil/contract':/상가 동종영업금지/,
 '/civil/real-estate':/전세사기 보증금|상가 동종영업금지/,
 '/civil/loan-deposit':/전세사기 보증금/,
 '/collection/process':/가압류|퇴직금 미지급/,
 '/collection/wage':/퇴직금 미지급/,
 '/crypto/listing':/상장 예정 코인/,
 '/crypto/defi':/NFT 프로젝트/,
 '/collection/crypto-recovery':/상장 예정 코인|NFT 프로젝트/,
 '/defense/assault':/정당방위 인정/
};
function writePractice(t,p){
 const current=p===voiceGuide||p.path==='/defense/customs-foreign-exchange';
 const modified=p.path==='/defense/customs-foreign-exchange'?'2027-01-02':current?'2026-12-31':'2026-12-30';
 const related=p.guides.map(([label,slug])=>{
  if(!transferred.some(([id])=>id===slug))throw Error('Missing criminal guide '+slug);
  return '<li>'+link('/legal-information/'+slug,label)+'</li>';
 }).join('');
 const sources=p.sources.map(([label,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a></li>').join('');
 const table=p.table;
 const cellText=value=>esc(value).replace(/(만) 원/g,'$1\u00a0원').replace(' 또는 ',' 또는<br/>');
 const comparison=table?'<table class="practice-table"><caption>'+esc(table.caption)+'</caption><thead><tr>'
  +table.headers.map(name=>'<th scope="col">'+esc(name)+'</th>').join('')+'</tr></thead><tbody>'
  +table.rows.map(([k,v])=>'<tr><th scope="row">'+cellText(k)+'</th><td>'+cellText(v)+'</td></tr>').join('')+'</tbody></table>':'';
 const blocks=p.sections.map(([heading,copy],i)=>[heading,'<p>'+esc(copy)+'</p>'+(table?.at===i?comparison:'')]);
 blocks.push(['첫 상담 전 준비할 자료','<ul>'+p.checklist.map(line=>'<li>'+esc(line)+'</li>').join('')+'</ul>'],
  ['자주 묻는 질문','<div class="general-faq">'+p.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</div>'],
  ['함께 읽으면 좋은 법률정보','<ul>'+related+'</ul>'],
  ['관련 법령과 자료','<ul>'+sources+'</ul>']);
 const toc=blocks.map(([title],i)=>'<li><a href="#issue-'+i+'">'+esc(title)+'</a></li>').join('');
 const articleBody=blocks.map(([title,content],i)=>'<h3 id="issue-'+i+'">'+esc(title)+'</h3>'+content).join('');
 const reading='<article class="general-reading"><p class="general-note">법률사무소 로앤이 · 일반형사센터 · <time datetime="'+modified+'">'+modified.replaceAll('-', '. ')+'.</time></p>'
  +'<div class="bp-legal-answer"><strong>먼저 확인할 점</strong><p>'+esc(p.answer)+'</p></div>'
  +'<nav class="general-toc" aria-label="안내 목차"><strong>이 글의 목차</strong><ol>'+toc+'</ol></nav>'+articleBody
  +'<p class="general-note">이 글은 일반적인 법률 안내예요. 사건 당시의 법령과 구체적인 사실관계에 따라 판단이 달라질 수 있어요.</p></article>';
 const body=innerHero(p.name,p.lead,breadcrumb(t.c,t),t.c.photo,true)
  +section('prepare',esc(p.heading),'',reading,link('/defense','일반형사센터로 돌아가기'))+contact;
 const url=domain+t.url;
 const service={'@type':'Service',name:p.name+' 상담',serviceType:p.name,description:p.summary,provider:{'@id':org['@id']},url};
 const article={'@type':'Article',headline:p.heading,description:p.description,url,
  inLanguage:'ko-KR',datePublished:p===voiceGuide?modified:'2026-12-30',dateModified:modified,
  author:{'@type':'Organization','@id':live+'/#legalservice',name:brand,url:live+'/'},
  publisher:{'@id':org['@id']},about:{'@id':url+'#service'},
  citation:p.sources.map(([name,url])=>({'@type':'CreativeWork',name,url}))};
 write(t.url,page(t.url,current?p.title:p.title+' | 로앤이',p.description,body,[service,article]));
}
for(const t of [...allTopics,...existingGuides]){
 const practice=practiceByPath.get(t.url);
 if(practice){writePractice(t,practice);continue;}
 if(t.url.startsWith('/collection/'))continue;
 const a=generalLibrary[t.url];if(!a)throw Error('Missing article '+t.url);
 const matched=relevantMatch[t.url]?cases.filter(c=>relevantMatch[t.url].test(c.title)):[];
 const headings=a.sections.map(([h],i)=>'<li><a href="#topic-'+i+'">'+esc(h)+'</a></li>').join('');
 const articles='<article class="general-reading"><p class="general-note">로앤이 '+esc(t.c.name)+'센터 · '+(t.url==='/civil/eviction'?'노채은 대표변호사':'담당 변호사 검토 예정')+'</p><div class="bp-legal-answer"><strong>핵심 답변</strong><p>'+esc(a.answer)+'</p></div><nav aria-label="글 목차" class="general-toc"><strong>이 글의 목차</strong><ol>'+headings+'</ol></nav>'+a.sections.map(([h,p],i)=>'<h3 id="topic-'+i+'">'+esc(h)+'</h3><p>'+esc(p)+'</p>').join('')+'<h3>관련 법령 원문</h3><ul>'+a.sources.map(([n,u])=>'<li><a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(n)+' ↗</a></li>').join('')+'</ul><h3>자주 묻는 질문</h3><div class="general-faq">'+a.faq.map(([q,v])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(v)+'</p></details>').join('')+'</div><p class="general-note">일반적인 법률정보이며 개별 사건의 판단과 결과는 구체적인 사실관계에 따라 달라져요.</p></article>';
 const body=innerHero(a.title,a.answer,breadcrumb(t.c,t),t.c.photo)+section('guide','절차와 주요 쟁점','',articles)+(matched.length?section('related-cases','관련 실제 수행 사례','기존 공개 사례의 사건 개요와 결과를 확인해요.',caseCards(matched)+'<p class="general-note">다른 사건의 결과를 보장하지 않아요.</p>'):'')+section('related','함께 읽으면 좋은 법률정보','',topicCards(allTopics.filter(x=>x.c===t.c&&x!==t)))+contact;
 const schema=[{'@type':'Article',headline:a.title,description:a.answer,url:domain+t.url,publisher:{'@id':org['@id']},inLanguage:'ko-KR',citation:a.sources.map(([name,url])=>({'@type':'CreativeWork',name,url}))},{'@type':'FAQPage',mainEntity:a.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'로앤이 민·형사 종합법률센터',item:domain+'/'},{'@type':'ListItem',position:2,name:t.c.name,item:domain+t.c.url},{'@type':'ListItem',position:3,name:a.title,item:domain+t.url}]}];
 write(t.url,page(t.url,a.title+' | 로앤이',a.answer,body,schema));
}
import { transferred } from '../src/lib/defense-transfer.mjs'
const readingGroups=new Map()
for(const [slug,group] of transferred){
 const raw=fs.readFileSync('public/renewal/pages/blog/'+slug+'/index.html','utf8')
 const url='/legal-information/'+slug
 const graph=[...raw.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m=>{const d=JSON.parse(m[1]);return d['@graph']||d})
 const original=graph.find(n=>n.headline&&n['@type']?.includes('Article'))
 const title=strip(raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]||'')
 const copy=raw.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1]
 if(!original||!title||!copy)throw Error('Missing source for '+slug)
 const {datePublished,dateModified,author,description,image}=original
 const authorName=author?.name||brand
 const data={'@type':'Article',headline:title,url:domain+url,datePublished,dateModified,description,image,author:author||{'@type':'Organization',name:brand}}
 const crumb='<nav class="general-breadcrumb"><a href="/">홈</a> / <a href="/legal-information">법률정보</a> / '+esc(group)+'</nav>'
 const practiceLinks=criminalPractices.filter(p=>p.guides.some(([,id])=>id===slug));
 const practiceNav=practiceLinks.length?'<aside class="general-notice practice-nav"><strong>관련 업무 안내</strong>'+practiceLinks.map(p=>link(p.path,p.name)).join('')+'</aside>':'';
 const body='<article class="general-reading"><p class="general-note">'+esc(authorName)+(datePublished?' · '+esc(datePublished.slice(0,10)):'')+'</p>'+copy+'</article>'
 write(url,page(url,title+' | 로앤이',description||title,innerHero(title,group,crumb,'lounge')+section('guide','사건별 안내','',body+practiceNav)+contact,[data]))
 if(!readingGroups.has(group))readingGroups.set(group,[])
 readingGroups.get(group).push('<p>'+link(url,title)+'</p>')
}
readingGroups.set('형사절차와 정당방위',existingGuides.map(t=>'<p>'+link(t.url,t.title)+'</p>'));
const readings=section('criminal-guides','형사사건 법률정보','관심 있는 주제를 열어 글을 선택하세요.','<div class="bp-faq-grid">'+[...readingGroups].map(([name,links])=>'<details><summary>'+esc(name)+' ('+links.length+')</summary><div class="bp-prose">'+links.join('')+'</div></details>').join('')+'</div>')
write('/legal-information',page('/legal-information','센터별 법률정보 | 로앤이 민·형사 종합법률센터','다섯 전문센터의 사건별 상담 준비 안내.',innerHero('센터별 법률정보','필요한 업무 분야를 선택해 안내를 확인해요.','', 'botanical')+centers.map(c=>section('legal-'+c.key,c.name,'',topicCards(allTopics.filter(t=>t.c===c)))).join('')+readings+contact));
write('/cases',page('/cases','실제 수행 사례 | 로앤이 민·형사 종합법률센터','로앤이 기존 공개 기록의 관련 사례 검색.',innerHero('실제 수행 사례','업무 분야와 결과별로 기존 공개 사례를 찾아보세요.','', 'lounge')+caseSection(cases,true)+contact));
for(const c of cases){write(c.path,page(c.path,c.title+' | 로앤이 실제 수행 사례',c.summary||c.title,innerHero(c.title,c.result,'<nav class="general-breadcrumb"><a href="/">홈</a> / <a href="/cases">실제 수행 사례</a></nav>','lounge')+section('case-summary','사건의 개요와 공개된 결과','','<article class="general-reading"><p>'+esc(c.summary||c.title)+'</p><h3>'+esc(c.result)+'</h3><p>해당 사례는 기존 로앤이 홈페이지에 공개된 사건 기록이에요. 상세 내용은 원문에서 확인해 주세요.</p>'+link(live+c.source,'기존 공개 사례 원문')+'<p class="general-note">다른 사건의 결과를 보장하지 않아요.</p></article>')+contact));}
write('/news',page('/news','뉴스·언론 보도 | 로앤이 민·형사 종합법률센터','로앤이 대표변호사의 법률 활동과 기술 분야 언론 보도.',innerHero('뉴스·언론 보도','기존에 공개된 로앤이 관련 보도를 확인해요.','','lounge')+section('news-list','언론 보도','',pressCards(press))+contact));
for(const n of press)write(n.path,page(n.path,n.title+' | 로앤이 언론 보도',n.summary||n.title,innerHero(n.title,n.media+' · '+n.date,'<nav class="general-breadcrumb"><a href="/">홈</a> / <a href="/news">뉴스·언론 보도</a></nav>','lounge')+section('news-body','보도 내용','','<article class="general-reading"><p>'+esc(n.summary)+'</p>'+link(n.url,'언론사 원문 보기')+'</article>')+contact,[{'@type':'Article',headline:n.title,datePublished:n.date,description:n.summary,isBasedOn:n.url,publisher:{'@id':org['@id']}}]));
for(const [id,n,role,career] of people){let photo=fs.existsSync('public/renewal/assets/portraits/'+id+'.webp')?'<img class="general-profile-photo" src="/renewal/assets/portraits/'+id+'.webp" alt="'+n+' 변호사"/>':'';write('/lawyers/'+id,page('/lawyers/'+id,n+' '+role+' | 법률사무소 로앤이',n+' '+role+'의 이력과 상담 안내.',innerHero(n+' '+role,'법률사무소 로앤이','<nav class="general-breadcrumb"><a href="/">홈</a> / <a href="/#bp-lawyers">변호사 소개</a></nav>','consultation')+section('profile','변호사 이력','','<div class="general-profile">'+photo+'<ul>'+career.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+ (id!=='kim-jueun'?link(live+'/lawyers/'+id,'기존 프로필 보기'):''))+contact,[{'@type':'Person',name:n,jobTitle:role,worksFor:{'@id':org['@id']}}]));}
// Reuse the firm's original collection pages verbatim in the body, including
// original fee tables, team photographs, procedural content and FAQ. Only adapt
// navigation, consultation paths, case destinations and preview metadata.
const collectionSlugs=['','b2b','personal-loan','fraud-recovery','crypto-recovery','wage','alimony','construction','process'];
const legacyMenu='<header><a class="brand" href="/"><img alt="법률사무소 로앤이" height="95" width="453" src="/renewal/assets/logo.svg"/></a><button aria-controls="navigation" aria-expanded="false" class="menu">메뉴 +</button><nav id="navigation"><a href="/">민·형사 종합법률센터</a><details class="nav-mega"><summary>업무 분야 <span>+</span></summary><div class="mega-content">'+centers.map(c=>'<div class="mega-column"><a class="mega-title" href="'+c.url+'">'+esc(c.name)+' ↗</a>'+c.topics.map(t=>'<a href="'+t[0]+'">'+esc(t[1])+'</a>').join('')+'</div>').join('')+'</div></details><a href="/#bp-lawyers">변호사 소개</a><a href="'+victim+'">피해자 전문센터 ↗</a><a href="/cases">실제 수행 사례</a><a href="/legal-information">법률정보</a><a class="nav-cta" href="'+inquiry+'">무료 비밀 상담 신청 ↗</a></nav></header>';
function legacyCollection(slug){
 const url='/collection'+(slug?'/'+slug:'');
 let html=fs.readFileSync('public/renewal/pages'+url+'/index.html','utf8');
 html=html.replace(/<header>[\s\S]*?<\/header>/,legacyMenu)
 .replace(/<meta[^>]*name="robots"[^>]*>/,'<meta name="robots" content="noindex,nofollow"/>')
 .replace(/<meta[^>]*name="(?:google-site-verification|naver-site-verification|msvalidate\.01)"[^>]*>/gi,'')
 .replace(/<script[^>]*src="\/renewal\/(?:analytics|case-content)\.js"[^>]*><\/script>/g,'')
 .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(_,body)=>'<script type="application/ld+json">'+body.replaceAll(live+'/collection',domain+'/collection').replaceAll(live+'/#legalservice',domain+'/#legalservice').replaceAll('"url":"'+live+'"','"url":"'+domain+'"').replaceAll(live+'/lawyers/',domain+'/lawyers/')+'</script>')
 .replace(/(<link href=")https:\/\/lawfirmrohandlee\.com(\/collection[^"]*)(" rel="canonical"\/?>)/g,'$1'+domain+'$2$3')
 .replace(/(<meta content=")https:\/\/lawfirmrohandlee\.com(\/collection[^"]*)(" property="og:url"\/?>)/g,'$1'+domain+'$2$3');
 html=html.replace(/href="([^"]+)"/g,(full,h)=>{
  const c=cases.find(x=>x.source===h||(()=>{try{return decodeURIComponent(x.source)===decodeURIComponent(h)}catch{return false}})());
  if(c)return 'href="'+c.path+'"';
  if(h==='/consultation'||h==='/consultation#inquiry')return 'href="'+inquiry+'"';
  if(h==='/lawyers')return 'href="/#bp-lawyers"';
  if(h==='/case-guides')return 'href="/legal-information"';
  if(h.startsWith('/blog/'))return 'href="'+live+h+'"';
  if(h==='/centers/financial-fraud')return 'href="https://rohandlee-finance-hzapfuq60-yurimlees-projects-0690ba71.vercel.app/"';
  if(['/directions','/privacy','/terms'].includes(h))return 'href="'+live+h+'"';
  if(h===live+url)return 'href="'+url+'"';
  return full;
 });
 write(url,html);
}
for(const slug of collectionSlugs)legacyCollection(slug);
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...new Set(urls)].map(u=>'<url><loc>'+domain+u+'</loc></url>').join('')+'</urlset>');
console.log('General botanical review:',urls.length,'pages;',cases.length,'published case summaries;',press.length,'news items;',allTopics.length+existingGuides.length,'practice guides');
