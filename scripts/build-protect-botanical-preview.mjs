import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {warmPage,warmText} from './warm-botanical-copy.mjs';
const out='dist-botanical', origin='https://lawfirmrohandlee.com', booking='https://www.latpeed.com/products/vy4Pu', freeInquiry=origin+'/consultation#inquiry';
const publicOrigin='https://rohandlee-protect.com', release=process.env.ROHANDLEE_PROTECT_RELEASE==='1' && process.env.VERCEL_ENV==='production';
const roots=['/centers','/centers/sexual-crime','/centers/financial-fraud','/centers/general-crime'];
const routes=JSON.parse(fs.readFileSync('src/data/renewal-routes.json','utf8'));
const matchRoute=r=>r.source==='/centers/sexual-crime'||r.source.startsWith('/centers/sexual-crime/')||r.source==='/lawyers/lee-yurim'||r.source==='/lawyers/roh-chaeeun'||r.source==='/centers/news';
const chosen=routes.filter(matchRoute), allowed=new Set(chosen.map(r=>r.source));
allowed.add('/');
const protectAreas=[
  {
    "title": "분당·성남 성범죄 피해자 변호사 · 성폭력·스토킹 피해자 법률지원 | 로앤이",
    "description": "분당·성남·판교 성폭력·강간·강제추행·스토킹 피해자를 위한 형사고소, 피해자 조사 동행, 접근금지·손해배상 안내. 이유림 대표변호사 직접 상담, 전국 비대면 상담.",
    "lead": "분당·성남·판교에서 직장, 지인, 학교·학부모 관계 등 일상에서 다시 마주칠 수 있는 상대방에게 성폭력이나 스토킹 피해를 입었다면, 안전 확보와 증거 보존부터 시작할 수 있어요. 신고 여부를 아직 정하지 않았어도 상담할 수 있어요.",
    "services": [
      "성폭력·강간·강제추행 피해자 형사고소 및 조사 동행",
      "생활 동선이 겹치는 성폭력·스토킹 피해 보호조치 검토",
      "피해자 의견서·재판 조력 및 민사 손해배상 검토"
    ],
    "sections": [
      [
        "분당·판교에서 생활 동선이 겹친다면",
        "직장, 학부모 모임, 지인 관계에서 피해 이후 계속 마주칠 수 있다면 상대방과 직접 접촉하지 않아도 돼요. 안전한 통근·등하교 방법과 연락 차단, 필요한 보호조치의 범위를 개별적으로 살펴보고, 장소와 연락 수단을 구체적으로 정리해요. 급박한 위험은 112에 신고해 주세요."
      ],
      [
        "성남 지역 신고와 수사·재판 관할",
        "성남분당경찰서·성남수정경찰서·성남중원경찰서 등 사건 관련 경찰관서에서 초기 신고와 고소 절차를 안내받을 수 있어요. 성남·하남·광주시의 대표적인 공소 및 형사재판 기관은 수원지방공소청 성남지청(종전 수원지방검찰청 성남지청)과 수원지방법원 성남지원이에요. 실제 배당은 범죄 발생지, 상대방의 소재, 사건 관련성 및 수사기관의 판단에 따라 달라질 수 있어요."
      ],
      [
        "초기 비대면 상담 자료 체크리스트",
        "피해 시기와 장소, 관계, 당시 기억나는 일, 남아 있는 메시지·통화기록·진료자료, 이후 접촉 기록을 가능한 범위에서 정리해 주세요. 증거가 없거나 기억이 단편적이어도 억지로 채울 필요는 없어요. 공유할 자료와 안전한 연락 방법을 먼저 상담에서 안내해요."
      ],
      [
        "조사 동행과 2차 피해 방지",
        "성폭력처벌법상 피해자 변호사는 수사기관의 조사에 참여할 수 있어요. 조사 전에 기억하는 사실과 확인되는 자료를 구분하고, 조사 후 필요한 의견서를 검토해요. 신원 노출이나 불필요한 접촉을 우려한다면 가능한 보호 절차도 함께 확인해요."
      ],
      [
        "형사절차와 손해배상",
        "형사고소, 피해자 의견 제출, 재판 조력과 별도로 치료비·정신적 손해 등 민사청구 가능성을 살펴봐요. 보호조치나 손해배상 결과는 사건별로 달라지며, 합의 여부는 피해자의 의사를 존중해 검토해요."
      ]
    ],
    "faq": [
      [
        "판교 직장 동료에게 피해를 입었는데 회사에 먼저 알려야 하나요?",
        "반드시 회사에 먼저 알릴 필요는 없어요. 신체적 안전과 개인정보 보호, 회사 내 대응 절차, 형사 신고를 각각 살펴보고 어떤 순서가 적절한지 상담에서 검토할 수 있어요."
      ],
      [
        "분당에서 피해를 입었는데 부천 사무소에 꼭 가야 하나요?",
        "초기 상담과 자료 정리는 비대면으로 진행할 수 있어요. 필요 시 부천 본사무소 방문 상담을 예약하고 관할 기관 출석은 사건별로 준비해요."
      ],
      [
        "학부모 모임에서 만난 상대방과 계속 마주치는데 접근금지를 요청할 수 있나요?",
        "반복 접촉과 위험, 생활 동선의 중첩, 보호 필요성을 확인해 사건에 맞는 법적 조치나 가처분 가능성을 검토해요. 신청의 인용 여부는 법원 판단에 따라 달라져요."
      ],
      [
        "녹음이 없지만 피해 당시 기억이 일부 남아 있어요.",
        "녹음이 없다는 이유만으로 상담을 포기할 필요는 없어요. 당시 상황과 이후 기록을 살펴보고, 남아 있는 자료를 사실대로 정리해요."
      ]
    ],
    "related": [
      [
        "생활 동선이 겹칠 때 보호조치",
        "/legal-information/shared-daily-routes-protection"
      ],
      [
        "접근금지 가처분",
        "/legal-information/sexual-assault-access-ban"
      ],
      [
        "영상·녹음 없는 피해",
        "/legal-information/evidence-without-recording"
      ]
    ],
    "slug": "bundang",
    "region": "분당·성남",
    "regionLabel": "성남시(분당구·수정구·중원구), 판교 및 인접 하남시·광주시",
    "served": [
      "성남시",
      "하남시",
      "광주시"
    ],
    "sources": [
      [
        "경찰청 전국경찰관서안내",
        "https://www.police.go.kr/user/bbs/BD_selectBbsList.do?q_bbsCode=1038"
      ],
      [
        "수원지방공소청 성남지청 관할구역",
        "https://www.spo.go.kr/site/seongnam/05/10504000000002018102506.jsp"
      ],
      [
        "수원지방법원 성남지원 관할구역",
        "https://www.scourt.go.kr/portal/info/location/LocationViewAction.work?address1=3&bub_cd=000251"
      ],
      [
        "성폭력처벌법 제27조 · 피해자 변호사",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027545833"
      ],
      [
        "스토킹처벌법 제4조 · 긴급응급조치",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1012423097"
      ]
    ]
  },
  {
    "title": "서울 성범죄 피해자 변호사 · 강간·강제추행·디지털 성범죄 | 로앤이",
    "description": "서울 강남·서초·송파 등 전역 성폭력·강간·강제추행·디지털 성범죄 피해자를 위한 고소·조사 동행·삭제지원 안내. 이유림 대표변호사 직접 상담, 전국 비대면 상담.",
    "lead": "서울 전역에서 발생한 성폭력 피해, 촬영물 유포 협박, 딥페이크 피해는 각기 다른 자료와 대응이 필요해요. 사건이 일어난 장소와 거주지가 달라도 비대면 초기 상담에서 필요한 절차를 정리할 수 있어요.",
    "services": [
      "강간·강제추행 등 성폭력 피해자 고소·수사 조력",
      "불법촬영·촬영물 유포·딥페이크 피해 증거 보존 및 삭제지원 연계 안내",
      "피해자 재판 조력·합의 및 민사 손해배상 검토"
    ],
    "sections": [
      [
        "강남·서초·송파 등 서울 전역의 성폭력 피해 대응",
        "직장 회식, 모임, 데이트, 온라인을 통한 만남에서 발생한 피해라면 당시 기억과 이후 대화, 이동·결제 기록 등 남아 있는 자료를 가능한 범위에서 확인해요. 피해 상황을 설명하기 어려워도 괜찮아요. 급한 의료 지원이나 안전 문제가 먼저라면 112 또는 1366에 도움을 요청할 수 있어요."
      ],
      [
        "서울의 다섯 공소청·법원 권역",
        "강남·서초 등은 서울중앙지방공소청과 서울중앙지방법원, 송파·강동 등은 서울동부지방공소청과 서울동부지방법원, 영등포·양천 등은 서울남부, 노원·도봉 등은 서울북부, 마포·서대문 등은 서울서부 권역을 대표적으로 검토해요. 각 공소청의 종전 명칭은 지방검찰청이에요. 실제 사건 배당은 장소와 사건 관계 등으로 달라질 수 있어요."
      ],
      [
        "불법촬영·딥페이크·유포 협박 피해 자료",
        "게시물 주소, 계정명, 게시 시각, 협박 메시지 등 식별 정보를 안전한 범위에서 보존해요. 유포물이 있다면 재전송하지 않고 삭제지원을 신청할 수 있어요. 중앙디지털성범죄피해자지원센터는 상담과 접수 절차를 제공해요. 긴급한 경우 삭제와 신고를 병행하는 방안을 검토해요."
      ],
      [
        "고소 전 신원 보호와 증거 정리",
        "상대방에게 연락하거나 자료를 공개해 반응을 확인할 필요는 없어요. 비대면 상담에서 안전한 연락 채널과 자료 제출 범위를 정하고, 사건 발생 순서와 남아 있는 기록, 추가 확보 가능성을 검토해요. 고소장과 조사 준비는 사실을 있는 그대로 정리하는 데 집중해요."
      ],
      [
        "수사 이후 피해자 권리와 회복",
        "피해자 변호사의 조사 참여, 의견 제출, 재판 조력 절차와 합의·손해배상 가능성을 각각 검토해요. 촬영물 삭제 지원은 형사절차와 별도로 진행될 수 있어요. 결과를 보장하거나 합의를 강요하지 않아요."
      ]
    ],
    "faq": [
      [
        "강남에서 피해를 입고 다른 지역에 거주해도 상담할 수 있나요?",
        "가능해요. 비대면 초기 상담에서 사건 장소와 거주지, 관련 자료를 확인한 뒤 서울권 관할과 필요한 출석 일정을 검토해요."
      ],
      [
        "딥페이크 피해 게시물이 사라지기 전에 뭘 해야 하나요?",
        "게시물 주소, 계정과 게시 시각 등 식별 정보를 안전하게 보존하고 재유포하지 않도록 주의해 주세요. 중앙디지털성범죄피해자지원센터에 삭제 지원 상담을 신청할 수 있어요."
      ],
      [
        "성폭력 피해 신고 시 신원이 모두 공개되나요?",
        "신원 보호와 절차상 공개 범위는 사건에 따라 달라져요. 상담 때 특히 우려되는 정보를 알려주시면 가능한 보호조치와 기록 관련 절차를 따로 검토해요."
      ],
      [
        "서울의 어느 경찰서에서 신고해야 할지 모르겠어요.",
        "가까운 경찰관서에서 신고 절차를 안내받을 수 있어요. 사건 장소와 관련 정보를 토대로 담당 기관을 확인하며 긴급한 위험은 112에 신고해 주세요."
      ]
    ],
    "related": [
      [
        "디지털 성범죄 피해·삭제지원",
        "/legal-information/digital-threat"
      ],
      [
        "첫 피해자 조사 준비",
        "/legal-information/first-investigation"
      ],
      [
        "피해자 형사재판 조력",
        "/legal-information/victim-trial"
      ]
    ],
    "slug": "seoul",
    "region": "서울",
    "regionLabel": "서울특별시 전역(강남·서초·송파·영등포 등)",
    "served": [
      "서울특별시"
    ],
    "sources": [
      [
        "서울중앙지방공소청 관할구역",
        "https://www.spo.go.kr/site/seoul/05/10504000000002018102506.jsp"
      ],
      [
        "서울동부지방공소청 관할구역",
        "https://www.spo.go.kr/site/eastseoul/05/10504000000002018102506.jsp"
      ],
      [
        "서울남부지방공소청 관할구역",
        "https://spo.go.kr/site/southseoul/05/10504000000002018102506.jsp"
      ],
      [
        "서울북부지방공소청 관할구역",
        "https://www.spo.go.kr/site/northseoul/05/10504000000002018102506.jsp"
      ],
      [
        "서울서부지방공소청 관할구역",
        "https://spo.go.kr/site/westseoul/05/10504000000002018102506.jsp"
      ],
      [
        "대한민국 법원·관할정보",
        "https://www.scourt.go.kr/portal/info/location/LocationListAction.work"
      ],
      [
        "형사소송법 제4조",
        "https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&chrClsCd=010202&efYd=20261002&lsiSeq=290189"
      ],
      [
        "성폭력처벌법 제27조 · 피해자 변호사",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027545833"
      ],
      [
        "중앙디지털성범죄피해자지원센터 · 삭제지원",
        "https://d4u.stop.or.kr/ko/support/content/guide"
      ],
      [
        "여성긴급전화 1366 운영 안내",
        "https://www.mogef.go.kr/sp/hrp/sp_hrp_f002.do"
      ]
    ]
  },
  {
    "title": "인천 성범죄 피해자 변호사 · 성폭력·스토킹·불법촬영 피해지원 | 로앤이",
    "description": "인천 송도·부평·미추홀 등 성폭력·스토킹·불법촬영 피해자를 위한 고소·조사 동행·보호조치·손해배상 안내. 인천지방변호사회 소속, 이유림 대표변호사 직접 상담.",
    "lead": "인천 지역의 성폭력·스토킹·관계폭력 피해로 안전이 걱정된다면 보호 조치부터 살펴볼 수 있어요. 인천지방변호사회 소속 로앤이는 실제 부천 사무소에서 방문 상담을 예약하거나 온라인으로 초기 상담을 진행해요.",
    "services": [
      "성폭력·불법촬영 피해자 고소 및 조사 동행",
      "스토킹·관계폭력 위험 평가와 보호조치 검토",
      "피해자 의견서·합의 및 민사 손해배상 검토"
    ],
    "sections": [
      [
        "송도·부평·미추홀 생활권에서 반복되는 연락과 접근",
        "헤어진 연인이나 지인이 주거지·직장 주변으로 찾아오거나 연락을 지속하면 혼자 해결하려 하지 않아도 돼요. 긴급한 위험은 112에 신고하고, 안전한 범위에서 반복 연락과 방문 기록을 정리해요. 필요에 따라 긴급응급조치와 법적 보호조치의 적용 가능성을 검토해요."
      ],
      [
        "인천 경찰관서와 수사·재판 기관",
        "인천미추홀경찰서·인천부평경찰서·인천연수경찰서 등 사건과 관련된 경찰관서를 확인할 수 있어요. 인천광역시 사건의 대표 공소·재판 기관으로 미추홀구 학익동 일대의 인천지방공소청(종전 인천지방검찰청)과 인천지방법원이 있어요. 부천·김포의 경우 부천지청·부천지원 등 별도 관할을 확인해야 하며, 구체적인 사건 관할은 범죄지와 상대방 소재 등으로 달라져요."
      ],
      [
        "피해 이후 의료·심리 지원과 법률 조력",
        "치료나 상담이 필요하면 법적 절차와 별도로 의료·심리 지원을 우선할 수 있어요. 여성긴급전화 1366은 지원기관 연계를 안내해요. 피해자 본인의 의사와 안전에 맞춰 진료 및 상담 기록의 보존 여부와 이후 조사 준비도 살펴봐요."
      ],
      [
        "부천 본사무소 방문 또는 비대면 자료 접수",
        "인천 지역에 분사무소를 두지 않아요. 부천 본사무소 방문은 예약제로 안내하며, 이동이 어렵거나 상대방과 마주칠 우려가 있으면 초기 상담을 비대면으로 진행할 수 있어요. 상담 전 안전한 연락 시간과 방법을 알려주세요."
      ],
      [
        "보호조치 이후 형사·민사 대응",
        "신고 후 다시 접근하거나 협박하는 경우 새로 발생한 일을 기록하고 추가 신고·보호조치 검토를 진행해요. 수사·재판의 피해자 의견 제출과 별도 손해배상 가능성을 사건별로 살펴봐요. 보호조치가 반드시 내려진다고 단정하지 않아요."
      ]
    ],
    "faq": [
      [
        "인천에서 스토킹 피해가 지금 진행 중이면 상담부터 해야 하나요?",
        "급박한 위험이 있다면 상담보다 112 신고와 안전 확보가 먼저예요. 안전해진 뒤 반복 접근과 연락 기록, 필요한 보호조치 등을 검토할 수 있어요."
      ],
      [
        "인천에 로앤이 사무소가 따로 있나요?",
        "아니요. 실제 사무소는 부천시 부일로205번길 54, 205호에만 있어요. 인천 사건을 수행하며 비대면 상담 또는 부천 방문 상담을 예약할 수 있어요."
      ],
      [
        "헤어진 상대방이 찾아오는데 직접 경고해야 하나요?",
        "위험할 수 있는 직접 접촉을 할 필요는 없어요. 안전을 우선하고, 연락·방문 기록을 보존할 수 있는 범위에서 정리하며 경찰 대응과 보호조치를 검토해요."
      ],
      [
        "인천지방법원에서 재판이 진행되면 피해자는 무엇을 준비하나요?",
        "재판 상황에 따라 피해자 의견서, 진술 관련 자료, 보호 필요성 등을 검토할 수 있어요. 구체적인 출석 여부와 절차는 사건별로 안내해요."
      ]
    ],
    "related": [
      [
        "스토킹 피해 보호 조치",
        "/legal-information/stalking-protection"
      ],
      [
        "피해자 접근금지 가처분",
        "/legal-information/sexual-assault-access-ban"
      ],
      [
        "피해자 의견서와 탄원서",
        "/legal-information/victim-opinion-petition"
      ]
    ],
    "slug": "incheon",
    "region": "인천",
    "regionLabel": "인천광역시 전역(송도·연수구·부평구·미추홀구 등)",
    "served": [
      "인천광역시"
    ],
    "sources": [
      [
        "인천지방공소청 관할구역",
        "https://www.spo.go.kr/site/incheon/05/10504000000002018102506.jsp"
      ],
      [
        "인천지방법원 위치·대표 안내",
        "https://www.scourt.go.kr/region/location/RegionLocationListAction.work?pageIndex=4"
      ],
      [
        "경찰청 인천 지역 경찰관서",
        "https://www.police.go.kr/user/bbs/BD_selectBbsList.do?q_bbsCode=1038&q_tab=4"
      ],
      [
        "성폭력처벌법 제27조 · 피해자 변호사",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027545833"
      ],
      [
        "스토킹처벌법 제4조 · 긴급응급조치",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1012423097"
      ],
      [
        "여성긴급전화 1366 운영 안내",
        "https://www.mogef.go.kr/sp/hrp/sp_hrp_f002.do"
      ]
    ]
  },
  {
    "title": "수원·경기남부 성범죄 피해자 변호사 · 성폭력·디지털 성범죄·스토킹 | 로앤이",
    "description": "수원·용인·화성·동탄 등 경기남부 성폭력·디지털 성범죄·스토킹 피해자를 위한 형사고소·조사 동행·보호조치 및 손해배상 안내. 이유림 대표변호사 직접 상담.",
    "lead": "수원·용인·화성·동탄 등 경기남부에서 직장·지인 관계의 성폭력, 온라인 성범죄, 반복 연락 피해를 겪었다면 우선 안전과 자료 보존을 확인해요. 이동 거리나 근무 시간을 고려해 비대면 초기 상담부터 시작할 수 있어요.",
    "services": [
      "강간·강제추행·직장 내 성폭력 피해자 고소 및 조사 동행",
      "온라인 성범죄·스토킹 피해의 증거 보존과 보호조치 검토",
      "피해자 재판 의견 제출·불송치 후속 절차 및 손해배상 검토"
    ],
    "sections": [
      [
        "수원·용인·동탄에서 직장과 생활권이 겹치는 경우",
        "상하관계, 업무상 연락, 지인 관계에서 피해가 발생했다면 업무상 접촉 기록과 피해 이후의 변화, 관련 메시지 등을 안전한 범위에서 보존해요. 직장을 그만두거나 직접 항의해야만 신고할 수 있는 것은 아니에요. 회사 대응과 형사절차의 필요성을 별도로 살펴봐요."
      ],
      [
        "수원 광교와 경기남부 관할",
        "수원지방공소청(종전 수원지방검찰청)과 수원지방법원 본원은 수원·용인·화성·오산시를 대표 관할로 두고 있어요. 수원지방법원은 광교 법조로 일대에 있고, 수원·용인·화성 등 각 경찰관서에서 접수 및 담당 관할을 안내받을 수 있어요. 경기남부 전체가 본원 관할은 아니며 성남·여주·평택·안산·안양 등 지원·지청 권역은 별도로 확인해야 해요."
      ],
      [
        "피해자별 비대면 초기 자료 접수",
        "문서와 메시지, 통화기록, 당시 메모를 가능한 범위에서 분류해요. 같은 상대방과 관련해 여러 피해자가 있더라도 서로의 진술을 맞추거나 민감한 자료를 단체로 공유하지 않아요. 각 피해자의 안전, 의사, 비밀보호와 이해충돌 여부를 개별적으로 검토해요."
      ],
      [
        "첫 신고부터 조사·재판까지 준비 순서",
        "급한 위험은 112에 신고하고 필요한 의료 지원을 먼저 받아요. 이후 사실관계와 자료를 정리하고 담당 수사기관의 안내에 맞춰 고소와 조사를 준비해요. 성폭력 피해자 변호사의 조사 참여와 의견 제출, 재판 단계의 지원 범위를 상담에서 검토해요."
      ],
      [
        "디지털 피해와 불송치 이후 절차",
        "불법촬영물 유포나 협박이 있다면 게시물 주소·계정명·시각을 보존하고 재전송을 피하며 삭제지원을 검토해요. 사건 종료 통지를 받았을 때는 통지 내용과 시점을 먼저 확인하고, 이의신청 등 가능한 후속 절차와 민사상 권리 회복 여부를 개별적으로 살펴봐요."
      ]
    ],
    "faq": [
      [
        "용인이나 동탄 사건도 수원 법원에서 진행되나요?",
        "수원지방법원 본원과 수원지방공소청은 해당 지역의 대표 관할 기관이에요. 다만 사건의 장소와 관련성 및 개별 배당에 따라 실제 담당 기관을 확인해야 해요."
      ],
      [
        "같은 상대에게 피해를 입은 사람이 여러 명이면 함께 상담해도 되나요?",
        "상담 가능 여부는 개별 의사와 비밀 보호, 이해충돌 등을 먼저 확인해요. 진술을 서로 맞추거나 민감한 자료를 단체로 공유할 필요는 없어요."
      ],
      [
        "수원에서 받은 불송치 통지가 있는데 다시 검토할 수 있나요?",
        "통지서와 이유, 받은 시점을 확인해 이의신청 등 가능한 후속 절차를 사건별로 검토할 수 있어요."
      ],
      [
        "직장 때문에 방문하기 어렵고 경찰 조사가 예정돼 있어요.",
        "초기 비대면 상담으로 조사 일정과 남아 있는 자료를 확인하고, 피해자 조사 동행과 의견 제출 범위를 검토할 수 있어요."
      ]
    ],
    "related": [
      [
        "직장·상하관계 성범죄 피해",
        "/legal-information/military-victim"
      ],
      [
        "성범죄 불송치 이후 절차",
        "/legal-information/police-objection"
      ],
      [
        "피해자 조사 준비",
        "/legal-information/first-investigation"
      ]
    ],
    "slug": "suwon",
    "region": "수원·경기남부",
    "regionLabel": "수원시·용인시·화성시(동탄)·오산시",
    "served": [
      "수원시",
      "용인시",
      "화성시",
      "오산시"
    ],
    "sources": [
      [
        "수원지방공소청 관할구역 안내",
        "https://spo.go.kr/site/suwon/05/10504000000002018102506.jsp"
      ],
      [
        "수원지방법원 본원 관할·법원 안내",
        "https://www.scourt.go.kr/portal/gongbo/PeoplePopupView.work?gubun=13&seqNum=3196"
      ],
      [
        "성폭력처벌법 제27조 · 피해자 변호사",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027545833"
      ],
      [
        "중앙디지털성범죄피해자지원센터 · 삭제지원",
        "https://d4u.stop.or.kr/ko/support/content/guide"
      ]
    ]
  }
];
for(const a of protectAreas){a.path='/area/'+a.slug;allowed.add(a.path);}
function protectAreaLinks(exclude=''){
 const items=protectAreas.filter(a=>a.slug!==exclude).map(a=>'<li><a href="'+esc(a.path)+'">'+esc(a.region)+' 피해 안내 ↗</a></li>').join('');
 return '<section class="bp-section bp-tinted" id="bp-area-guide"><div class="bp-wrap"><div class="bp-heading"><div><h2>전국 사건 수행 · 지역별 성범죄·관계폭력 피해 안내</h2><p>실제 사무소는 경기도 부천시에 있으며, 해당 지역 관할 사건 수행 및 전국 비대면·온라인 상담을 안내해요.</p></div></div><ul style="display:flex;flex-wrap:wrap;gap:12px 24px;padding-left:1.25em">'+items+'</ul></div></section>';
}

const legalRoot='/legal-information',legalArticles=JSON.parse(fs.readFileSync('src/data/protect-legal-library.json','utf8')),publishedCases=JSON.parse(fs.readFileSync('src/data/protect-published-cases.json','utf8'));
legalArticles.push(JSON.parse(fs.readFileSync('scripts/release-articles.json','utf8')).protect);
import {updateLibrary,guideNote} from './center-updates.mjs'
updateLibrary('protect',legalArticles)
allowed.add(legalRoot);for(const a of legalArticles){a.path=legalRoot+'/'+a.slug;allowed.add(a.path);}
const legacyGuides={'evidence':'evidence-without-recording','investigation':'first-investigation','appeal':'police-objection','trial':'victim-trial','settlement':'settlement-and-damages','damages':'settlement-and-damages','cost-recovery':'legal-cost-recovery','false-accusation':'false-report-response','statute-of-limitations':'delayed-report'};
const guideTarget=p=>p.startsWith(roots[1]+'/guide/')&&legacyGuides[p.split('/').at(-1)]?legalRoot+'/'+legacyGuides[p.split('/').at(-1)]:null;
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
function guideSection(items){return '<section class="bp-section bp-tinted" id="bp-guides"><div class="bp-wrap"><div class="bp-heading"><div><h2>지금 필요한 절차부터.</h2><p>현재 상황에서 무엇을 준비해야 하는지 확인하세요.</p></div><a href="'+legalRoot+'">성범죄 법률정보 전체 보기 ↗</a></div><div class="bp-guide-grid">'+items.map(([href,title,description])=>'<a class="bp-guide-card" href="'+esc(href)+'"><strong>'+esc(title)+'</strong><p>'+esc(description)+'</p><span>안내 보기 ↗</span></a>').join('')+'</div></div></section>'}
function shell(html,url){const isProtect=url.startsWith('/centers/sexual-crime')||url.startsWith('/centers/news'),isFinance=url.startsWith('/centers/financial-fraud'),isJustice=url.startsWith('/centers/general-crime'),isCenter=isProtect||isFinance||isJustice;const base=isProtect?roots[1]:isFinance?roots[2]:isJustice?roots[3]:roots[0], groups=isProtect?protectGroups:isFinance?financeGroups:isJustice?justiceGroups:null;
 const nav='<header class="bp-header"><a class="brand" href="/"><img alt="법률사무소 로앤이" width="453" height="95" src="/renewal/assets/logo.svg"/></a><button class="bp-menu-button" aria-controls="bp-navigation" aria-expanded="false" type="button">메뉴 <span aria-hidden="true">☷</span></button><button type="button" class="bp-overlay" aria-label="메뉴 닫기" tabindex="-1"></button><nav id="bp-navigation" class="bp-nav" aria-label="주 메뉴"><button type="button" class="bp-menu-close">필요한 안내를 찾아보세요 <span aria-hidden="true">✕</span></button><a href="/centers/sexual-crime#bp-about">센터 소개</a><a href="'+(isProtect?'/centers/sexual-crime#bp-lawyers':isFinance?'/lawyers/roh-chaeeun':'/lawyers')+'">변호사 소개</a>'+navGroup(isCenter?'피해 유형':'전문센터',isCenter?groups.flatMap(g=>g[1]):centers)+navGroup('절차 안내',(isProtect?guideItems:generalGuide).map(g=>g.slice(0,2)))+'<a href="'+base+'#cases">수행 사례</a>'+navGroup('뉴스·칼럼',[['/centers/sexual-crime#bp-editorial','저서·언론 인터뷰'],['/centers/news','언론 보도']])+'<a href="'+legalRoot+'">법률정보</a><a class="bp-nav-cta" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a class="bp-nav-phone" href="tel:0322078788">032-207-8788</a></nav></header>';
 html=html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/,nav);
 html=html.replace(/<body(?:\s+class="([^"]*)")?([^>]*)>/,(_,cls='',attrs)=>'<body class="'+cls+' botanical-preview"'+attrs+'>');
 html=html.replace(/<meta\b[^>]*name=["']robots["'][^>]*>/gi,'').replace(/<meta\b[^>]*(?:site-verification|msvalidate\.01)[^>]*>/gi,'');
 html=html.replace(/<\/head>/,'<meta name="robots" content="'+(release?'index,follow':'noindex,nofollow')+'"/><link rel="stylesheet" href="/renewal/botanical-preview.css"/></head>');
 html=html.replace(/<script\b[^>]*src=["'][^"']*(?:analytics|topic-clusters)\.js["'][^>]*><\/script>/gi,'').replace(/\sdata-victim-live-center="[^"]*"/g,'');
 if(roots.includes(url))html=html.replace(/<script\b[^>]*src=["']\/renewal\/victim-preview\.js["'][^>]*><\/script>/gi,'');
 const kakaoFloat='<a class="renewal-kakao" href="https://pf.kakao.com/_YxgWxcn/chat" target="_blank" rel="noopener noreferrer" aria-label="기타 문의 · 카카오톡 (새 창)"><span class="renewal-kakao-label">기타 문의</span><svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28"><path fill="currentColor" d="M14 4C8.477 4 4 7.477 4 11.667c0 2.7 1.737 5.067 4.36 6.433-.14.507-.9 3.267-.933 3.5 0 0-.02.167.087.233.107.067.233.033.233.033.307-.043 3.56-2.327 4.12-2.733.7.1 1.413.2 2.133.2 5.523 0 10-3.477 10-7.667S19.523 4 14 4z"/></svg></a>';
 html=html.replace(/<\/body>/,(html.includes('class="renewal-kakao"')?'':kakaoFloat)+'<script defer src="/renewal/botanical-preview.js"></script></body>');
 return html.replace(/(<a\b[^>]*\bhref=")([^"]+)(")/g,(_,pre,href,post)=>{const raw=clean(href);if(raw==='/centers/columns'||raw==='/blog')return pre+legalRoot+post;if(guideTarget(raw))return pre+guideTarget(raw)+post;if(raw.startsWith('/cases/')){const r=relationship.find(r=>decodeURIComponent(r.href)===decodeURIComponent(raw));if(r)return pre+r.localPath+post;}if(raw.startsWith('/centers/sexual-crime#'))return pre+'/'+raw.slice('/centers/sexual-crime'.length)+post;if(raw==='/centers/sexual-crime')return pre+'/'+post;if(raw==='/')return pre+'/'+post;if(raw==='/#lawyers')return pre+'/lawyers/lee-yurim'+post;if(!raw.startsWith('/')||raw.startsWith('//')||raw.startsWith('/renewal/')||raw.startsWith('/images/'))return pre+href+post;const [p]=raw.split(/[?#]/);if(p==='/consultation')return pre+origin+href+post;return pre+(allowed.has(p)?href:origin+href)+post});
}
const archive=read('/centers/cases');
const records=new Map();
const record=(href,group,category,result,title,outcomes='',summary='',author='')=>{if(!href||!title)return;let key;try{key=decodeURIComponent(href)}catch{key=href}if(!records.has(key))records.set(key,{href,group,category,result,title,outcomes,summary,author})};
for(const [slug,c] of Object.entries(publishedCases)){if(c.native)record('/cases/'+slug,c.group,c.category,c.result,c.title,c.result,c.summary,c.author);}
for(const m of archive.matchAll(/<article class="archive-entry" data-group="([^"]+)" data-outcomes="([^"]*)">([\s\S]*?)<\/article>/g)){
 const b=m[3],a=b.match(/<h2><a href="([^"]+)">([\s\S]*?)<\/a><\/h2>/);if(!a)continue;record(a[1],m[1],strip(b.match(/<span class="archive-tag">([\s\S]*?)<\/span>/)?.[1]||m[1]),strip(b.match(/<strong class="archive-result">([\s\S]*?)<\/strong>/)?.[1]||''),strip(a[2]),m[2],strip(b.match(/<p>([\s\S]*?)<\/p>/)?.[1]||''),strip(b.match(/<div class="archive-meta">([^<]+)/)?.[1]||''));
}
for(const [i,url] of roots.entries()){if(!i)continue;const group=['','관계','금융','종합'][i];for(const m of read(url).matchAll(/<a class="victim-case-tile" href="([^"]+)">([\s\S]*?)<\/a>/g)){const b=m[2];const result=strip(b.match(/<strong[^>]*>([\s\S]*?)<\/strong>/)?.[1]||'');record(m[1],group,strip(b.match(/<span class="victim-tile-category">([\s\S]*?)<\/span>/)?.[1]||group),result,strip(b.match(/<h3>([\s\S]*?)<\/h3>/)?.[1]||''),result)}}
const relationship=[...records.values()].filter(r=>r.group==='관계');
for(const r of relationship){const slug=r.href.match(/^\/cases\/([a-z0-9-]+)$/)?.[1]||'case-'+createHash('sha256').update(decodeURIComponent(r.href)).digest('hex').slice(0,12);r.localPath=publishedCases[slug]?.native?r.href:'/centers/cases/'+slug;allowed.add(r.localPath);}
allowed.add('/centers/cases');
const proofCases=relationship.filter(r=>/실형|접근금지/.test(r.outcomes)).slice(0,2).concat(relationship.filter(r=>/기소/.test(r.result)).slice(0,1));
const caseCard=r=>'<a class="bp-proof-card" href="'+esc(r.localPath)+'"><span>'+esc(r.category)+'</span><strong>'+esc(r.result)+'</strong><p>'+esc(r.title)+'</p><small>사례 보기 ↗</small></a>';
function proof(){return '<section class="bp-section bp-proof" id="bp-proof"><div class="bp-wrap"><div class="bp-heading"><div><h2>실제 수행 기록으로 확인해요.</h2><p>대표 사례 '+proofCases.length+'건을 먼저 만나보세요.</p></div><a href="#cases">전체 수행 사례 ↗</a></div><div class="bp-proof-grid">'+proofCases.map(caseCard).join('')+'</div><p class="bp-note">기소는 유죄 확정이 아니며, 개별 사건의 결과는 달라질 수 있어요.</p></div></section>'}
function cases(group){const list=[...records.values()].filter(r=>!group||r.group===group);const outcomes=[...new Set(list.flatMap(r=>r.outcomes.split('|').filter(Boolean)))];const months=[...new Set(list.map(r=>caseSource(r)?.registered?.slice(0,7)).filter(Boolean))].sort().reverse();return '<section class="case-section victim-case-section bp-case-section" id="cases"><div class="bp-wrap"><div class="bp-heading"><div><h2>실제 수행 사례</h2><p>로앤이가 공개한 피해자 대리 기록입니다. 사건별 결과는 달라질 수 있습니다.</p></div><a href="/centers/cases">센터 전체 사례 ↗</a></div><div class="bp-case-controls"><input aria-label="사건 검색" type="search" placeholder="사건명 또는 결과 검색"/><select aria-label="사건 결과 선택"><option value="">전체 결과</option>'+outcomes.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select><select data-case-month aria-label="기존 사이트 등록월"><option value="">전체 등록월</option>'+months.map(m=>'<option>'+esc(m)+'</option>').join('')+'</select><span class="bp-case-count" aria-live="polite">'+list.length+'건의 공개 사례</span></div><div class="victim-case-tiles">'+list.map(r=>'<a class="victim-case-tile" data-outcomes="'+esc(r.outcomes)+'" data-month="'+esc(caseSource(r)?.registered?.slice(0,7)||'')+'" href="'+esc(r.localPath||r.href)+'"><span class="victim-tile-category">'+r.category+'</span><strong class="victim-tile-result">'+r.result+'</strong><h3>'+r.title+'</h3><span class="victim-tile-link">사례 상세보기 <span aria-hidden="true">↗</span></span></a>').join('')+'</div><p class="bp-case-empty" hidden>조건에 맞는 사례가 없습니다.</p><div class="victim-case-more"><button type="button" class="victim-case-more-button" hidden aria-expanded="false">더 많은 사례 보기 +</button></div></div></section>'}
function hero(key){const c={protect:['성범죄·관계폭력','피해자 전문센터','이유림','lee-yurim','지금까지 혼자 버텨오느라 많이 힘드셨죠.','성폭력·불법촬영·스토킹·교제폭력 피해의 증거부터 고소와 권리 회복까지 함께해요.'],finance:['금융·재산범죄','피해자 전문센터','노채은','roh-chaeeun','막막한 마음, 혼자 감당하지 마세요.','투자사기·보이스피싱·전세사기·횡령·배임 피해의 형사 고소와 재산 회복을 함께 검토합니다.'],justice:['종합범죄','피해자 전문센터','이유림 · 노채은','duo','어떤 피해도 혼자 감당하실 필요는 없어요.','폭행·상해·학교폭력·가정폭력 이혼과 범죄피해 유족 등 다양한 피해에 필요한 법률 절차를 검토합니다.']}[key];const duo=c[3]==='duo',photo=duo?'/renewal/assets/partners-cutout.png':'/renewal/assets/portraits/'+c[3]+'.webp',profile=duo?'/lawyers':'/lawyers/'+c[3];return '<section class="bp-hero" id="bp-about"><div class="bp-hero-copy"><p class="bp-hero-kicker">ROH &amp; LEE · '+key.toUpperCase()+'</p><h1>'+c[0]+'<span>'+c[1]+'</span></h1><p class="bp-hero-lead">'+c[4]+'</p><p>'+c[5]+'<br/>국내 최초의 종합 피해자 전문 로펌에서 출발한 로앤이.</p>'+(key==='protect'?'<div class="bp-hero-promise"><strong>처음 상담한 대표변호사, 끝까지 함께해요.</strong><span>담당자 변경 없이 대표·파트너변호사가 직접 진행해요.</span></div>':'')+'<div class="bp-hero-actions"><a class="bp-cta" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a class="bp-booking-link" href="'+booking+'" target="_blank" rel="noopener noreferrer">전화 및 방문상담 예약하기 ↗</a></div></div><figure class="'+(duo?'bp-duo':'')+'"><img src="'+photo+'" alt="'+c[2]+' 대표변호사" fetchpriority="high"/><figcaption>대표변호사<strong>'+c[2]+'</strong><a href="'+profile+'">프로필 보기 ↗</a></figcaption></figure></section>'}
const shortcuts='<div class="bp-shortcuts" aria-label="센터 주요 안내">'+[['#bp-types','피해 유형'],['#bp-guides','절차 가이드'],['#cases','실제 수행 사례'],['#bp-lawyers','변호사 소개']].map(x=>anchor(...x)).join('')+'</div>';
const contact='<section class="contact" id="contact"><h2>당신의 이야기를 듣겠습니다.</h2><p>대표변호사가 직접 상담하고, 대표변호사와 파트너변호사가 사건을 직접 진행해요.</p><div class="actions"><a class="pill" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a class="text-link" href="'+booking+'" target="_blank" rel="noopener noreferrer">전화 및 방문상담 예약하기 ↗</a><a class="text-link" href="tel:0322078788">032-207-8788</a></div></section>';
function section(html,p){return [...html.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(x=>x[0]).find(p)||''}
function home(html){let dir=section(html,s=>s.includes('id="subcenters"'));dir=dir.replace('class="hub-centers"','class="hub-centers bp-office-centers"');const oldDir=section(html,s=>s.includes('id="subcenters"')),oldCases=section(html,s=>s.includes('id="cases"'));html=html.replace(oldDir,'').replace(oldCases,'');const manifesto=section(html,s=>s.startsWith('<section class="manifesto"'));html=html.replace(manifesto,manifesto+dir+cases(null));html=html.replace('<section class="intro">','<section class="intro" id="bp-about">');return html}
function welcome(key){
 const message={protect:'지금 당장 모든 것을 설명하지 않으셔도 괜찮아요. 증거와 고소 절차, 피해자 보호부터 차근차근 함께 살펴볼게요.',finance:'피해 사실을 알게 된 뒤의 불안과 막막함을 혼자 감당하지 마세요. 지금 확보할 수 있는 자료와 회수에 필요한 절차부터 함께 살펴봐요.',justice:'당신이 겪은 일과 마음을 함부로 판단하지 않을게요. 어떤 절차가 필요한지, 어디서부터 시작할지 함께 고민해요.'}[key];
 return '<section class="bp-welcome" id="support-cards"><div class="bp-welcome-inner"><h2>혼자서 애쓰지 않으셔도 돼요.</h2><p>'+message+'</p><div class="bp-welcome-actions"><a class="bp-cta" href="#bp-guides">절차부터 알아볼게요 ↗</a><a class="bp-gentle" href="#contact">이야기 나눠보기 ↗</a></div></div></section>'
}
function protectLawyers(){
 const people=[
 ['lee-yurim','이유림','대표변호사 · 성범죄·관계폭력 센터 총괄',['서울지방변호사회 국선변호사','부천오정경찰서 집시자문위원회 위원','인천가정법원 양성평등심의위원회 위원','충북대학교 법학전문대학원 전문석사'],'/lawyers/lee-yurim'],
 ['roh-chaeeun','노채은','대표변호사',['부천도시공사 인사위원','인천지방법원 부천지원 마을변호사','한국소비자원 소송지원 변호사','경북대학교 법학전문대학원 전문석사'],'/lawyers/roh-chaeeun'],
 ['kim-jueun','김주은','파트너변호사',['법률사무소 로앤이 파트너변호사'],'']
 ];
 return '<section class="bp-section bp-credential-section" id="bp-lawyers"><div class="bp-wrap"><div class="bp-heading"><h2>로앤이의 변호사를 소개해요.</h2></div><aside class="bp-counsel-promise" aria-label="담당 변호사 직접 수행 원칙"><div><p class="bp-counsel-lead">대표변호사 상담 후</p><h3>담당자가 바뀌지 않아요.</h3></div><p class="bp-counsel-detail">로앤이의 모든 사건은 <strong>대표변호사·파트너변호사가 직접 진행해요.</strong></p></aside><div class="bp-people">'+people.map(([slug,name,role,items,link])=>'<article class="bp-person"><div class="bp-person-photo"><img src="/renewal/assets/portraits/'+slug+'.webp" alt="'+name+' 변호사" loading="lazy" width="480" height="600"/></div><div class="bp-person-body"><p class="bp-person-role">'+role+'</p><h3>'+name+'</h3><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(link?'<a href="'+link+'">전체 이력 보기 ↗</a>':'')+'</div></article>').join('')+'</div></div></section>';
}
function protectCommunication(){
 const voices=section(read('/centers'),s=>s.includes('aria-labelledby="voices-title"'));
 const excerpts=[...voices.matchAll(/<li class="voice-card">([\s\S]*?)<\/li>/g)].map(m=>m[1]);
 const reviews=section(read('/centers'),s=>s.includes('aria-labelledby="lawtalk-home-title"'));
 const reviewCards=[...reviews.matchAll(/<li class="lawtalk-card">([\s\S]*?)<\/li>/g)].map(m=>m[1]);
 const carousel=(id,title,items)=>`<div class="bp-review-carousel" data-review-carousel><div class="bp-conversation-heading"><h3>${title}</h3><div class="bp-review-nav"><button type="button" data-review-prev aria-label="이전 카드" aria-controls="${id}">←</button><button type="button" data-review-next aria-label="다음 카드" aria-controls="${id}">→</button></div></div><div class="bp-review-track" id="${id}" tabindex="0" role="region" aria-label="${title} — 좌우로 넘겨보세요">${items.join('')}</div><div class="bp-review-foot"><span>좌우로 넘겨보세요</span><span data-review-status aria-live="polite">1 / ${items.length}</span></div></div>`;
 const chats=excerpts.map(v=>'<article class="bp-real-conversation">'+v.replace(/<div class="voice-card-top">[\s\S]*?<\/div>/,'')+'</article>');
 const lawtalk=reviewCards.map(v=>'<article class="bp-lawtalk-review">'+v+'</article>');
 return `<section class="bp-section bp-communication" id="bp-communication"><div class="bp-wrap"><div class="bp-heading"><div><h2>선임한 뒤에도, 언제든 곁에 있을게요.</h2><p>사건이 진행되는 동안 궁금한 일이 생기면 혼자 고민하지 마세요.</p></div></div><div class="bp-communication-grid"><article class="bp-contact-card"><span class="bp-contact-icon" aria-hidden="true">☎</span><h3>변호사 휴대폰 번호 안내</h3><p>선임 후 담당 변호사의 휴대폰 번호를 직접 안내해 드려요. 필요한 순간에 변호사와 바로 연락하실 수 있어요.</p></article><article class="bp-contact-card"><span class="bp-contact-icon" aria-hidden="true">24h</span><h3>카카오톡 단체방 · 24시간 응답</h3><p>착수금 입금 확인 후 로앤이 변호사 전원이 참여하는 카카오톡 단체방을 열어 드려요. 밤낮으로 문의에 답해 드릴게요.</p><p style="margin-top:12px">피해자 사건은 형사사법포털(KICS·킥스)을 통해서도 진행 상황을 확인하기 어려운 경우가 있어요. 로앤이는 <strong>수사기관에 정기적으로 직접 연락하여 사건 경과를 파악하고, 카카오톡 단체방에 계속해서 진행 상황을 공유해요.</strong></p></article></div> ${carousel('bp-chat-rail','실제로 의뢰인과 나눈 대화예요.',chats)}<p class="bp-communication-note">실제 대화 일부를 기존 홈페이지에서 발췌했어요. 개인정보와 사건 식별 정보는 제외했으며, 재판·수사 일정에 따라 답변 시점은 달라질 수 있어요.</p>${carousel('bp-lawtalk-rail','로톡에 남겨주신 상담 후기예요.',lawtalk)}<p class="bp-communication-note">기존 홈페이지에 공개된 로톡 상담 후기의 일부를 발췌했어요. 작성자 정보는 표시하지 않으며, 각 후기의 원문 링크에서 자세한 내용을 확인할 수 있어요. 개별 상담 경험은 사건 결과를 보장하지 않아요.</p></div></section>`;
}

const newsRoot='/centers/news',newsOrigin='https://rohandlee-protect.com';
const pressTemplate=read(newsRoot);
const pressRecords=[
 {slug:'2026-11-04-joongang-relationship-violence',date:'2026-11-04',media:'중앙일보',category:'피해자 대리',title:'직장 동료 성폭력·교제폭력·스토킹 혐의 송치',summary:'성폭력 이후 폭행과 협박, 스토킹 피해가 이어졌다는 사건을 보도했어요. 경찰의 불구속 송치와 법원의 접근금지 조치가 기사에 담겼어요.',source:'https://n.news.naver.com/article/025/0003562652?sid=102',caseGroup:'동일 사건의 관련 보도',firmCase:true},
 {slug:'2026-11-03-weekly-chosun-relationship-violence',date:'2026-11-03',media:'주간조선',category:'피해자 대리',title:'성폭력 이후 협박·스토킹 피해 사건 검찰 송치',summary:'직장 동료 사이에서 발생한 성폭력 및 관계폭력 혐의와 경찰 송치, 피해자 보호를 위한 잠정조치를 다룬 기사예요.',source:'https://n.news.naver.com/article/053/0000062816?sid=102',caseGroup:'동일 사건의 관련 보도',firmCase:true}
];
const mediaSlug={'로톡뉴스':'lawtalknews','중앙일보':'joongang','뉴데일리':'newdaily','메가경제':'megaeconomy','머니투데이':'moneytoday','여성조선':'woman-chosun','YTN':'ytn','한겨레':'hani','에듀동아':'edu-donga','액터스뷰':'actorsview','로이슈':'lawissue','스타데일리뉴스':'stardailynews','이슈메이커':'issuemaker'};
for(const m of pressTemplate.matchAll(/<article class="media-entry">([\s\S]*?)<\/article>/g)){
 const html=m[1], date=html.match(/<time datetime="([^"]+)"/)?.[1], media=strip(html.match(/<div class="media-meta">[\s\S]*?<span>([\s\S]*?)<\/span>/)?.[1]||''), category=strip(html.match(/<span class="media-category">([\s\S]*?)<\/span>/)?.[1]||''), a=html.match(/<h2><a href="([^"]+)"[^>]*>([\s\S]*?)<\/a><\/h2>/),summary=strip(html.match(/<p>([\s\S]*?)<\/p>/)?.[1]||'');
 if(!a||!date||!media||!summary)continue;
 const source=clean(a[1]),slug=date+'-'+(mediaSlug[media]||'press');
 const extras=[...html.matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(x=>({url:clean(x[1]),label:strip(x[2])})).filter(x=>x.url!==source);
 pressRecords.push({slug,date,media,category,title:clean(strip(a[2])),summary:warmText(summary.replace(/기사\.$/,'기사예요.').replace(/보도\.$/,'보도예요.').replace(/인터뷰\.$/,'인터뷰예요.').replace(/방송\.$/,'방송이에요.').replace(/소식\.$/,'소식이에요.')),source,extras});
}
const additionalPress = [
  {
    "slug": "2026-11-19-lawtalknews-velaejme9olj",
    "date": "2026-11-19",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "포트홀 사고 피해, 과실비율과 손해배상은 어떻게 판단할까요?",
    "summary": "이유림 변호사가 도로 하자로 인한 사고에서 과실비율을 다투기 위한 현장 사진, 진료기록과 사고 자료의 중요성을 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/VELAEJME9OLJ"
  },
  {
    "slug": "2026-07-10-lawtalknews-ywhropi4jexl",
    "date": "2026-07-10",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "성형수술 가격 후기와 명예훼손 고소, 소비자의 대응",
    "summary": "이유림 변호사가 실제 결제자료와 견적서의 중요성, 병원 측 연락을 증거로 보존할 필요성을 짚었어요.",
    "source": "https://lawtalknews.co.kr/article/YWHROPI4JEXL"
  },
  {
    "slug": "2026-07-09-lawtalknews-1nqi4jrpo7dh",
    "date": "2026-07-09",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "온라인 게임에서 성적 비하를 당했다면? 모욕과 통매음 쟁점",
    "summary": "이유림 변호사가 다툼의 경위와 반복적이고 구체적인 성적 발언이 통신매체이용음란죄 판단에 미칠 수 있는 영향을 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/1NQI4JRPO7DH"
  },
  {
    "slug": "2026-06-28-lawtalknews-4hrk1h2bxfw3",
    "date": "2026-06-28",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "약혼 파기 피해와 예식장 비용, 손해배상 쟁점",
    "summary": "노채은 변호사가 약혼 관계를 알고도 파혼에 영향을 미친 제3자의 책임을 판단할 때 살펴볼 사정을 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/4HRK1H2BXFW3"
  },
  {
    "slug": "2025-11-25-lawtalknews-2ugxbvugneuo",
    "date": "2025-11-25",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "원청 부도와 하도급 공사대금 피해, 발주처 책임",
    "summary": "이유림 변호사가 공공기관 발주처의 선금 관리 및 감독 의무와 손해배상 책임의 쟁점을 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/2UGXBVUGNEUO"
  },
  {
    "slug": "2025-11-05-lawtalknews-k0jw09rg3d36",
    "date": "2025-11-05",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "인스타그램 스토리와 DM에서 발생한 명예훼손·모욕",
    "summary": "이유림 변호사가 SNS에서 구체적인 허위사실을 유포해 타인의 사회적 평가를 훼손하는 행위의 법적 쟁점을 분석했어요.",
    "source": "https://lawtalknews.co.kr/article/K0JW09RG3D36"
  },
  {
    "slug": "2025-10-28-lawtalknews-dasrtwor2eej",
    "date": "2025-10-28",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "대여금 미반환과 온라인 명예훼손 피해의 법률 대응",
    "summary": "이유림 변호사가 채무자 소재를 알 수 없을 때의 민사소송 절차와 판결 이후 피해금 회복 경로를 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/DASRTWOR2EEJ"
  },
  {
    "slug": "2025-10-23-lawtalknews-isi09d2s1mp5",
    "date": "2025-10-23",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "허위 스토킹·협박 고소와 무고죄 판단의 쟁점",
    "summary": "이유림 변호사가 무고죄 판단에서 협박 관련 주관적 감정과 객관적 허위사실을 구분하는 어려움을 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/ISI09D2S1MP5"
  },
  {
    "slug": "2025-10-23-lawtalknews-abj7b07lff8z",
    "date": "2025-10-23",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "대학 비리 고발 이후 보복성 수사와 증거능력 쟁점",
    "summary": "이유림 변호사가 공익적 문제 제기 이후 형사사건에 휘말린 교직원 사례에서 위법하게 수집된 증거를 다투는 문제를 짚었어요.",
    "source": "https://lawtalknews.co.kr/article/ABJ7B07LFF8Z"
  },
  {
    "slug": "2025-10-23-lawtalknews-jguod97a0ep2",
    "date": "2025-10-23",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "이별 후 반복 연락과 주거침입, 스토킹 피해 대응",
    "summary": "이유림 변호사가 상대방의 명백한 접근 거부 의사에도 주거에 침입한 행위의 위법성에 관한 의견을 전했어요.",
    "source": "https://lawtalknews.co.kr/article/JGUOD97A0EP2"
  },
  {
    "slug": "2025-10-22-lawtalknews-z0y5q0g5y85q",
    "date": "2025-10-22",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "장기 별거와 협박으로 인한 이혼, 혼인관계 파탄 판단",
    "summary": "이유림 변호사가 과거의 이혼 요구 등 혼인관계 파탄을 판단할 수 있는 사정을 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/Z0Y5Q0G5Y85Q"
  },
  {
    "slug": "2025-10-20-lawtalknews-elmzuyro63zk",
    "date": "2025-10-20",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "허위 성매매 소문으로 인한 명예훼손과 피해 회복",
    "summary": "이유림 변호사가 허위 소문으로 정신적·사회적 피해를 입은 사람이 사과와 재발 방지, 합의 등을 통해 명예를 회복하는 문제를 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/ELMZUYRO63ZK"
  },
  {
    "slug": "2025-10-01-lawtalknews-80rar7fch3gp",
    "date": "2025-10-01",
    "media": "로톡뉴스",
    "category": "법률 의견",
    "title": "숙박시설 하자로 다친 피해자, 손해배상을 위한 증거",
    "summary": "이유림 변호사가 현장 사진과 영상, 목격자 진술을 조기에 확보하는 일이 중요하다고 설명했어요.",
    "source": "https://lawtalknews.co.kr/article/80RAR7FCH3GP"
  },
  {
    "slug": "2026-07-18-weekly-donga-supplementary-investigation",
    "date": "2026-07-18",
    "media": "주간동아",
    "category": "법률 의견",
    "title": "검찰 보완수사권 폐지 논의와 범죄 피해자의 권리구제 우려",
    "summary": "노채은 대표변호사가 경찰 수사의 역량을 보완할 대책 없이 검찰의 직접 보완수사권을 없앨 경우 발생할 수 있는 피해자 권리구제의 공백에 관해 의견을 전했어요.",
    "source": "https://weekly.donga.com/society/article/all/11/6309796/1"
  }
];
for(const n of additionalPress){if(!pressRecords.some(x=>x.source===n.source))pressRecords.push(n);}
const nanaPress=pressRecords.find(n=>n.source.includes('2026062413283524259'));
if(nanaPress){nanaPress.title='나나 정당방위와 불법촬영 피해자의 방어권';nanaPress.summary='이유림·노채은 변호사가 정당방위의 상당성 기준, 나나법 입법 논의와 디지털 성범죄 피해자의 방어권에 관해 의견을 전했어요.';}
pressRecords.sort((a,b)=>b.date.localeCompare(a.date));
for(const n of pressRecords){n.path=newsRoot+'/'+n.slug;allowed.add(n.path);}
function newsCards(list){return '<div class="bp-news-grid">'+list.map(n=>`<article class="bp-news-card" data-media="${esc(n.media)}" data-topic="${esc(n.category)}" data-person="${esc(n.title+' '+n.summary)}" data-month="${n.date.slice(0,7)}"><a href="${n.path}" class="bp-news-card-link"><div class="bp-news-meta"><span>${esc(n.firmCase?"로앤이 수행 사건":n.category)}</span><span>${esc(n.media)}</span></div><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><div class="bp-news-date"><time datetime="${n.date}">${n.date.replaceAll('-','.')}</time><span>자세히 보기 ↗</span></div></a></article>`).join('')+'</div>';}
function protectNews(){return `<section class="bp-section bp-news-home" id="bp-news"><div class="bp-wrap"><div class="bp-heading"><div><h2>뉴스·언론 보도</h2><p>로앤이의 피해자 대리와 법률 활동 소식을 만나보세요.</p></div><a href="${newsRoot}">전체 뉴스 ${pressRecords.length}건 ↗</a></div>${newsCards([...pressRecords.filter(n=>n.firmCase).slice(0,2),...pressRecords.filter(n=>n.slug.includes('weekly-donga-supplementary')||n===nanaPress),...pressRecords.filter(n=>/1nqi4jrpo7dh|jguod97a0ep2/.test(n.slug))].slice(0,4))}</div></section>`;}
function pressList(html){return html.replaceAll('https://lawfirmrohandlee.com/centers/news',newsOrigin+newsRoot).replace(/<main>[\s\S]*?<\/main>/,`<main><section class="bp-section bp-news-list" id="bp-news"><div class="bp-wrap"><div class="bp-news-breadcrumb"><a href="/centers/sexual-crime">성범죄·관계폭력 피해자 전문센터</a> / 뉴스</div><div class="bp-heading"><div><h1>로앤이 뉴스·언론 보도</h1><p>피해자 대리 활동, 언론 인터뷰와 법률 의견을 확인해 보세요.</p></div><a href="/legal-information">성범죄 법률정보 ↗</a></div><div class="bp-news-toolbar"><label><span>기사 검색</span><input type="search" placeholder="언론사, 제목, 주제 검색" data-news-search/></label><label><span>언론사</span><select data-news-media aria-label="언론사"><option value="">전체 언론사</option>${[...new Set(pressRecords.map(n=>n.media))].sort().map(x=>`<option>${esc(x)}</option>`).join('')}</select></label><label><span>주제</span><select data-news-topic aria-label="보도 주제"><option value="">전체 주제</option>${[...new Set(pressRecords.map(n=>n.category))].sort().map(x=>`<option>${esc(x)}</option>`).join('')}</select></label><label><span>변호사</span><select data-news-person aria-label="변호사"><option value="">전체 변호사</option><option>이유림</option><option>노채은</option></select></label><label><span>보도월</span><select data-news-month aria-label="보도월"><option value="">전체 기간</option>${[...new Set(pressRecords.map(n=>n.date.slice(0,7)))].map(x=>`<option>${x}</option>`).join('')}</select></label><span data-news-count aria-live="polite">${pressRecords.length}건의 보도</span></div>${newsCards(pressRecords)}<p data-news-empty hidden>검색 조건에 맞는 기사가 없어요.</p><p class="bp-news-note">언론 보도 내용을 요약한 소개 제목이에요. 기사 원문은 해당 언론사에서 확인해 주세요. 수사 단계의 혐의와 송치 결과는 유죄 확정을 의미하지 않아요.</p></div></section></main>`).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:'로앤이 뉴스·언론 보도',url:newsOrigin+newsRoot,mainEntity:{'@type':'ItemList',numberOfItems:pressRecords.length,itemListElement:pressRecords.map((n,i)=>({'@type':'ListItem',position:i+1,name:n.title,url:newsOrigin+n.path}))}})+'</script>');}
function pressDetail(n){
 const title=n.title+' | '+n.media+' 보도 | 로앤이',canonical=newsOrigin+n.path,desc=n.summary;
 const schema={'@context':'https://schema.org','@type':'WebPage',name:title,url:canonical,description:desc,about:{'@type':'Thing',name:n.category},citation:{'@type':'NewsArticle',headline:n.title,url:n.source,datePublished:n.date,publisher:{'@type':'Organization',name:n.media}}};
 const main=`<main><section class="bp-section bp-news-detail"><div class="bp-wrap"><div class="bp-news-breadcrumb"><a href="${newsRoot}">뉴스·언론 보도</a> / ${esc(n.media)}</div><article class="bp-news-detail-card"><div class="bp-news-meta"><span>${esc(n.category)}</span><span>${esc(n.media)} · ${n.date.replaceAll('-','.')}</span></div><h1>${esc(n.title)}</h1><p>${esc(n.summary)}</p>${n.firmCase?'<div class="bp-news-case-note"><strong>로앤이 수행 사건</strong><p>로앤이가 피해자 측을 대리한 사건으로 소개해요. 주간조선과 중앙일보는 동일 사건의 경찰 송치와 피해자 보호 조치를 각각 보도했어요. 이러한 절차상 결과는 유죄 확정을 뜻하지 않아요.</p></div>':''}<a class="bp-cta" href="${esc(n.source)}" target="_blank" rel="noopener noreferrer">${esc(n.media)} 기사 원문 읽기 ↗</a>${(n.extras||[]).map(e=>'<a class="bp-gentle" target="_blank" rel="noopener noreferrer" href="'+esc(e.url)+'">'+esc(e.label)+'</a>').join('')}<p class="bp-news-note">이 페이지는 언론 보도의 요약 소개이며 기사 전문을 전재하지 않아요.</p></article><a class="bp-gentle bp-back-news" href="${newsRoot}">← 뉴스 전체 보기</a></div></section></main>`;
 let html=pressTemplate.replace(/<main>[\s\S]*?<\/main>/,main).replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(title)+'</title>').replace(/<meta name="description" content="[^"]*"\/>/,'<meta name="description" content="'+esc(desc)+'"/>').replace(/<link href="[^"]*" rel="canonical"\/>/,'<link rel="canonical" href="'+canonical+'"/>').replace(/<meta property="og:title" content="[^"]*"\/>/,'<meta property="og:title" content="'+esc(title)+'"/>').replace(/<meta property="og:description" content="[^"]*"\/>/,'<meta property="og:description" content="'+esc(desc)+'"/>').replace(/<meta property="og:url" content="[^"]*"\/>/,'<meta property="og:url" content="'+canonical+'"/>').replace(/<meta name="twitter:title" content="[^"]*"\/>/,'<meta name="twitter:title" content="'+esc(title)+'"/>').replace(/<meta name="twitter:description" content="[^"]*"\/>/,'<meta name="twitter:description" content="'+esc(desc)+'"/>').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify(schema)+'</script>');
 return warmPage(shell(html,n.path));
}

function protectInterview(){
 return `<section class="bp-section bp-interview-top" id="bp-interview"><div class="bp-wrap"><article class="bp-feature bp-press"><figure><img src="/renewal/assets/partners-cutout.png" alt="로앤이 이유림·노채은 대표변호사" loading="lazy"/></figure><div class="bp-feature-copy"><p class="bp-feature-label">여성조선 · 2026.05.04 인터뷰</p><h2>국내 최초의 종합 피해자 전문로펌 로앤이</h2><div class="bp-women-team"><strong>여성조선이 소개한<br/>변호사·직원 전원 여성 로펌</strong><p>2026년 5월 4일 공개된 인터뷰에서는 로앤이를 여성 변호사와 여성 직원으로 구성된 로펌으로 소개했어요. 상담부터 사건 진행까지 세심하게 함께할게요.</p></div><p>이유림·노채은 대표변호사가 피해자 대리의 길을 선택한 이야기를 여성조선 인터뷰에서 만나보세요.</p><a class="bp-gentle" href="https://woman.chosun.com/news/articleView.html?idxno=125719">여성조선 인터뷰 원문 ↗</a></div></article></div></section>`;
}
function protectEditorial(){
 return `<section class="bp-section bp-editorial-section" id="bp-editorial"><div class="bp-wrap"><div class="bp-heading"><h2>법정 밖에서도, 피해자의 곁에 있어요.</h2></div><article class="bp-feature bp-book" id="bp-book"><figure><a href="https://www.yes24.com/product/goods/195038155"><img src="https://image.yes24.com/goods/195038155/XL" width="817" height="1200" alt="이유림·노채은 공저 피해자 감별사회 도서 표지" loading="lazy"/></a></figure><div class="bp-feature-copy"><p class="bp-feature-label">교보문고 베스트셀러 · 이유림·노채은 공저</p><h3>피해자 감별사회</h3><p class="bp-feature-intro">피해자다움을 증명하지 않아도 되는 세상을 바라며.</p><p>수사와 재판에서 반복되는 피해자에 대한 편견, 그리고 법정에서 미처 전하지 못했던 이야기를 한 권의 책에 담았어요.</p><p class="bp-source">박영사 · 2026년 출간</p><a class="bp-gentle" href="https://www.yes24.com/product/goods/195038155">책 자세히 보기 ↗</a></div></article>
 <article class="bp-feature bp-tech" id="bp-sincerity"><div class="bp-feature-copy"><p class="bp-feature-label">대표변호사가 직접 개발한 리걸테크</p><h3>진심의무게</h3><p class="bp-feature-intro">아픈 기억을 처음부터 끝까지 다시 적지 않으셔도 돼요.</p><p>이유림 대표변호사가 개발한 AI 엄벌탄원서 자동생성기예요. 사건 서류나 간단한 질문과 선택 항목을 바탕으로 탄원서 초안을 작성할 수 있어요.</p><p class="bp-tech-benefit"><strong>로앤이 의뢰인이라면</strong><br/>대표변호사의 검토와 무제한 무료 첨삭을 받을 수 있어요.</p><a class="bp-cta" href="https://lawfirmrohandlee.com/apps/sincerity">진심의무게 이용하기 ↗</a></div><figure class="bp-tech-visual"><img src="/renewal/assets/legaltech/sincerity-weight.webp" width="1536" height="750" alt="진심의무게 AI 엄벌탄원서 자동생성기 실제 서비스 화면 안내" loading="lazy"/></figure></article>

 <div class="bp-editorial-links"><a href="/centers/news">언론 보도 전체 보기 ↗</a><a href="/legal-information">성범죄 법률정보 보기 ↗</a></div></div></section>`;
}

function center(html,key){const pick=id=>section(html,s=>s.match(/^<section[^>]+>/)?.[0].includes('id="'+id+'"'));const rich=pick('victim-specialty');const group=key==='protect'?'관계':key==='finance'?'금융':'종합';const groups=key==='protect'?protectGroups:key==='finance'?financeGroups:justiceGroups;const extra=key==='protect'?section(html,s=>s.includes('<h2>관계폭력 피해자 법률지원</h2>')):key==='finance'?pick('victim-guides')+pick('case-guides'):section(html,s=>s.startsWith('<section class="media-list">')).replace('<section class="media-list">','<section class="media-list" id="issues">');const press=pick('victim-press')||(key==='justice'?section(read(roots[1]),s=>s.includes('id="victim-press"')):'');const source=section(html,s=>s.startsWith('<section class="source-guide"'));
 const main=key==='protect'?hero(key)+shortcuts+protectInterview()+proof()+typeSection(groups)+guideSection(guideItems)+legalHome()+protectLawyers()+protectCommunication()+protectEditorial()+protectNews()+faqSection()+cases(group)+protectAreaLinks()+contact:hero(key)+shortcuts+welcome(key)+typeSection(groups)+cases(group)+guideSection(key==='protect'?guideItems:generalGuide)+rich+extra+pick('issues')+pick('faq')+press+source+(pick('contact')||contact);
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
const faqItems=[
 ['증거가 부족해도 상담할 수 있나요?','네. 처음부터 모든 자료를 갖추지 않아도 괜찮아요. 남아 있는 대화, 통화, 진료 기록 등부터 살펴보고 보존할 수 있는 자료를 함께 정리해요.','/centers/sexual-crime/guide/evidence'],
 ['피해를 입은 지 오래됐는데 신고할 수 있나요?','시간이 지났더라도 바로 포기하지 마세요. 죄명, 피해 당시 상황과 시점 등에 따라 검토가 달라져요. 상담에서 신고 가능성과 남아 있는 자료를 개별적으로 확인해요.','/centers/sexual-crime/guide/investigation'],
 ['경찰 조사에 변호사가 함께 갈 수 있나요?','네. 로앤이는 피해자 조사에 동행하고 진술 준비와 필요한 의견 제출을 함께 진행해요.','/centers/sexual-crime/guide/investigation'],
 ['가해자가 보복하거나 연락하면 어떻게 하나요?','안전이 우선이에요. 긴급한 위험이 있다면 112에 신고하고, 가능한 범위에서 연락 기록을 보존해 주세요. 사건에 맞는 보호조치를 함께 검토해요.','/centers/sexual-crime/stalking'],
 ['상담 내용이나 개인 정보가 상대방에게 알려지나요?','상담 내용은 비밀유지 원칙에 따라 보호해요. 다만 수사·재판 절차에서 공개될 수 있는 정보의 범위는 사건에 따라 달라져 상담에서 별도로 안내해요.','/#contact'],
 ['무고로 맞고소당할까 봐 걱정돼요.','걱정되는 마음을 이해해요. 기억하는 사실과 자료를 구분해 정리하고 상대방의 주장이나 대응 가능성을 사건별로 검토해요. 결과를 미리 단정하지 않아요.','/centers/sexual-crime/guide/evidence'],
 ['상담비와 선임 비용은 어떻게 알 수 있나요?','상담 예약 화면에서 상담 조건을 확인하고, 선임 비용은 사건 범위와 필요한 업무에 따라 상담 후 안내받으실 수 있어요.','/#contact'],
 ['수사 진행 상황은 어떻게 알려주나요?','킥스에서 확인하기 어려운 피해자 사건은 로앤이가 수사기관에 정기적으로 직접 연락해 경과를 파악하고 카카오톡 단체방으로 공유해요.','/#bp-communication'],
 ['대표변호사와 상담한 뒤 담당자가 바뀌나요?','바뀌지 않아요. 모든 사건은 대표변호사와 파트너변호사가 직접 진행하고, 선임 후 담당 변호사 휴대폰 번호와 카카오톡 단체방을 안내해요.','/#bp-lawyers'],
 ['엄벌탄원서를 직접 쓰기 힘들어요. 도움을 받을 수 있나요?','이유림 대표변호사가 개발한 진심의무게로 초안을 작성할 수 있어요. 로앤이 의뢰인은 대표변호사 검토와 무제한 무료 첨삭을 받을 수 있어요.','/#bp-sincerity'],
 ['상대방이 합의를 요구하면 어떻게 하나요?','합의를 원하지 않는다면 직접 연락해야 한다고 느끼지 않으셔도 돼요. 서명 전 합의서의 내용과 사건에 미칠 영향을 함께 검토해요.','/centers/sexual-crime/guide/settlement'],
 ['피해자 국선변호사와 직접 선임하는 변호사는 어떻게 다른가요?','피해자 국선변호사 지원 대상과 범위는 사건별로 확인할 수 있어요. 직접 선임하는 경우에는 고소 준비부터 조사, 재판, 합의와 손해배상 등 필요한 업무 범위를 상담에서 정해요.','/centers/sexual-crime/guide/trial'],
 ['불송치나 불기소가 나오면 끝인가요?','바로 포기하지 않으셔도 돼요. 처분 내용과 통지 시점을 확인하고 가능한 후속 절차를 사건별로 검토해요.','/centers/sexual-crime/guide/appeal']
];
function faqSection(){return '<section class="bp-section bp-faq" id="faq"><div class="bp-wrap"><div class="bp-heading"><div><h2>상담 전에 궁금한 이야기.</h2><p>지금 가장 궁금한 것부터 확인해 보세요.</p></div></div><div class="bp-faq-grid">'+faqItems.map(([q,a,link])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p><a href="'+esc(link)+'">관련 안내 ↗</a></details>').join('')+'</div></div></section>'}
function localCanonical(url){return publicOrigin+(url===roots[1]||url==='/'?'':url);}
function seo(html,url){
 const canonical=localCanonical(url);
 html=html.replace(/<link\b(?=[^>]*rel=["']canonical["'])[^>]*>/gi,'').replace(/<meta\b(?=[^>]*property=["']og:url["'])[^>]*>/gi,'').replace('</head>','<link rel="canonical" href="'+canonical+'"/><meta property="og:url" content="'+canonical+'"/></head>');
 if(relationship.some(r=>r.localPath===url)||url===legalRoot||url.startsWith(legalRoot+'/'))html=html.replace(/<meta name="robots" content="[^"]*"\/>/,'<meta name="robots" content="noindex,follow"/>');
 if(url==='/'||url===roots[1]){
 const title='국내최초 종합 피해자 전문로펌 l 로앤이 l 성범죄·관계폭력 피해자 전문센터',desc='국내 최초의 종합 피해자 전문 로펌에서 출발한 로앤이 성범죄·관계폭력 피해자 전문센터. 이유림 대표변호사 직접 상담·수행, 여성 변호사·직원으로 구성된 로펌, 강간·강제추행·불법촬영·스토킹 피해자 고소, 조사 동행, 보호조치와 권리 회복.';
 html=html.replace(/<title>[\s\S]*?<\/title>/,'<title>'+title+'</title>').replace(/<meta\b(?=[^>]*name=["']description["'])[^>]*>/gi,'<meta name="description" content="'+desc+'"/>').replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):title["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+title+'"')).replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):description["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+desc+'"'));
 const schema={'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':publicOrigin+'/#website',url:publicOrigin+'/',name:'로앤이 성범죄·관계폭력 피해자 전문센터',inLanguage:'ko-KR'},{'@type':'LegalService','@id':publicOrigin+'/#center',name:'로앤이 성범죄·관계폭력 피해자 전문센터',url:publicOrigin+'/',telephone:'+82-32-207-8788',parentOrganization:{'@type':'Organization','@id':origin+'/#organization',name:'법률사무소 로앤이',url:origin},employee:{'@type':'Person',name:'이유림',jobTitle:'대표변호사',url:publicOrigin+'/lawyers/lee-yurim'}},{'@type':'WebPage','@id':publicOrigin+'/#webpage',url:publicOrigin+'/',name:title,description:desc,inLanguage:'ko-KR',isPartOf:{'@id':publicOrigin+'/#website'},about:{'@id':publicOrigin+'/#center'},citation:{'@type':'NewsArticle',name:'여성조선 이유림·노채은 변호사 인터뷰',url:'https://woman.chosun.com/news/articleView.html?idxno=125719',datePublished:'2026-05-04'}},{'@type':'FAQPage',mainEntity:faqItems.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},{'@type':'ItemList',name:'대표 수행 사례',itemListElement:proofCases.map((r,i)=>({'@type':'ListItem',position:i+1,name:r.title,url:publicOrigin+r.localPath}))},{'@type':'Book',name:'피해자 감별사회',author:[{'@type':'Person',name:'이유림'},{'@type':'Person',name:'노채은'}],publisher:{'@type':'Organization',name:'박영사'},url:'https://www.yes24.com/product/goods/195038155'}]};
 html=html.replace(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,'').replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script></head>');
 }else html=html.replace(/(<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,a,b,c)=>{try{const data=JSON.parse(b);const walk=(x,k)=>{if(Array.isArray(x))return x.map(v=>walk(v,k));if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([key,v])=>[key,walk(v,key)]));if(typeof x==='string'&&['url','@id','item','mainEntityOfPage'].includes(k)&&x.startsWith(origin+'/')){const p=x.slice(origin.length).split('#')[0];if(p!=='/'&&allowed.has(p))return localCanonical(p)+x.slice(origin.length+p.length);}return x};return a+JSON.stringify(walk(data,''))+c}catch{return m}});
 return html;
}
function contentPage(url,title,desc,body,schema){let html=pressTemplate.replace(/<main>[\s\S]*?<\/main>/,'<main>'+body+'</main>').replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(title)+' | 로앤이</title>').replace(/<meta name="description" content="[^"]*"\/>/,'<meta name="description" content="'+esc(desc)+'"/>').replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):title["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+esc(title)+'"')).replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):description["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+esc(desc)+'"')).replace(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,'').replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script></head>');return seo(warmPage(shell(html,url)),url)}
function legalHome(){return '<section class="bp-section bp-legal-home" id="bp-legal"><div class="bp-wrap"><div class="bp-heading"><div><h2>지금 궁금한 법률정보</h2><p>신고부터 불복, 피해 회복까지 상황별로 확인해요.</p></div><a href="'+legalRoot+'">전체 법률정보 ↗</a></div><div class="bp-legal-grid">'+legalArticles.slice(0,4).map(legalCard).join('')+'</div></div></section>'}
function legalCard(a){return '<article class="bp-legal-card" data-legal-category="'+esc(a.category)+'"><a href="'+a.path+'"><span>'+esc(a.category)+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.answer)+'</p><small>자세히 보기 ↗</small></a></article>'}
function legalArchive(){const categories=[...new Set(legalArticles.map(a=>a.category))];const body='<section class="bp-section bp-legal-archive"><div class="bp-wrap"><h1>성범죄·관계폭력 피해자 법률정보</h1><p>피해자의 상황에 맞춰 신고와 증거, 불복 절차, 재판과 권리 회복을 살펴보세요.</p><div class="bp-news-toolbar bp-legal-toolbar"><label><span>법률정보 검색</span><input type="search" data-legal-search placeholder="무고, 불송치, 합의금 등"/></label><label><span>주제</span><select data-legal-category-filter><option value="">전체 주제</option>'+categories.map(c=>'<option>'+esc(c)+'</option>').join('')+'</select></label><span data-legal-count aria-live="polite">'+legalArticles.length+'개의 안내</span></div><div class="bp-legal-grid">'+legalArticles.map(legalCard).join('')+'</div><p data-legal-empty hidden>찾는 안내가 없어요. 다른 검색어로 확인해 주세요.</p></div></section><section class="bp-section bp-tinted"><div class="bp-wrap"><div class="bp-heading"><h2>피해 유형별 안내</h2></div><div class="bp-types">'+protectGroups.map(([t,items])=>'<div class="bp-type-group"><h3>'+esc(t)+'</h3>'+items.map(([href,label])=>anchor(href,label)).join('')+'</div>').join('')+'</div></div></section>';return contentPage(legalRoot,'성범죄·관계폭력 피해자 법률정보','로앤이 독립 법률정보: 성범죄 신고, 무고, 불송치, 불기소, 합의, 탄원서와 피해자 권리',body,{'@context':'https://schema.org','@type':'CollectionPage',name:'성범죄·관계폭력 피해자 법률정보',url:publicOrigin+legalRoot,mainEntity:{'@type':'ItemList',itemListElement:legalArticles.map((a,i)=>({'@type':'ListItem',position:i+1,name:a.title,url:publicOrigin+a.path}))}});}
function protectAreaDetail(a){
 const shortTitle=a.title.replace(/ \| 로앤이$/,'');
 const url=publicOrigin+a.path;
 const areaServed=[...a.served.map(name=>({'@type':'City',name})),{'@type':'Country',name:'대한민국',identifier:'KR'}];
 const common='로앤이는 경기도 부천시 부일로205번길 54, 205호에만 실제 사무소를 두고 있어요. '+a.region+'에 별도 분사무소는 없으며, 해당 지역 관할 사건 수행 및 전국 비대면·온라인 상담(필요 시 부천 본사무소 방문 상담 예약)을 제공해요.';
 const sources=[...a.sources,['공소청법 · 2026년 10월 2일 시행','https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=&chrClsCd=010202&efYd=20261002&lsiSeq=290007&urlMode=lsInfoP']];
 const body='<section class="bp-section bp-news-detail bp-legal-detail"><div class="bp-wrap"><nav class="bp-news-breadcrumb" aria-label="현재 위치"><a href="/">성범죄·관계폭력 피해자 전문센터</a> / '+esc(a.region+' 피해 안내')+'</nav><article class="bp-news-detail-card"><h1>'+esc(shortTitle)+'</h1><div class="bp-legal-byline"><a href="/lawyers/lee-yurim">센터 총괄 이유림 대표변호사</a> · 관할 및 법령 확인 기준: 2026.12.31</div><p>'+esc(a.description)+'</p><div class="bp-legal-answer"><strong>피해 상황부터 함께 확인해요.</strong><p>'+esc(a.lead)+'</p><p>'+esc(common)+'</p><p>상담·사건 수행 지역: '+esc(a.regionLabel)+' 및 대한민국 전국.</p></div><div class="bp-prose"><h2>지원하는 법률서비스</h2><ul>'+a.services.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul><nav class="bp-legal-toc" aria-label="글 목차"><strong>이 글의 목차</strong><ol>'+a.sections.map(([h],i)=>'<li><a href="#area-section-'+i+'">'+esc(h)+'</a></li>').join('')+'</ol></nav>'+a.sections.map(([h,p],i)=>'<h2 id="area-section-'+i+'">'+esc(h)+'</h2><p>'+esc(p)+'</p>').join('')+'<h2>상담과 사건 진행</h2><p>이유림 대표변호사는 로앤이 성범죄·관계폭력 피해자 전문센터를 총괄하며, 《피해자 감별사회》의 저자예요. 여성 변호사·직원으로 구성된 로앤이는 대표변호사가 직접 상담하고 대표·파트너변호사가 담당자 변경 없이 사건을 진행해요. 피해자의 의사를 존중하고 형사고소, 조사 동행, 보호조치와 민사 손해배상 가능성을 개별적으로 검토해요.</p></div><div class="bp-legal-sources"><h2>공식 관할 및 법령 확인 자료</h2>'+sources.map(([name,link])=>'<a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' ↗</a>').join('')+'</div><h2>자주 묻는 질문</h2><div class="bp-faq-grid">'+a.faq.map(([q,v])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(v)+'</p></details>').join('')+'</div><p class="bp-note">이 안내는 일반 법률정보이며 개별 사건의 관할과 법적 판단 및 보호조치·손해배상 가능성은 사실관계와 적용 법령 등 개별 사정에 따라 달라져요.</p><a class="bp-cta" href="'+freeInquiry+'">비밀 상담 신청 ↗</a> <a class="bp-gentle" href="'+booking+'">전화 및 방문상담 예약하기 ↗</a></article><section class="bp-legal-related"><h2>관련 성범죄·관계폭력 법률정보</h2><ul>'+a.related.map(([name,link])=>'<li><a href="'+esc(link)+'">'+esc(name)+' ↗</a></li>').join('')+'</ul></section><a class="bp-gentle bp-back-news" href="/">← 성범죄·관계폭력 피해자 전문센터</a></div></section>'+protectAreaLinks(a.slug);
 const schema={'@context':'https://schema.org','@graph':[
  {'@type':'WebPage',url,name:a.title,description:a.description,inLanguage:'ko-KR',citation:sources.map(([name,url])=>({'@type':'CreativeWork',name,url}))},
  {'@type':'Service',name:shortTitle,description:a.description,url,provider:{'@id':publicOrigin+'/#legalservice'},serviceType:a.services,areaServed},
  {'@type':'FAQPage',mainEntity:a.faq.map(([q,v])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:v}}))},
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'성범죄·관계폭력 피해자 전문센터',item:publicOrigin+'/'},{'@type':'ListItem',position:2,name:a.region+' 피해 안내',item:url}]}
 ]};
 let html=contentPage(a.path,shortTitle,a.description,body,schema);
 // Keep social previews identical to the requested search title.
 html=html.replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):title["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+esc(a.title)+'"'));
 if(!html.includes('<title>'+esc(a.title)+'</title>')||!html.includes('<link rel="canonical" href="'+url+'"/>')||!html.includes('content="'+esc(a.description)+'"'))throw Error('Invalid protect area metadata: '+a.path);
 if(/수거책|전달책|인출책|피의자|가해자\s*(?:변호|방어)|rohandlee-defense\.com/.test(html))throw Error('Prohibited defense content in protect area: '+a.path);
 return html;
}

function legalDetail(a){const list=a.match?relationship.filter(r=>new RegExp(a.match).test(r.title+' '+r.category)).slice(0,3):[];if(['sexual-assault-access-ban','access-ban-location-specificity','shared-daily-routes-protection','stalking-protection'].includes(a.slug)){const example=relationship.find(r=>r.localPath==='/cases/rape-victim-access-ban-injunction');if(!example)throw Error('Missing verified access-ban case');const pos=list.indexOf(example);if(pos>=0)list.splice(pos,1);list.unshift(example);if(list.length>3)list.pop();}const related=legalArticles.filter(x=>a.related.includes(x.slug));const body='<section class="bp-section bp-news-detail bp-legal-detail"><div class="bp-wrap"><div class="bp-news-breadcrumb"><a href="'+legalRoot+'">성범죄 법률정보</a> / '+esc(a.category)+'</div><article class="bp-news-detail-card"><span class="bp-case-result">'+esc(a.category)+'</span><h1>'+esc(a.title)+'</h1><div class="bp-legal-byline">로앤이 성범죄·관계폭력 피해자 전문센터 · <a href="/lawyers/lee-yurim">센터 총괄 이유림 대표변호사</a><br/>'+(guideNote(a)||('법령 확인 기준: 2026.12.29'+(a.newGuide?'':' · 공개 전 담당변호사 검토 예정')))+'</div><div class="bp-legal-answer"><strong>먼저 답해드릴게요.</strong><p>'+esc(a.answer)+'</p>'+(a.slug==='victim-opinion-petition'?'<p><a href="https://lawfirmrohandlee.com/apps/sincerity">진심의무게 작성 도구 안내 ↗</a></p><p><a href="https://pf.kakao.com/_YxgWxcn/chat">작성한 탄원서와 사건 진행 상황 상담하기 ↗</a></p>':'')+'</div><div class="bp-prose">'+'<nav class="bp-legal-toc" aria-label="글 목차"><strong>이 글의 목차</strong><ol>'+a.sections.map(([h],i)=>'<li><a href="#legal-section-'+i+'">'+esc(h)+'</a></li>').join('')+'</ol></nav>'+a.sections.map(([h,p],i)=>'<h2 id="legal-section-'+i+'">'+esc(h)+'</h2><p>'+esc(p)+'</p>').join('')+'</div><div class="bp-legal-sources"><h2>관련 법령 원문</h2>'+a.sources.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>').join('')+'</div><h2>자주 묻는 질문</h2><div class="bp-faq-grid">'+a.faq.map(([q,v])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(v)+'</p></details>').join('')+'</div><p class="bp-note">일반 법률정보이며, 개별 사건 판단은 사실관계와 적용 법령에 따라 달라져요.</p><a class="bp-cta" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a class="bp-gentle" href="'+booking+'">전화 및 방문상담 예약하기 ↗</a></article>'+(list.length?'<section class="bp-legal-related"><h2>관련 실제 수행 사례</h2><div class="bp-proof-grid">'+list.map(caseCard).join('')+'</div></section>':'')+'<section class="bp-legal-related"><h2>함께 읽으면 좋은 법률정보</h2><div class="bp-legal-grid">'+related.map(legalCard).join('')+'</div></section><a class="bp-gentle bp-back-news" href="'+legalRoot+'">← 법률정보 전체 보기</a></div></section>';const schema={'@context':'https://schema.org','@graph':[{'@type':'Article',...(guideNote(a)?{dateModified:'2026-12-30',...(!a.updated?{datePublished:'2026-12-30'}:{})}:{}),headline:a.title,description:a.answer,url:publicOrigin+a.path,publisher:{'@type':'Organization','@id':origin+'/#organization',name:'법률사무소 로앤이'},inLanguage:'ko-KR',citation:a.sources.map(([name,url])=>({'@type':'CreativeWork',name,url}))},{'@type':'FAQPage',mainEntity:a.faq.map(([q,v])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:v}}))},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'성범죄·관계폭력 피해자 전문센터',item:publicOrigin+'/'},{'@type':'ListItem',position:2,name:'법률정보',item:publicOrigin+legalRoot},{'@type':'ListItem',position:3,name:a.title,item:publicOrigin+a.path}]}]};return contentPage(a.path,a.title,a.answer,body,schema);}
function caseSource(r){return publishedCases[decodeURIComponent(r.href).split('/cases/').at(-1)];}
function renderCaseBody(raw){
 // Published text only; omit embedded exhibits/images and never insert raw HTML.
 const clean=raw.replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/<[^>]*>/g,'').replace(/\n{3,}/g,'\n\n');
 const inline=t=>esc(t).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,href)=>{const rawHref=href.replaceAll('&amp;','&');return rawHref.startsWith('https://')?'<a href="'+esc(rawHref)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>':label});
 return clean.split(/\n\s*\n/).map(block=>{const t=block.trim();if(!t||t==='텍스트')return '';if(/^#{1,4}\s/.test(t))return '<h2>'+inline(t.replace(/^#{1,4}\s+/,''))+'</h2>';if(/^\*\*[^*]+\*\*$/.test(t))return '<h2>'+inline(t.replace(/^\*\*|\*\*$/g,''))+'</h2>';if(t.split('\n').every(x=>/^[-*]\s/.test(x)))return '<ul>'+t.split('\n').map(x=>'<li>'+inline(x.replace(/^[-*]\s+/,''))+'</li>').join('')+'</ul>';return '<p>'+t.split('\n').map(inline).join('<br/>')+'</p>'}).join('');
}
function caseDetail(r){if(caseSource(r)?.native)return nativeCaseDetail(r);const desc=r.summary||r.title,source=caseSource(r),related=legalArticles.filter(a=>a.match&&new RegExp(a.match).test(r.title+' '+r.category)).slice(0,3);return contentPage(r.localPath,r.title,desc,'<section class="bp-section bp-news-detail bp-case-detail"><div class="bp-wrap"><div class="bp-news-breadcrumb"><a href="/centers/cases">실제 수행 사례</a> / '+esc(r.category)+'</div><article class="bp-news-detail-card"><span class="bp-case-result">'+esc(r.result)+'</span><h1>'+esc(r.title)+'</h1><p class="bp-legal-answer">'+esc(desc)+'</p>'+(r.author?'<p class="bp-legal-byline">기존 공개 기록의 담당 표기: '+esc(r.author)+'</p>':'')+(source?.registered?'<p class="bp-note">기존 사이트 등록일: <time datetime="'+source.registered+'">'+source.registered+'</time> · 사건 결과일이 아니에요.</p>':'')+(source?.content?'<div class="bp-prose">'+renderCaseBody(source.content)+'</div>':'')+'<p class="bp-note">'+(source?.full?'기존 공개 상세 본문을 옮겼어요. 기존 삽입 이미지와 문서 사진은 제외했어요.':'기존 공개 요약을 옮겼어요.')+' 선고 확정 여부나 결과일은 공개 자료에 없는 경우 단정하지 않아요. 기소는 유죄 확정이 아니며 사건 결과를 보장하지 않아요.</p><a class="bp-gentle" href="'+esc(origin+r.href)+'">기존 공개 기록 읽기 ↗</a><a class="bp-cta" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a href="/lawyers/lee-yurim">센터 총괄 이유림 대표변호사 소개 ↗</a></article>'+(related.length?'<section class="bp-legal-related"><h2>관련 법률정보</h2><div class="bp-legal-grid">'+related.map(legalCard).join('')+'</div></section>':'')+'<a class="bp-gentle bp-back-news" href="/centers/cases">← 사례 전체 보기</a></div></section>',{'@context':'https://schema.org','@type':'WebPage',url:publicOrigin+r.localPath,name:r.title,description:desc,citation:origin+r.href});}
function nativeCaseDetail(r){const source=caseSource(r),desc=r.summary,related=legalArticles.filter(a=>source.related.includes(a.slug));const body='<section class="bp-section bp-news-detail bp-case-detail"><div class="bp-wrap"><div class="bp-news-breadcrumb"><a href="/centers/cases">실제 수행 사례</a> / '+esc(r.category)+'</div><article class="bp-news-detail-card"><span class="bp-case-result">'+esc(r.result)+'</span><h1>'+esc(r.title)+'</h1><p class="bp-legal-answer">'+esc(desc)+'</p><p class="bp-legal-byline">담당변호사: <a href="/lawyers/lee-yurim">'+esc(r.author)+'</a> · 공개일 <time datetime="'+source.registered+'">'+source.registered+'</time></p><div class="bp-prose">'+renderCaseBody(source.content)+'</div><a class="bp-cta" href="'+freeInquiry+'">비밀 상담 신청 ↗</a></article><section class="bp-legal-related"><h2>관련 법률정보</h2><div class="bp-legal-grid">'+related.map(legalCard).join('')+'</div></section><a class="bp-gentle bp-back-news" href="/centers/cases">← 사례 전체 보기</a></div></section>';return contentPage(r.localPath,r.title,desc,body,{'@context':'https://schema.org','@type':'Article',headline:r.title,description:desc,url:publicOrigin+r.localPath,mainEntityOfPage:publicOrigin+r.localPath,datePublished:source.registered,dateModified:source.updated,author:{'@type':'Organization',name:'법률사무소 로앤이',url:origin},contributor:{'@type':'Person',name:'이유림',jobTitle:'대표변호사',url:origin+'/lawyers/lee-yurim'},inLanguage:'ko-KR'});}
function caseArchive(){const body='<section class="bp-section bp-archive"><div class="bp-wrap"><h1>성범죄·관계폭력 피해자 실제 수행 사례</h1><p>로앤이가 공개한 피해자 대리 기록을 사건 결과별로 찾아볼 수 있어요.</p><p class="bp-note">등록월 필터는 기존 사이트 등록일 기준이에요. 실제 사건 결과일과 달라요. <a href="/centers/news">월별 언론 보도는 뉴스에서 확인해 보세요 ↗</a></p></div></section>'+cases('관계');return contentPage('/centers/cases','성범죄·관계폭력 피해자 실제 수행 사례','로앤이 성범죄·관계폭력 피해자 대리 사례 검색 및 결과별 분류',body,{'@context':'https://schema.org','@type':'CollectionPage',url:publicOrigin+'/centers/cases',name:'성범죄·관계폭력 피해자 실제 수행 사례',mainEntity:{'@type':'ItemList',itemListElement:relationship.map((r,i)=>({'@type':'ListItem',position:i+1,name:r.title,url:publicOrigin+r.localPath}))}});}
function relatedCases(html,url){if(!url.startsWith(roots[1]+'/')||url.includes('/guide/'))return html;const key=url.split('/').at(-1);const rules={rape:/강간|성폭력/,molestation:/추행/,intoxication:/약물|준강간/,stalking:/스토킹|교제폭력|협박/,workplace:/직장|군인/,distribution:/유포|촬영/, 'hidden-camera':/촬영/,deepfake:/딥페이크/,online:/온라인|유포/,minors:/미성년|아동/,family:/친족|가정/,std:/성병/};const topicMap={rape:['evidence-without-recording','delayed-report','first-investigation'],molestation:['first-investigation','settlement-and-damages','male-victim'],intoxication:['evidence-without-recording','first-investigation'],stalking:['stalking-protection','digital-threat','false-report-response'],workplace:['military-victim','settlement-and-damages'],distribution:['digital-threat','stalking-protection'],'hidden-camera':['digital-threat','evidence-without-recording'],deepfake:['digital-threat','evidence-without-recording'],online:['digital-threat','grooming'],minors:['grooming','delayed-report'],family:['grooming','delayed-report'],std:['settlement-and-damages','first-investigation']};const list=relationship.filter(r=>rules[key]?.test(r.title+' '+r.category)).slice(0,3),articles=legalArticles.filter(a=>(topicMap[key]||[]).includes(a.slug));html=html.replace(/<section\b[^>]*class="[^"]*related-legal-content[^"]*"[^>]*>[\s\S]*?<\/section>/g,'');return html.replace('</main>','<section class="bp-section bp-related"><div class="bp-wrap"><div class="bp-heading"><div><h2>관련 수행 기록과 법률정보</h2><p>성범죄·관계폭력 센터 총괄 — <a href="/lawyers/lee-yurim">이유림 대표변호사</a></p></div></div>'+(list.length?'<div class="bp-proof-grid">'+list.map(caseCard).join('')+'</div>':'')+(articles.length?'<div class="bp-legal-related"><div class="bp-legal-grid">'+articles.map(legalCard).join('')+'</div></div>':'')+'<p><a href="/centers/cases">전체 수행 사례 ↗</a> · <a href="'+legalRoot+'">법률정보 전체 보기 ↗</a> · <a href="/#faq">자주 묻는 질문 ↗</a></p></div></section></main>');}
function transform(html,url){if(url===newsRoot)html=pressList(html);if(url==='/lawyers/lee-yurim')html=html.replace(/<br\s*\/?>(?:법무법인 )?심앤이 소속변호사/g,'').replace(/<li[^>]*>[^<]*심앤이[^<]*<\/li>/g,'');if(url===roots[0])html=home(html);else if(roots.includes(url))html=center(html,['','protect','finance','justice'][roots.indexOf(url)]);return seo(warmPage(shell(relatedCases(replacePromoTiles(html),url),url)),url)}
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const pub=path.resolve('public');
for(const name of fs.readdirSync(pub)){if(name==='renewal'||['images','fonts','assets','uploads','media'].includes(name)||/\.(ico|svg|png|jpg|jpeg|webp|woff2?)$/i.test(name)){fs.cpSync(path.join(pub,name),path.join(out,name),{recursive:true,filter:p=>!p.startsWith(path.join(pub,'renewal','pages'))})}}
const previewApp=path.join(out,'renewal','app.js');if(fs.existsSync(previewApp)){let js=fs.readFileSync(previewApp,'utf8');js=js.replace(/\/\/ Keep the original legal articles discoverable[\s\S]*$/,'');fs.writeFileSync(previewApp,js);}
const dynamic=path.join(out,'renewal','victim-second-home.js');if(fs.existsSync(dynamic)){let js=fs.readFileSync(dynamic,'utf8');js=js.replace(/'([^'\n]*[가-힣][^'\n]*)'/g,(_,v)=>"'"+warmText(v)+"'");fs.writeFileSync(dynamic,js)}
for(const r of chosen){const dest=path.join(out,r.source.slice(1),'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,guideTarget(r.source)?legalDetail(legalArticles.find(a=>a.path===guideTarget(r.source))):transform(read(r.source),r.source))}
for(const n of pressRecords){const dest=path.join(out,n.path.slice(1),'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,seo(pressDetail(n),n.path));}
for(const a of legalArticles){const dest=path.join(out,a.path.slice(1),'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,legalDetail(a));}
fs.mkdirSync(path.join(out,legalRoot.slice(1)),{recursive:true});fs.writeFileSync(path.join(out,legalRoot.slice(1),'index.html'),legalArchive());
for(const r of relationship){const dest=path.join(out,r.localPath.slice(1),'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,caseDetail(r));}
fs.mkdirSync(path.join(out,'centers/cases'),{recursive:true});fs.writeFileSync(path.join(out,'centers/cases/index.html'),caseArchive());
for(const a of protectAreas){const dest=path.join(out,a.path.slice(1),'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,protectAreaDetail(a));}
fs.writeFileSync(path.join(out,'index.html'),transform(read('/centers/sexual-crime'),'/centers/sexual-crime'));
const canonicalPaths=[...allowed].filter(x=>x!==roots[1]&&x!==legalRoot&&!guideTarget(x)&&!x.startsWith(legalRoot+'/')&&!relationship.some(r=>r.localPath===x)); // summaries stay outside production sitemap until full migration
fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+canonicalPaths.map(x=>'<url><loc>'+esc(localCanonical(x))+'</loc></url>').join('')+'</urlset>');
fs.writeFileSync(path.join(out,'robots.txt'),release?'User-agent: *\nAllow: /\nSitemap: '+publicOrigin+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n');console.log('Botanical review built:',chosen.length+1,'pages;',records.size,'unique public cases.');


