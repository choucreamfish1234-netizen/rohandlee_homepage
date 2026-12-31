import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {warmPage,warmText} from './warm-botanical-copy.mjs';
const out='dist-botanical', origin='https://lawfirmrohandlee.com', booking='https://www.latpeed.com/products/vy4Pu', freeInquiry=origin+'/consultation#inquiry';
const publicOrigin='https://rohandlee-finance.com', release=false;
const roots=['/centers','/centers/sexual-crime','/centers/financial-fraud','/centers/general-crime'];
const routes=JSON.parse(fs.readFileSync('src/data/renewal-routes.json','utf8'));
const matchRoute=r=>['/centers/financial-fraud','/lawyers/lee-yurim','/lawyers/roh-chaeeun','/centers/news'].includes(r.source);
const chosen=routes.filter(matchRoute), allowed=new Set(chosen.map(r=>r.source));
allowed.add('/');
// Region-specific victim guidance: no satellite offices; only verified jurisdiction and service coverage.
const financeAreas=[
  {
    "slug": "bundang",
    "region": "분당·성남",
    "regionLabel": "성남시(분당구·수정구·중원구), 판교 및 인접 하남시·광주시",
    "served": [
      "성남시",
      "하남시",
      "광주시"
    ],
    "title": "분당·성남 사기 피해자 변호사 · 보이스피싱·투자사기 피해금 회수 | 로앤이",
    "description": "분당·성남 사기·보이스피싱·투자·코인·전세사기 피해자를 위한 형사고소·배상명령·가압류·민사 회수 안내. 분당·성남 관할 사건 수행, 노채은 대표변호사 직접 상담.",
    "lead": "판교·분당에서 투자 플랫폼이나 코인 거래를 권유받았거나 전세 계약·고액 이체로 사기 피해가 의심된다면, 돈을 보낸 사실과 투자 전 설명을 분리해 기록하는 것부터 시작해요. 단순 투자 손실이나 보증금 미반환만으로 범죄라고 단정하지 않고, 거래 당시 기망 정황과 재산 회수 가능성을 함께 검토해요.",
    "services": [
      "투자·코인·플랫폼 사기 피해 법률상담",
      "보이스피싱·전세사기 피해 고소대리",
      "배상명령·가압류·민사 회수 검토"
    ],
    "sections": [
      [
        "분당·판교 투자 피해: 거래의 실제 흐름 확인",
        "수익률 표, 투자제안서, 사이트 주소와 가입 시점, 출금 거절 화면을 남기세요. 코인은 거래소 명세·지갑 주소·거래 해시를 보관하고, 수익이나 출금을 위해 추가 송금을 요구받으면 더 보내지 말고 상담하세요. 계약서에 기재된 업체와 실제 입금받은 명의가 다른지도 확인해요."
      ],
      [
        "성남 지역 경찰 및 법원 관할",
        "성남분당경찰서·성남수정경찰서·성남중원경찰서 등 사건 관련 경찰관서에서 초기 신고와 고소 절차를 안내받을 수 있어요. 성남·하남·광주시의 대표적인 공소 및 형사재판 기관은 수원지방공소청 성남지청(종전 수원지방검찰청 성남지청)과 수원지방법원 성남지원이에요. 실제 배당은 범죄 발생지, 상대방의 소재, 사건 관련성 및 수사기관의 판단에 따라 달라질 수 있어요."
      ],
      [
        "성남지원 형사재판과 민사상 권리 회복",
        "고소 후 담당 기관과 사건번호를 확인하고 수사 진행에 맞춰 자료를 보완해요. 공소가 제기되면 해당 형사재판에서 배상명령을 신청할 수 있는 죄명인지, 피해액과 책임이 특정되는지 검토해요. 배상명령 대상이 아니거나 피해 범위가 복잡하다면 별도 민사소송과 가압류 가능성을 살펴요. 고소만으로 돈이 자동 반환되지는 않아요."
      ],
      [
        "비대면 첫 자료 접수 체크리스트",
        "① 날짜·상대방·입금액을 한 줄씩 정리한 거래표 ② 투자 권유 메시지와 계약서의 원본 ③ 금융회사 거래 확인서 및 코인 거래 기록 ④ 출금 거절 또는 추가 송금 요구 화면 ⑤ 이미 신고했다면 접수번호와 담당 기관. 처음부터 모든 자료가 갖춰지지 않아도 상담을 신청하고 안전한 제출 방법을 안내받으세요. 비밀번호나 인증번호는 보내지 마세요."
      ],
      [
        "전세사기 피해라면 추가로 확인할 것",
        "전세계약서, 계약 당시와 현재의 등기사항증명서, 보증금 이체 증빙, 임대인·중개인 설명을 정리해요. 보증보험 가입 여부와 반환기일도 확인하고, 전입·점유 변경이나 이사를 하기 전에는 권리 보전 수단을 개별적으로 검토하세요."
      ]
    ],
    "faq": [
      [
        "판교 투자 플랫폼이 출금을 막았는데 사기일까요?",
        "출금 지연 자체만으로 사기를 단정할 수는 없어요. 최초 설명과 실제 운영, 이용약관, 송금 경로, 출금 조건 변경과 추가 입금 요구를 함께 검토해요."
      ],
      [
        "성남에 살지만 거래 상대방은 다른 지역에 있어요. 어디에 신고하나요?",
        "범죄 발생 장소와 상대방 소재 등 관계를 살펴 관할을 확인해요. 가까운 경찰관서에 신고하고 이송 가능성을 안내받을 수 있으며 성남지청이나 성남지원에서 진행된다고 미리 단정하지 않아요."
      ],
      [
        "성남지원 형사재판에서 피해금 배상명령을 신청할 수 있나요?",
        "사기 등 법정 대상 범죄의 형사공판에서 요건과 신청 시기를 살펴볼 수 있어요. 손해액이나 책임이 불명확하면 별도 민사 절차가 필요할 수 있어요."
      ],
      [
        "분당에서 부천 사무소까지 가지 않고 상담할 수 있나요?",
        "전국 비대면·온라인 상담이 가능해요. 거래표와 주요 자료를 우선 정리한 뒤 노채은 대표변호사와 상담하고 필요한 방문은 부천 본사무소로 예약할 수 있어요."
      ]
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
        "소송촉진 등에 관한 특례법 제25조",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1033365903"
      ]
    ],
    "related": [
      [
        "투자사기 피해금 회수",
        "/legal-information/investment-fraud"
      ],
      [
        "코인·가상자산 사기",
        "/legal-information/crypto-fraud"
      ],
      [
        "형사고소와 민사소송",
        "/legal-information/criminal-civil"
      ]
    ]
  },
  {
    "slug": "seoul",
    "region": "서울",
    "regionLabel": "서울특별시 전역(강남·서초·송파·영등포 등)",
    "served": [
      "서울특별시"
    ],
    "title": "서울 사기 피해자 변호사 · 투자·코인·전세사기 피해금 회수 | 로앤이",
    "description": "서울 전역 사기·투자사기·리딩방·코인·보이스피싱·전세사기 피해자를 위한 형사고소 및 민사 회수 병행 안내. 전국 비대면·온라인 상담 및 노채은 대표변호사 직접 진행.",
    "lead": "강남·서초·여의도 등 서울에서 투자 설명회, 리딩방, 법인이나 금융 플랫폼을 통해 피해가 발생했다면 여러 피해자의 공통 권유 내용과 각자의 개별 손해를 분리하는 것이 출발점이에요. 여러 지역의 계좌 및 법인이 등장하는 사건은 관할과 청구 상대방을 먼저 정리해요.",
    "services": [
      "투자·리딩방·코인 사기 피해 고소대리",
      "법인 관련 사기 및 다수 피해자 법률상담",
      "민사 피해금 회수·재산 보전 검토"
    ],
    "sections": [
      [
        "서울 전역 권역별 공소청·법원 안내",
        "다음은 각 기관의 일반 행정 관할이에요. 현행 공식 명칭은 지방공소청이며, 종전에는 지방검찰청으로 불렸어요. 범죄지와 상대방의 소재, 사건의 관련성, 민사 청구 관할에 따라 이송되거나 다른 기관에서 처리될 수 있으므로 구역만으로 사건 관할을 확정하지 않아요."
      ],
      [
        "서울 5개 권역의 대표 기관",
        "중앙: 서울중앙지방공소청·서울중앙지방법원(강남·서초·종로·중·동작·관악구). 동부: 서울동부지방공소청·서울동부지방법원(송파·강동·성동·광진구). 남부: 서울남부지방공소청·서울남부지방법원(영등포·구로·금천·양천·강서구). 북부: 서울북부지방공소청·서울북부지방법원(노원·도봉·강북·성북·동대문·중랑구). 서부: 서울서부지방공소청·서울서부지방법원(마포·서대문·은평·용산구)."
      ],
      [
        "다수 피해자 공동 대응: 개인 기록과 공통 자료 분리",
        "피해자별 최초 연락 날짜, 투자 약정, 실제 입금액, 반환액, 미회수액을 구분한 표를 만들고 공통 투자설명서·홍보 영상·단체 대화는 별도로 보존해요. 동일 업체라도 계약 내용과 손해액, 주장 가능한 청구가 다를 수 있으므로 개별 진술을 임의로 통일하지 않아요."
      ],
      [
        "고소장 접수 전에 확인할 법인·거래 자료",
        "법인명과 사업자 정보를 확인하고 계약 당사자, 투자 권유자, 입금 계좌 명의, 실제 지급 주체를 구분해요. 투자금이 정상 사업에 쓰였다는 설명과 실제 기록의 차이를 정리하고, 단순 손실이나 채무불이행과 구별할 증거가 있는지 살펴요."
      ],
      [
        "서로 다른 지역에 있는 피해자의 진행 방법",
        "상담을 통해 공통 사실관계와 개인별 손해액을 검토하고, 공동 대응 여부와 개별 민사 청구의 범위를 정해요. 법인이나 개인의 재산을 확인할 수 있는 경우에는 지급명령·본안소송·가압류 및 집행 가능성을 검토하며, 합의금이나 회수율을 미리 약속하지 않아요."
      ]
    ],
    "faq": [
      [
        "강남 리딩방 사기 피해자가 여러 명인데 함께 고소할 수 있나요?",
        "피해자별 계약·송금 내용과 공통 권유 정황을 비교해 공동 대응 가능성을 검토해요. 사건 접수 방식은 관할과 자료, 각자의 의사에 따라 결정해요."
      ],
      [
        "여의도에서 소개받고 서초 업체에 돈을 보냈다면 남부인가요, 중앙인가요?",
        "범죄 발생지, 상대방 소재 및 사건 관련성 등에 따라 달라져요. 두 권역의 기관과 사건 경과를 확인하고 실제 담당 기관의 안내에 따라 진행해요."
      ],
      [
        "법인 계좌로 입금한 투자금은 대표 개인에게도 청구할 수 있나요?",
        "법인과 개인의 법적 책임은 별도로 검토해야 해요. 계약 당사자와 기망에 관여한 주체, 불법행위 등 청구 근거를 확인하기 전에는 개인 책임을 단정할 수 없어요."
      ],
      [
        "서울에서 대면 방문 없이 다수 피해자가 자료를 접수할 수 있나요?",
        "전국 비대면·온라인 상담을 이용해 공통 자료와 개인별 거래표를 구분해 준비할 수 있어요. 개인정보를 공개 단체방에 올리지 말고 안전한 접수 방법을 상담에서 확인하세요."
      ]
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
      ]
    ],
    "related": [
      [
        "투자·리딩방 사기",
        "/legal-information/investment-fraud"
      ],
      [
        "코인사기 대응",
        "/legal-information/crypto-fraud"
      ],
      [
        "가압류와 재산 보전",
        "/legal-information/asset-preservation"
      ]
    ]
  },
  {
    "slug": "incheon",
    "region": "인천",
    "regionLabel": "인천광역시 전역(송도·연수구·부평구·미추홀구 등)",
    "served": [
      "인천광역시"
    ],
    "title": "인천 사기 피해자 변호사 · 보이스피싱·전세·투자사기 피해금 회수 | 로앤이",
    "description": "인천 지역 사기·전세사기·보이스피싱·투자·코인사기 피해자를 위한 형사고소·가압류·민사 회수 안내. 인천지방변호사회 소속 로앤이 대표변호사 직접 진행.",
    "lead": "미추홀·부평·송도 등 인천에서 전세보증금을 돌려받지 못하거나 투자·보이스피싱 피해를 겪었다면 형사고소와 별도로 보증금 권리, 재산 보전과 회수 절차를 살펴야 해요. 인천지방변호사회 소속 로앤이는 부천 본사무소 방문 상담과 인천 지역 사건 수행을 안내해요.",
    "services": [
      "전세사기·보증금 반환 관련 피해 법률상담",
      "보이스피싱·지역 투자사기 피해 고소대리",
      "가압류·민사 회수 및 집행 검토"
    ],
    "sections": [
      [
        "전세사기와 단순 미반환 분쟁의 구별",
        "계약 당시 임대인이 보증금을 반환할 의사나 능력에 관해 어떤 설명을 했는지, 선순위 권리와 다른 임대차 현황을 숨겼는지 등 객관적인 자료를 검토해요. 보증금 미반환 자체만으로 사기를 단정하지 않고 형사절차와 반환청구의 가능성을 나눠 판단해요."
      ],
      [
        "인천 관할 경찰관서와 재판기관",
        "인천미추홀경찰서·인천부평경찰서·인천연수경찰서 등 사건과 관련된 경찰관서를 확인할 수 있어요. 인천광역시 사건의 대표 공소·재판 기관으로 미추홀구 학익동 일대의 인천지방공소청(종전 인천지방검찰청)과 인천지방법원이 있어요. 부천·김포의 경우 부천지청·부천지원 등 별도 관할을 확인해야 하며, 구체적인 사건 관할은 범죄지와 상대방 소재 등으로 달라져요."
      ],
      [
        "임대차 보증금 자료 묶음",
        "임대차계약서와 보증금 송금 영수증, 전입·확정일자 자료, 보증보험 가입 여부, 등기사항증명서와 계약 종료 통지를 한 묶음으로 준비해요. 이사와 주민등록 이전이 권리 보전에 영향을 줄 수 있어 개별 사정에 맞춰 임차권등기 등 필요한 조치를 먼저 검토하세요."
      ],
      [
        "지역 기반 투자·보이스피싱 피해 대응",
        "지인 또는 중개인을 통한 투자 권유, 지역 개발이나 부동산 관련 투자 설명, 실제 송금 계좌 및 반환 약정의 차이를 살펴요. 보이스피싱이 의심된다면 추가 이체를 중단하고 안전한 기기로 금융회사와 경찰에 즉시 신고한 후 지급정지·피해구제 대상인지 확인하세요."
      ],
      [
        "인천에서 부천 본사무소 방문 상담",
        "로앤이의 공개 사무소는 경기도 부천시 부일로205번길 54, 205호예요. 인천에 별도 사무소는 없어요. 부평·연수·미추홀 등에서 방문을 원할 경우 전화 또는 방문 상담 예약을 이용하세요. 방문이 어렵다면 비대면으로 먼저 사건 자료와 진행 방향을 확인할 수 있어요."
      ]
    ],
    "faq": [
      [
        "인천 전세사기 피해인데 형사고소 후 보증금 반환도 진행할 수 있나요?",
        "가능한 형사고소 범위와 임대차계약상 반환청구, 재산 보전, 경매·보증보험 등 별도 회복 수단을 함께 검토해요. 실제 회수 여부는 재산과 선순위 권리 등에 따라 달라져요."
      ],
      [
        "인천에서 보증금이 반환되지 않았는데 이사부터 해도 되나요?",
        "전입과 점유 상태가 권리 보전에 영향을 줄 수 있어요. 이사 전 등기와 계약 종료 여부, 임차권등기 등 필요한 조치를 개별 상담에서 확인하세요."
      ],
      [
        "송도에서 사건을 맡기면 인천에 사무소가 있나요?",
        "인천 별도 사무소는 없어요. 실제 사무소는 경기도 부천시 부일로205번길 54, 205호이며 인천 관할 사건 수행과 비대면·온라인 상담을 안내해요."
      ],
      [
        "부평에서 투자사기를 당했으면 무조건 인천지방법원에 가야 하나요?",
        "범죄 발생지, 상대방 주소와 사건 관련성에 따라 형사 관할이 달라져요. 민사상 반환청구도 별도 관할을 검토해요."
      ]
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
        "민사집행법 제276조~제279조",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031195423"
      ]
    ],
    "related": [
      [
        "전세사기 피해 대응",
        "/legal-information/jeonse-fraud"
      ],
      [
        "재산 보전과 가압류",
        "/legal-information/asset-preservation"
      ],
      [
        "보이스피싱 피해",
        "/legal-information/voice-phishing"
      ]
    ]
  },
  {
    "slug": "suwon",
    "region": "수원·경기남부",
    "regionLabel": "수원시·용인시·화성시(동탄)·오산시",
    "served": [
      "수원시",
      "용인시",
      "화성시",
      "오산시"
    ],
    "title": "수원·경기남부 사기 피해자 변호사 · 투자·보이스피싱·전세사기 회수 | 로앤이",
    "description": "수원·용인·화성·동탄 등 경기남부 사기·보이스피싱·투자·전세사기 피해자를 위한 형사고소·배상명령·민사 회수 안내. 비대면 초기 상담 및 대표변호사 직접 진행.",
    "lead": "수원·용인·동탄 등에서 같은 업체나 투자 채널을 통해 피해가 발생했다면, 피해 직후의 신고와 자산 보전 가능성 검토를 늦추지 않는 것이 중요해요. 거리 때문에 한 장소에 모이기 어려운 피해자도 비대면 상담을 통해 각자의 사건과 공통 자료를 정리할 수 있어요.",
    "services": [
      "보이스피싱·투자·전세사기 피해 고소대리",
      "경기남부 다수 피해자 비대면 법률상담",
      "지급정지·배상명령·가압류·민사 회수 검토"
    ],
    "sections": [
      [
        "광교 법조타운과 경기남부 관할",
        "수원지방공소청(종전 수원지방검찰청)과 수원지방법원 본원은 수원·용인·화성·오산시를 대표 관할로 두고 있어요. 수원지방법원은 광교 법조로 일대에 있고, 수원·용인·화성 등 각 경찰관서에서 접수 및 담당 관할을 안내받을 수 있어요. 경기남부 전체가 본원 관할은 아니며 성남·여주·평택·안산·안양 등 지원·지청 권역은 별도로 확인해야 해요."
      ],
      [
        "피해 직후: 지급정지와 추가 송금 중단",
        "보이스피싱이나 전기통신금융사기가 의심되면 추가 이체를 멈추고 금융회사와 경찰에 즉시 연락하세요. 송금·이체 또는 자산 이전 기록을 보존하고 관련 특별법상 지급정지 및 피해구제 대상인지 확인해요. 모든 투자사기나 전세사기에 지급정지가 적용되는 것은 아니며 실제 잔액과 법적 요건에 따라 달라져요."
      ],
      [
        "초기 자료 검토: 금전채권과 보전 필요성",
        "송금과 계약 관련 자료로 청구할 금액, 상대방, 재산 소재와 집행 위험을 확인해요. 가압류는 채권 및 보전 필요성 등을 소명하는 법원 절차로, 금융회사의 지급정지와는 구분돼요. 가압류 결정을 받아도 바로 현금이 반환되는 것은 아니며 법원이 담보 제공을 요구할 수 있어요."
      ],
      [
        "분산된 다수 피해자 비대면 상담 흐름",
        "수원·용인·화성·오산에서 피해자가 각각 상담을 신청하고, 공통 권유 자료와 자기 피해 내역을 별도로 준비해요. 상담 과정에서 각자의 계약·송금·환급 자료를 비교한 뒤 공동 고소나 개인별 보전·소송 필요성을 확인해요. 공유 전 개인정보를 가리고 계정 비밀번호·인증번호는 제출하지 마세요."
      ],
      [
        "신고 뒤 재판 및 회수 단계",
        "접수번호나 송치·공소제기 여부를 확인하고, 재판 중 해당 죄명과 신청 시기에 맞춰 배상명령 대상인지 살펴요. 필요한 경우 가압류·손해배상청구·집행을 검토해요. 회수 가능 금액과 기간은 재산 상황, 법적 책임, 회수 절차에 따라 달라져요."
      ]
    ],
    "faq": [
      [
        "동탄에서 보이스피싱 송금을 했어요. 상담 전 무엇을 해야 하나요?",
        "추가 송금을 중단하고 금융회사와 경찰에 즉시 연락해 지급정지와 피해구제 절차를 문의하세요. 이체 영수증과 연락 기록을 보관한 뒤 법률상담을 신청해요."
      ],
      [
        "지급정지와 가압류는 같은 건가요?",
        "달라요. 지급정지는 관련 법률의 요건에 따른 금융회사의 조치이고, 가압류는 민사채권의 장래 집행을 위한 법원 절차예요. 적용 가능 여부를 따로 검토해요."
      ],
      [
        "용인과 수원에 거주하는 피해자가 함께 상담할 수 있나요?",
        "전국 비대면·온라인 상담을 통해 공통 자료와 개인별 거래표를 정리하고, 공동 대응 여부와 각자의 청구를 검토할 수 있어요."
      ],
      [
        "경기남부 사건이면 항상 수원지방법원 본원에서 재판하나요?",
        "아니에요. 본원 관할의 대표 지역은 수원·용인·화성·오산이며 다른 지원 관할도 있어요. 사건 발생지와 상대방 소재 등 구체적 관할 요건을 확인해야 해요."
      ]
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
        "전기통신금융사기 피해 방지 및 피해자산 환급에 관한 특별법",
        "https://www.law.go.kr/LSW/lsPdfPrint.do?ancYnChk=0&bylChaChk=N&efYd=20261002&joAllCheck=Y&joEfOutPutYn=on&lsiSeq=290245&mokChaChk=N"
      ],
      [
        "민사집행법 제276조~제279조",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031195423"
      ],
      [
        "소송촉진 등에 관한 특례법 제25조",
        "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1033365903"
      ]
    ],
    "related": [
      [
        "보이스피싱 초기 대응",
        "/legal-information/voice-phishing"
      ],
      [
        "가압류 및 재산보전",
        "/legal-information/asset-preservation"
      ],
      [
        "형사고소와 민사 회수",
        "/legal-information/criminal-civil"
      ]
    ]
  }
];
for(const a of financeAreas){a.path='/area/'+a.slug;allowed.add(a.path);}

const legalRoot='/legal-information',legalArticles=JSON.parse(fs.readFileSync('src/data/finance-legal-library.json','utf8')),publishedCases={};
legalArticles.push(JSON.parse(fs.readFileSync('scripts/release-articles.json','utf8')).finance);
import {updateLibrary,guideNote} from './center-updates.mjs'
updateLibrary('finance',legalArticles)
allowed.add(legalRoot);for(const a of legalArticles){a.path=legalRoot+'/'+a.slug;allowed.add(a.path);}
const guideTarget=p=>null;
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
 ['투자와 거래 피해', [['/legal-information/investment-fraud','투자사기'],['/legal-information/reading-room-fraud','리딩방 사기'],['/legal-information/crypto-fraud','코인·가상자산 사기'],['/legal-information/transaction-fraud','거래·대여금 사기']]],
 ['금융·주거·기업 피해', [['/legal-information/voice-phishing','보이스피싱'],['/legal-information/jeonse-fraud','전세사기·부동산'],['/legal-information/embezzlement','횡령·배임']]],
 ['피해금 회복', [['/legal-information/asset-preservation','가압류·재산 보전'],['/legal-information/criminal-civil','형사고소와 민사소송'],['/legal-information/recovery','판결 이후 피해금 회수']]]];
const justiceGroups=[
 ['신체·안전 피해',[['/centers/physical-crime','폭행·상해·협박'],['/centers/general-crime#issues','강력범죄·범죄피해 유족'],['/centers/school-violence','학교폭력·학대']]],
 ['생활·권리 피해',[['/centers/corporate','개인정보·사이버범죄'],['/centers/domestic-violence-divorce','가정폭력 피해로 인한 이혼'],['/centers/general-crime#issues','기타 범죄 피해']]],
 ['다양한 피해자 지원',[['/centers/foreign-victim','외국인 피해자'],['/centers/lgbtq-crime','성소수자 피해자'],['/centers/procedures','고소·보호·권리 회복']]]];
const guideItems=[['/legal-information/first-response','피해 직후 대응','송금·거래 기록과 대화 내용 보존'],['/legal-information/criminal-civil','고소와 피해금 반환','형사와 민사를 함께 검토해요'],['/legal-information/asset-preservation','재산을 미리 보전하기','가압류와 집행 가능성 확인'],['/legal-information/objection','수사 결과에 대한 대응','불송치 통지와 후속 절차'],['/legal-information/recovery','피해금 회복','판결·합의·강제집행']];
const generalGuide=[['/centers/procedures','피해 상황과 증거 정리','상담 전 준비할 자료를 확인합니다.'],['/centers/procedures','고소·수사 절차','수사기관에서 진행하는 절차를 확인합니다.'],['/centers/procedures','불송치 이후 대응','처분 결과와 후속 절차를 검토합니다.'],['/centers/procedures','보호조치','안전 확보와 필요한 법률지원을 확인합니다.'],['/centers/procedures','합의와 형사조정','사건 단계에 맞는 대응을 살펴봅니다.'],['/centers/asset-recovery','민사상 손해와 회복','피해금 및 손해배상 관련 안내']];
function typeSection(groups,title='나의 피해 상황을 찾아보세요.',id='bp-types'){return '<section class="bp-section" id="'+id+'"><div class="bp-wrap"><div class="bp-heading"><div><h2>'+title+'</h2><p>피해 유형에 맞는 정보를 확인하세요.</p></div></div><div class="bp-types">'+groups.map(([t,items])=>'<div class="bp-type-group"><h3>'+esc(t)+'</h3>'+items.map(([href,label])=>anchor(href,label)).join('')+'</div>').join('')+'</div></div></section>'}
function guideSection(items){return '<section class="bp-section bp-tinted" id="bp-guides"><div class="bp-wrap"><div class="bp-heading"><div><h2>지금 필요한 절차부터.</h2><p>현재 상황에서 무엇을 준비해야 하는지 확인하세요.</p></div><a href="'+legalRoot+'">금융범죄 법률정보 전체 보기 ↗</a></div><div class="bp-guide-grid">'+items.map(([href,title,description])=>'<a class="bp-guide-card" href="'+esc(href)+'"><strong>'+esc(title)+'</strong><p>'+esc(description)+'</p><span>안내 보기 ↗</span></a>').join('')+'</div></div></section>'}
function shell(html,url){const isProtect=false,isFinance=true,isJustice=false,isCenter=true;const base=roots[2],groups=financeGroups;
 const nav='<header class="bp-header"><a class="brand" href="/"><img alt="법률사무소 로앤이" width="453" height="95" src="/renewal/assets/logo.svg"/></a><button class="bp-menu-button" aria-controls="bp-navigation" aria-expanded="false" type="button">메뉴 <span aria-hidden="true">☷</span></button><button type="button" class="bp-overlay" aria-label="메뉴 닫기" tabindex="-1"></button><nav id="bp-navigation" class="bp-nav" aria-label="주 메뉴"><button type="button" class="bp-menu-close">필요한 안내를 찾아보세요 <span aria-hidden="true">✕</span></button><a href="/#bp-about">센터 소개</a><a href="'+'/#bp-lawyers'+'">변호사 소개</a>'+navGroup(isCenter?'피해 유형':'전문센터',isCenter?groups.flatMap(g=>g[1]):centers)+navGroup('절차 안내',guideItems.map(g=>g.slice(0,2)))+'<a href="'+base+'#cases">수행 사례</a>'+navGroup('뉴스·칼럼',[['/#bp-editorial','저서·언론 인터뷰'],['/centers/news','언론 보도']])+'<a href="'+legalRoot+'">법률정보</a><a class="bp-nav-cta" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a class="bp-nav-phone" href="tel:0322078788">032-207-8788</a></nav></header>';
 html=html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/,nav);
 html=html.replace(/<body(?:\s+class="([^"]*)")?([^>]*)>/,(_,cls='',attrs)=>'<body class="'+cls+' botanical-preview"'+attrs+'>');
 html=html.replace(/<meta\b[^>]*name=["']robots["'][^>]*>/gi,'').replace(/<meta\b[^>]*(?:site-verification|msvalidate\.01)[^>]*>/gi,'');
 html=html.replace(/<\/head>/,'<meta name="robots" content="'+(release?'index,follow':'noindex,nofollow')+'"/><link rel="stylesheet" href="/renewal/botanical-preview.css"/></head>');
 html=html.replace(/<script\b[^>]*src=["'][^"']*(?:analytics|topic-clusters)\.js["'][^>]*><\/script>/gi,'').replace(/\sdata-victim-live-center="[^"]*"/g,'');
 if(roots.includes(url))html=html.replace(/<script\b[^>]*src=["']\/renewal\/victim-preview\.js["'][^>]*><\/script>/gi,'');
 const kakaoFloat='<a class="renewal-kakao" href="https://pf.kakao.com/_YxgWxcn/chat" target="_blank" rel="noopener noreferrer" aria-label="기타 문의 · 카카오톡 (새 창)"><span class="renewal-kakao-label">기타 문의</span><svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28"><path fill="currentColor" d="M14 4C8.477 4 4 7.477 4 11.667c0 2.7 1.737 5.067 4.36 6.433-.14.507-.9 3.267-.933 3.5 0 0-.02.167.087.233.107.067.233.033.233.033.307-.043 3.56-2.327 4.12-2.733.7.1 1.413.2 2.133.2 5.523 0 10-3.477 10-7.667S19.523 4 14 4z"/></svg></a>';
 html=html.replace(/<\/body>/,(html.includes('class="renewal-kakao"')?'':kakaoFloat)+'<script defer src="/renewal/botanical-preview.js"></script></body>');
 return html.replace(/(<a\b[^>]*\bhref=")([^"]+)(")/g,(_,pre,href,post)=>{const raw=clean(href);if(raw==='/centers/columns'||raw==='/blog')return pre+legalRoot+post;if(guideTarget(raw))return pre+guideTarget(raw)+post;if(raw.startsWith('/cases/')){const r=relationship.find(r=>decodeURIComponent(r.href)===decodeURIComponent(raw));if(r)return pre+r.localPath+post;}if(raw.startsWith('/centers/financial-fraud#'))return pre+'/'+raw.slice('/centers/financial-fraud'.length)+post;if(raw==='/centers/financial-fraud')return pre+'/'+post;if(raw==='/')return pre+'/'+post;if(raw==='/#lawyers')return pre+'/lawyers/roh-chaeeun'+post;if(!raw.startsWith('/')||raw.startsWith('//')||raw.startsWith('/renewal/')||raw.startsWith('/images/'))return pre+href+post;const [p]=raw.split(/[?#]/);if(p==='/consultation')return pre+origin+href+post;return pre+(allowed.has(p)?href:origin+href)+post});
}
const archive=read('/centers/cases');
const records=new Map();
const record=(href,group,category,result,title,outcomes='',summary='',author='')=>{if(!href||!title)return;let key;try{key=decodeURIComponent(href)}catch{key=href}if(!records.has(key))records.set(key,{href,group,category,result,title,outcomes,summary,author})};
for(const m of archive.matchAll(/<article class="archive-entry" data-group="([^"]+)" data-outcomes="([^"]*)">([\s\S]*?)<\/article>/g)){
 const b=m[3],a=b.match(/<h2><a href="([^"]+)">([\s\S]*?)<\/a><\/h2>/);if(!a)continue;record(a[1],m[1],strip(b.match(/<span class="archive-tag">([\s\S]*?)<\/span>/)?.[1]||m[1]),strip(b.match(/<strong class="archive-result">([\s\S]*?)<\/strong>/)?.[1]||''),strip(a[2]),m[2],strip(b.match(/<p>([\s\S]*?)<\/p>/)?.[1]||''),strip(b.match(/<div class="archive-meta">([^<]+)/)?.[1]||''));
}
for(const [i,url] of roots.entries()){if(!i)continue;const group=['','관계','금융','종합'][i];for(const m of read(url).matchAll(/<a class="victim-case-tile" href="([^"]+)">([\s\S]*?)<\/a>/g)){const b=m[2];const result=strip(b.match(/<strong[^>]*>([\s\S]*?)<\/strong>/)?.[1]||'');record(m[1],group,strip(b.match(/<span class="victim-tile-category">([\s\S]*?)<\/span>/)?.[1]||group),result,strip(b.match(/<h3>([\s\S]*?)<\/h3>/)?.[1]||''),result)}}
const relationship=[...records.values()].filter(r=>r.group==='금융');
for(const r of relationship){const slug=r.href.match(/^\/cases\/([a-z0-9-]+)$/)?.[1]||'case-'+createHash('sha256').update(decodeURIComponent(r.href)).digest('hex').slice(0,12);r.localPath='/centers/cases/'+slug;allowed.add(r.localPath);}
allowed.add('/centers/cases');
const proofCases=relationship.slice(0,3);
const caseCard=r=>'<a class="bp-proof-card" href="'+esc(r.localPath)+'"><span>'+esc(r.category)+'</span><strong>'+esc(r.result)+'</strong><p>'+esc(r.title)+'</p><small>사례 보기 ↗</small></a>';
function proof(){return '<section class="bp-section bp-proof" id="bp-proof"><div class="bp-wrap"><div class="bp-heading"><div><h2>실제 수행 기록으로 확인해요.</h2><p>대표 사례 '+proofCases.length+'건을 먼저 만나보세요.</p></div><a href="#cases">전체 수행 사례 ↗</a></div><div class="bp-proof-grid">'+proofCases.map(caseCard).join('')+'</div><p class="bp-note">기소는 유죄 확정이 아니며, 개별 사건의 결과는 달라질 수 있어요.</p></div></section>'}
function cases(group){const list=[...records.values()].filter(r=>!group||r.group===group);const outcomes=[...new Set(list.flatMap(r=>r.outcomes.split('|').filter(Boolean)))];const months=[...new Set(list.map(r=>caseSource(r)?.registered?.slice(0,7)).filter(Boolean))].sort().reverse();return '<section class="case-section victim-case-section bp-case-section" id="cases"><div class="bp-wrap"><div class="bp-heading"><div><h2>실제 수행 사례</h2><p>로앤이가 공개한 금융·재산범죄 피해자 대리 기록이에요. 사건별 결과는 달라질 수 있어요.</p></div><a href="/centers/cases">센터 전체 사례 ↗</a></div><div class="bp-case-controls"><input aria-label="사건 검색" type="search" placeholder="사건명 또는 결과 검색"/><select aria-label="사건 결과 선택"><option value="">전체 결과</option>'+outcomes.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select><select data-case-month aria-label="기존 사이트 등록월" hidden><option value="">전체 등록월</option>'+months.map(m=>'<option>'+esc(m)+'</option>').join('')+'</select><span class="bp-case-count" aria-live="polite">'+list.length+'건의 공개 사례</span></div><div class="victim-case-tiles">'+list.map(r=>'<a class="victim-case-tile" data-outcomes="'+esc(r.outcomes)+'" data-month="'+esc(caseSource(r)?.registered?.slice(0,7)||'')+'" href="'+esc(r.localPath||r.href)+'"><span class="victim-tile-category">'+r.category+'</span><strong class="victim-tile-result">'+r.result+'</strong><h3>'+r.title+'</h3><span class="victim-tile-link">사례 상세보기 <span aria-hidden="true">↗</span></span></a>').join('')+'</div><p class="bp-case-empty" hidden>조건에 맞는 사례가 없습니다.</p><div class="victim-case-more"><button type="button" class="victim-case-more-button" hidden aria-expanded="false">더 많은 사례 보기 +</button></div></div></section>'}
function hero(key){const c={protect:['성범죄·관계폭력','피해자 전문센터','이유림','lee-yurim','지금까지 혼자 버텨오느라 많이 힘드셨죠.','성폭력·불법촬영·스토킹·교제폭력 피해의 증거부터 고소와 권리 회복까지 함께해요.'],finance:['금융·재산범죄','피해자 전문센터','노채은','roh-chaeeun','잃어버린 돈, 포기하기 전에 함께 방법을 찾아봐요.','투자사기·보이스피싱·전세사기·횡령·배임 피해의 형사고소부터 재산 보전, 피해금 회복까지 함께 살펴봐요.'],justice:['종합범죄','피해자 전문센터','이유림 · 노채은','duo','어떤 피해도 혼자 감당하실 필요는 없어요.','폭행·상해·학교폭력·가정폭력 이혼과 범죄피해 유족 등 다양한 피해에 필요한 법률 절차를 검토합니다.']}[key];const duo=c[3]==='duo',photo=duo?'/renewal/assets/partners-cutout.png':'/renewal/assets/portraits/'+c[3]+'.webp',profile=duo?'/lawyers':'/lawyers/'+c[3];return '<section class="bp-hero" id="bp-about"><div class="bp-hero-copy"><p class="bp-hero-kicker">ROH &amp; LEE · '+key.toUpperCase()+'</p><h1>'+c[0]+'<span>'+c[1]+'</span></h1><p class="bp-hero-lead">'+c[4]+'</p><p>'+c[5]+'<br/>국내 최초의 종합 피해자 전문 로펌에서 출발한 로앤이.</p>'+(key==='finance'?'<div class="bp-hero-promise"><strong>처음 상담한 대표변호사, 끝까지 함께해요.</strong><span>담당자 변경 없이 대표·파트너변호사가 직접 진행해요.</span></div>':'')+'<div class="bp-hero-actions"><a class="bp-cta" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a class="bp-booking-link" href="'+booking+'" target="_blank" rel="noopener noreferrer">전화 및 방문상담 예약하기 ↗</a></div></div><figure class="'+(duo?'bp-duo':'')+'"><img src="'+photo+'" alt="'+c[2]+' 대표변호사" fetchpriority="high"/><figcaption>대표변호사<strong>'+c[2]+'</strong><a href="'+profile+'">프로필 보기 ↗</a></figcaption></figure></section>'}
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
 ['roh-chaeeun','노채은','대표변호사 · 금융·재산범죄 센터 총괄',['부천도시공사 인사위원','인천지방법원 부천지원 마을변호사','한국소비자원 소송지원 변호사','경북대학교 법학전문대학원 전문석사'],'/lawyers/roh-chaeeun'],
 ['kim-jueun','김주은','파트너변호사',['법률사무소 로앤이 파트너변호사'],'']
 ];
 return '<section class="bp-section bp-credential-section" id="bp-lawyers"><div class="bp-wrap"><div class="bp-heading"><h2>로앤이의 변호사를 소개해요.</h2></div><aside class="bp-counsel-promise" aria-label="담당 변호사 직접 수행 원칙"><div><p class="bp-counsel-lead">대표변호사 상담 후</p><h3>담당자가 바뀌지 않아요.</h3></div><p class="bp-counsel-detail">로앤이의 모든 사건은 <strong>대표변호사·파트너변호사가 직접 진행해요.</strong></p></aside><div class="bp-people">'+people.sort((a,b)=>(a[0]==='roh-chaeeun'?-1:b[0]==='roh-chaeeun'?1:0)).map(([slug,name,role,items,link])=>'<article class="bp-person">'+(fs.existsSync('public/renewal/assets/portraits/'+slug+'.webp')?'<div class="bp-person-photo"><img src="/renewal/assets/portraits/'+slug+'.webp" alt="'+name+' 변호사" loading="lazy" width="480" height="600"/></div>':'')+'<div class="bp-person-body"><p class="bp-person-role">'+role+'</p><h3>'+name+'</h3><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(link?'<a href="'+link+'">전체 이력 보기 ↗</a>':'')+'</div></article>').join('')+'</div></div></section>';
}
function protectCommunication(){
 const voices=section(read('/centers'),s=>s.includes('aria-labelledby="voices-title"'));
 const excerpts=[...voices.matchAll(/<li class="voice-card">([\s\S]*?)<\/li>/g)].map(m=>m[1]);
 const reviews=section(read('/centers'),s=>s.includes('aria-labelledby="lawtalk-home-title"'));
 const reviewCards=[...reviews.matchAll(/<li class="lawtalk-card">([\s\S]*?)<\/li>/g)].map(m=>m[1]);
 const carousel=(id,title,items)=>`<div class="bp-review-carousel" data-review-carousel><div class="bp-conversation-heading"><h3>${title}</h3><div class="bp-review-nav"><button type="button" data-review-prev aria-label="이전 카드" aria-controls="${id}">←</button><button type="button" data-review-next aria-label="다음 카드" aria-controls="${id}">→</button></div></div><div class="bp-review-track" id="${id}" tabindex="0" role="region" aria-label="${title} — 좌우로 넘겨보세요">${items.join('')}</div><div class="bp-review-foot"><span>좌우로 넘겨보세요</span><span data-review-status aria-live="polite">1 / ${items.length}</span></div></div>`;
 const chats=excerpts.map(v=>'<article class="bp-real-conversation">'+v.replace(/<div class="voice-card-top">[\s\S]*?<\/div>/,'')+'</article>');
 const lawtalk=reviewCards.map(v=>'<article class="bp-lawtalk-review">'+v+'</article>');
 return `<section class="bp-section bp-communication" id="bp-communication"><div class="bp-wrap"><div class="bp-heading"><div><h2>선임한 뒤에도, 언제든 곁에 있을게요.</h2><p>사건이 진행되는 동안 궁금한 일이 생기면 혼자 고민하지 마세요.</p></div></div><div class="bp-communication-grid"><article class="bp-contact-card"><span class="bp-contact-icon" aria-hidden="true">☎</span><h3>변호사 휴대폰 번호 안내</h3><p>선임 후 담당 변호사의 휴대폰 번호를 직접 안내해 드려요. 필요한 순간에 변호사와 바로 연락하실 수 있어요.</p></article><article class="bp-contact-card"><span class="bp-contact-icon" aria-hidden="true">24h</span><h3>카카오톡 단체방 · 24시간 응답</h3><p>착수금 입금 확인 후 로앤이 변호사 전원이 참여하는 카카오톡 단체방을 열어 드려요. 밤낮으로 문의에 답해 드릴게요.</p><p style="margin-top:12px">피해자 사건은 형사사법포털(KICS·킥스)을 통해서도 진행 상황을 확인하기 어려운 경우가 있어요. 로앤이는 <strong>수사기관에 정기적으로 직접 연락하여 사건 경과를 파악하고, 카카오톡 단체방에 계속해서 진행 상황을 공유해요.</strong></p></article></div> ${carousel('bp-chat-rail','로앤이 의뢰인과 실제로 나눈 대화예요.',chats)}<p class="bp-communication-note">로앤이 전체 의뢰인의 공개 대화 일부를 기존 홈페이지에서 발췌했어요. 금융센터에 한정된 후기는 아니에요. 개인정보와 사건 식별 정보는 제외했으며, 재판·수사 일정에 따라 답변 시점은 달라질 수 있어요.</p>${carousel('bp-lawtalk-rail','로앤이 전체 공개 로톡 상담 후기예요.',lawtalk)}<p class="bp-communication-note">기존 홈페이지에 공개된 로톡 상담 후기의 일부를 발췌했어요. 작성자 정보는 표시하지 않으며, 각 후기의 원문 링크에서 자세한 내용을 확인할 수 있어요. 개별 상담 경험은 사건 결과를 보장하지 않아요.</p></div></section>`;
}

const newsRoot='/centers/news',newsOrigin='https://rohandlee-finance.com';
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
for(let i=pressRecords.length-1;i>=0;i--){const n=pressRecords[i];if(!/사기|투자|재산범죄|보이스피싱|전세|코인|횡령|배임|피해금|금융|가상자산|대여금|공사대금|한국소비자원|여성조선|이슈메이커|피해자 감별사회/.test(n.title+' '+n.summary+' '+n.media))pressRecords.splice(i,1);}
pressRecords.sort((a,b)=>b.date.localeCompare(a.date));
for(const n of pressRecords){n.path=newsRoot+'/'+n.slug;allowed.add(n.path);}
function newsCards(list){return '<div class="bp-news-grid">'+list.map(n=>`<article class="bp-news-card" data-media="${esc(n.media)}" data-topic="${esc(n.category)}" data-person="${esc(n.title+' '+n.summary)}" data-month="${n.date.slice(0,7)}"><a href="${n.path}" class="bp-news-card-link"><div class="bp-news-meta"><span>${esc(n.firmCase?"로앤이 수행 사건":n.category)}</span><span>${esc(n.media)}</span></div><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><div class="bp-news-date"><time datetime="${n.date}">${n.date.replaceAll('-','.')}</time><span>자세히 보기 ↗</span></div></a></article>`).join('')+'</div>';}
function protectNews(){return `<section class="bp-section bp-news-home" id="bp-news"><div class="bp-wrap"><div class="bp-heading"><div><h2>뉴스·언론 보도</h2><p>로앤이의 피해자 대리와 법률 활동 소식을 만나보세요.</p></div><a href="${newsRoot}">전체 뉴스 ${pressRecords.length}건 ↗</a></div>${newsCards(pressRecords.slice(0,6))}</div></section>`;}
function pressList(html){return html.replaceAll('https://lawfirmrohandlee.com/centers/news',newsOrigin+newsRoot).replace(/<main>[\s\S]*?<\/main>/,`<main><section class="bp-section bp-news-list" id="bp-news"><div class="bp-wrap"><div class="bp-news-breadcrumb"><a href="/">금융·재산범죄 피해자 전문센터</a> / 뉴스</div><div class="bp-heading"><div><h1>로앤이 뉴스·언론 보도</h1><p>피해자 대리 활동, 언론 인터뷰와 법률 의견을 확인해 보세요.</p></div><a href="/legal-information">금융범죄 법률정보 ↗</a></div><div class="bp-news-toolbar"><label><span>기사 검색</span><input type="search" placeholder="언론사, 제목, 주제 검색" data-news-search/></label><label><span>언론사</span><select data-news-media aria-label="언론사"><option value="">전체 언론사</option>${[...new Set(pressRecords.map(n=>n.media))].sort().map(x=>`<option>${esc(x)}</option>`).join('')}</select></label><label><span>주제</span><select data-news-topic aria-label="보도 주제"><option value="">전체 주제</option>${[...new Set(pressRecords.map(n=>n.category))].sort().map(x=>`<option>${esc(x)}</option>`).join('')}</select></label><label><span>변호사</span><select data-news-person aria-label="변호사"><option value="">전체 변호사</option><option>이유림</option><option>노채은</option></select></label><label><span>보도월</span><select data-news-month aria-label="보도월"><option value="">전체 기간</option>${[...new Set(pressRecords.map(n=>n.date.slice(0,7)))].map(x=>`<option>${x}</option>`).join('')}</select></label><span data-news-count aria-live="polite">${pressRecords.length}건의 보도</span></div>${newsCards(pressRecords)}<p data-news-empty hidden>검색 조건에 맞는 기사가 없어요.</p><p class="bp-news-note">언론 보도 내용을 요약한 소개 제목이에요. 기사 원문은 해당 언론사에서 확인해 주세요. 수사 단계의 혐의와 송치 결과는 유죄 확정을 의미하지 않아요.</p></div></section></main>`).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:'로앤이 뉴스·언론 보도',url:newsOrigin+newsRoot,mainEntity:{'@type':'ItemList',numberOfItems:pressRecords.length,itemListElement:pressRecords.map((n,i)=>({'@type':'ListItem',position:i+1,name:n.title,url:newsOrigin+n.path}))}})+'</script>');}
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

 <div class="bp-editorial-links"><a href="/centers/news">언론 보도 전체 보기 ↗</a><a href="/legal-information">금융범죄 법률정보 보기 ↗</a></div></div></section>`;
}

function center(html,key){
 const recovery='<section class="bp-section bp-tinted bp-recovery-steps"><div class="bp-wrap"><div class="bp-heading"><div><h2>가해자 처벌과 피해금 회복을 함께 생각해요.</h2><p>고소만으로 피해금이 자동 반환되지는 않아요. 사건에 맞춰 형사 대응과 재산 회복 방안을 함께 살펴봐요.</p></div></div><div class="bp-types">'+[['1. 사건과 자금 흐름 확인','송금 내역, 계약서, 대화와 거래 기록을 정리해요.'],['2. 형사고소와 수사 대응','기망이나 횡령·배임의 정황을 확인하고 수사 절차를 도와요.'],['3. 재산 보전과 민사 절차','가압류, 반환 청구, 손해배상과 집행 가능성을 검토해요.']].map(([h,b])=>'<div class="bp-type-group"><h3>'+h+'</h3><p>'+b+'</p></div>').join('')+'</div></div></section>';
 const main=hero('finance')+shortcuts+protectInterview()+proof()+typeSection(financeGroups)+recovery+guideSection(guideItems)+legalHome()+protectLawyers()+protectCommunication()+protectEditorial()+protectNews()+faqSection()+cases('금융')+financeAreaLinks()+contact;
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
const faqItems=[["돈을 돌려받을 수 있을까요?", "상대방 재산, 피해금 이동 경로, 자료와 법적 절차에 따라 달라져요. 형사고소와 별도로 보전·반환 청구·집행 가능성을 검토해요.", "/legal-information/recovery"], ["보이스피싱이 의심되면 무엇부터 해야 하나요?", "추가 이체를 멈추고 안전한 전화로 금융회사와 경찰에 즉시 연락하세요. 지급정지 및 피해구제 신청 대상인지 확인하고 송금 자료를 보존해 주세요.", "/legal-information/voice-phishing"], ["투자 손실과 투자 사기는 어떻게 구분하나요?", "투자 전 어떤 설명을 들었고 실제 자금이 어떻게 사용됐는지 확인해요. 손실만으로 사기가 성립하는 것은 아니에요.", "/legal-information/investment-fraud"], ["형사고소만 하면 피해금이 돌아오나요?", "형사처벌과 피해금 반환은 별개의 문제예요. 합의, 민사 청구 또는 적용 가능한 배상 절차와 집행 가능성을 함께 살펴봐요.", "/legal-information/criminal-civil"], ["가해자가 재산을 빼돌릴까 걱정돼요.", "금전채권과 보전 필요성을 소명할 수 있는지 확인하고 가압류 등 가능한 보전 절차를 검토해요.", "/legal-information/asset-preservation"], ["횡령·배임 피해도 상담할 수 있나요?", "네. 회사나 개인의 위탁관계, 자금 사용 내역, 계약과 결재 자료를 살펴봐요.", "/legal-information/embezzlement"], ["불송치 통지를 받았어요.", "통지서와 이유를 확인한 뒤 이의신청 등 후속 절차의 대상과 기한을 살펴봐요.", "/legal-information/objection"], ["대표변호사와 상담한 뒤 담당자가 바뀌나요?", "바뀌지 않아요. 대표변호사와 파트너변호사가 직접 진행하고, 휴대폰 번호와 카카오톡 단체방으로 소통해요.", "/#bp-lawyers"], ["수사 진행 상황은 어떻게 알려주나요?", "킥스에서 확인하기 어려운 피해자 사건은 수사기관에 정기적으로 직접 연락하고 단체방에 경과를 공유해요.", "/#bp-communication"], ["증거가 다 없어도 상담할 수 있나요?", "남아 있는 송금 내역, 문자와 거래 자료부터 함께 정리해요. 처음부터 모든 자료를 갖추지 않으셔도 괜찮아요.", "/legal-information/first-response"]];
function faqSection(){return '<section class="bp-section bp-faq" id="faq"><div class="bp-wrap"><div class="bp-heading"><div><h2>상담 전에 궁금한 이야기.</h2><p>지금 가장 궁금한 것부터 확인해 보세요.</p></div></div><div class="bp-faq-grid">'+faqItems.map(([q,a,link])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p><a href="'+esc(link)+'">관련 안내 ↗</a></details>').join('')+'</div></div></section>'}
function localCanonical(url){return publicOrigin+(url===roots[2]||url==='/'?'/':url);}
function seo(html,url){
 const canonical=localCanonical(url);
 html=html.replace(/<link\b(?=[^>]*rel=["']canonical["'])[^>]*>/gi,'').replace(/<meta\b(?=[^>]*property=["']og:url["'])[^>]*>/gi,'').replace('</head>','<link rel="canonical" href="'+canonical+'"/><meta property="og:url" content="'+canonical+'"/></head>');
 if(relationship.some(r=>r.localPath===url)||url===legalRoot||url.startsWith(legalRoot+'/'))html=html.replace(/<meta name="robots" content="[^"]*"\/>/,'<meta name="robots" content="noindex,follow"/>');
 if(url==='/'||url===roots[2]){
 const title='국내최초 종합 피해자 전문로펌 l 로앤이 l 금융·재산범죄 피해자 전문센터',desc='국내 최초 종합 피해자 전문 로펌 로앤이 금융·재산범죄 피해자 전문센터. 노채은 대표변호사 직접 상담·수행, 투자사기·보이스피싱·코인사기·전세사기·횡령·배임 피해 형사고소, 가압류, 민사소송과 피해금 회복.';
 html=html.replace(/<title>[\s\S]*?<\/title>/,'<title>'+title+'</title>').replace(/<meta\b(?=[^>]*name=["']description["'])[^>]*>/gi,'<meta name="description" content="'+desc+'"/>').replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):title["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+title+'"')).replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):description["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+desc+'"'));
 const schema={'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':publicOrigin+'/#website',url:publicOrigin+'/',name:'로앤이 금융·재산범죄 피해자 전문센터',inLanguage:'ko-KR'},{'@type':'LegalService','@id':publicOrigin+'/#center',name:'로앤이 금융·재산범죄 피해자 전문센터',url:publicOrigin+'/',telephone:'+82-32-207-8788',parentOrganization:{'@type':'Organization','@id':origin+'/#organization',name:'법률사무소 로앤이',url:origin},employee:{'@type':'Person',name:'노채은',jobTitle:'대표변호사',url:publicOrigin+'/lawyers/roh-chaeeun'}},{'@type':'WebPage','@id':publicOrigin+'/#webpage',url:publicOrigin+'/',name:title,description:desc,inLanguage:'ko-KR',isPartOf:{'@id':publicOrigin+'/#website'},about:{'@id':publicOrigin+'/#center'},citation:{'@type':'NewsArticle',name:'여성조선 이유림·노채은 변호사 인터뷰',url:'https://woman.chosun.com/news/articleView.html?idxno=125719',datePublished:'2026-05-04'}},{'@type':'FAQPage',mainEntity:faqItems.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},{'@type':'ItemList',name:'대표 수행 사례',itemListElement:proofCases.map((r,i)=>({'@type':'ListItem',position:i+1,name:r.title,url:publicOrigin+r.localPath}))},{'@type':'Book',name:'피해자 감별사회',author:[{'@type':'Person',name:'이유림'},{'@type':'Person',name:'노채은'}],publisher:{'@type':'Organization',name:'박영사'},url:'https://www.yes24.com/product/goods/195038155'}]};
 html=html.replace(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,'').replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script></head>');
 }else html=html.replace(/(<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,a,b,c)=>{try{const data=JSON.parse(b);const walk=(x,k)=>{if(Array.isArray(x))return x.map(v=>walk(v,k));if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([key,v])=>[key,walk(v,key)]));if(typeof x==='string'&&['url','@id','item','mainEntityOfPage'].includes(k)&&x.startsWith(origin+'/')){const p=x.slice(origin.length).split('#')[0];if(p!=='/'&&allowed.has(p))return localCanonical(p)+x.slice(origin.length+p.length);}return x};return a+JSON.stringify(walk(data,''))+c}catch{return m}});
 return html;
}
function contentPage(url,title,desc,body,schema){let html=pressTemplate.replace(/<main>[\s\S]*?<\/main>/,'<main>'+body+'</main>').replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(title)+' | 로앤이</title>').replace(/<meta name="description" content="[^"]*"\/>/,'<meta name="description" content="'+esc(desc)+'"/>').replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):title["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+esc(title)+'"')).replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):description["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+esc(desc)+'"')).replace(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,'').replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script></head>');return seo(warmPage(shell(html,url)),url)}

function financeAreaLinks(exclude=''){
 const items=financeAreas.filter(a=>a.slug!==exclude).map(a=>'<li><a href="'+esc(a.path)+'">'+esc(a.region)+' 피해 안내 ↗</a></li>').join('');
 return '<section class="bp-section bp-tinted" id="bp-area-guide"><div class="bp-wrap"><div class="bp-heading"><div><h2>전국 사건 수행 · 지역별 금융사기 피해 안내</h2><p>실제 사무소는 경기도 부천시에 있으며, 해당 지역 관할 사건 수행 및 전국 비대면·온라인 상담을 안내해요.</p></div></div><ul style="display:flex;flex-wrap:wrap;gap:12px 24px;padding-left:1.25em">'+items+'</ul></div></section>';
}
function financeAreaDetail(a){
 const shortTitle=a.title.replace(/ \| 로앤이$/,'');
 const url=publicOrigin+a.path;
 const areaServed=[...a.served.map(name=>({'@type':'City',name})),{'@type':'Country',name:'대한민국',identifier:'KR'}];
 const common='로앤이는 경기도 부천시 부일로205번길 54, 205호에만 실제 사무소를 두고 있어요. '+a.region+'에 별도 분사무소는 없으며, 해당 지역 관할 사건 수행 및 전국 비대면·온라인 상담(필요 시 부천 본사무소 방문 상담 예약)을 제공해요.';
 const sources=[...a.sources,['공소청법 · 2026년 10월 2일 시행','https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=&chrClsCd=010202&efYd=20261002&lsiSeq=290007&urlMode=lsInfoP']];
 const body='<section class="bp-section bp-news-detail bp-legal-detail"><div class="bp-wrap"><nav class="bp-news-breadcrumb" aria-label="현재 위치"><a href="/">금융·재산범죄 피해자 전문센터</a> / '+esc(a.region+' 피해 안내')+'</nav><article class="bp-news-detail-card"><h1>'+esc(shortTitle)+'</h1><div class="bp-legal-byline"><a href="/lawyers/roh-chaeeun">센터 총괄 노채은 대표변호사</a> · 관할 및 법령 확인 기준: 2026.12.31</div><p>'+esc(a.description)+'</p><div class="bp-legal-answer"><strong>피해 상황부터 함께 확인해요.</strong><p>'+esc(a.lead)+'</p><p>'+esc(common)+'</p><p>상담·사건 수행 지역: '+esc(a.regionLabel)+' 및 대한민국 전국.</p></div><div class="bp-prose"><h2>지원하는 법률서비스</h2><ul>'+a.services.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul><nav class="bp-legal-toc" aria-label="글 목차"><strong>이 글의 목차</strong><ol>'+a.sections.map(([h],i)=>'<li><a href="#area-section-'+i+'">'+esc(h)+'</a></li>').join('')+'</ol></nav>'+a.sections.map(([h,p],i)=>'<h2 id="area-section-'+i+'">'+esc(h)+'</h2><p>'+esc(p)+'</p>').join('')+'<h2>상담과 사건 진행</h2><p>노채은 대표변호사는 금융·재산범죄 피해자 전문센터를 총괄하며, 부천도시공사 인사위원, 인천지방법원 부천지원 마을변호사, 한국소비자원 소송지원 변호사 이력이 있어요. 대표변호사가 직접 상담하고 대표·파트너변호사가 담당자 변경 없이 사건을 진행해요. 형사고소와 별도 민사 회수 방안을 함께 검토해요.</p></div><div class="bp-legal-sources"><h2>공식 관할 및 법령 확인 자료</h2>'+sources.map(([name,link])=>'<a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' ↗</a>').join('')+'</div><h2>자주 묻는 질문</h2><div class="bp-faq-grid">'+a.faq.map(([q,v])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(v)+'</p></details>').join('')+'</div><p class="bp-note">이 안내는 일반 법률정보이며 개별 사건의 관할과 법적 판단 및 피해금 회수 가능성은 사실관계와 적용 법령, 상대방의 재산 상황에 따라 달라져요.</p><a class="bp-cta" href="'+freeInquiry+'">비밀 상담 신청 ↗</a> <a class="bp-gentle" href="'+booking+'">전화 및 방문상담 예약하기 ↗</a></article><section class="bp-legal-related"><h2>관련 금융범죄 법률정보</h2><ul>'+a.related.map(([name,link])=>'<li><a href="'+esc(link)+'">'+esc(name)+' ↗</a></li>').join('')+'</ul></section><a class="bp-gentle bp-back-news" href="/">← 금융·재산범죄 피해자 전문센터</a></div></section>'+financeAreaLinks(a.slug);
 const schema={'@context':'https://schema.org','@graph':[
  {'@type':'WebPage',url,name:a.title,description:a.description,inLanguage:'ko-KR',citation:sources.map(([name,url])=>({'@type':'CreativeWork',name,url}))},
  {'@type':'Service',name:shortTitle,description:a.description,url,provider:{'@id':publicOrigin+'/#legalservice'},serviceType:a.services,areaServed},
  {'@type':'FAQPage',mainEntity:a.faq.map(([q,v])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:v}}))},
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'금융·재산범죄 피해자 전문센터',item:publicOrigin+'/'},{'@type':'ListItem',position:2,name:a.region+' 피해 안내',item:url}]}
 ]};
 let html=contentPage(a.path,shortTitle,a.description,body,schema);
 // Keep social previews identical to the requested search title.
 html=html.replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):title["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+esc(a.title)+'"'));
 if(!html.includes('<title>'+esc(a.title)+'</title>')||!html.includes('<link rel="canonical" href="'+url+'"/>')||!html.includes('content="'+esc(a.description)+'"'))throw Error('Invalid finance area metadata: '+a.path);
 if(/수거책|전달책|인출책|피의자|가해자\s*(?:변호|방어)|rohandlee-defense\.com/.test(html))throw Error('Prohibited defense content in finance area: '+a.path);
 return html;
}

function legalHome(){return '<section class="bp-section bp-legal-home" id="bp-legal"><div class="bp-wrap"><div class="bp-heading"><div><h2>지금 궁금한 법률정보</h2><p>신고부터 불복, 피해 회복까지 상황별로 확인해요.</p></div><a href="'+legalRoot+'">전체 법률정보 ↗</a></div><div class="bp-legal-grid">'+legalArticles.slice(0,4).map(legalCard).join('')+'</div></div></section>'}
function legalCard(a){return '<article class="bp-legal-card" data-legal-category="'+esc(a.category)+'"><a href="'+a.path+'"><span>'+esc(a.category)+'</span><h3>'+esc(a.h1||a.title)+'</h3><p>'+esc(a.answer)+'</p><small>자세히 보기 ↗</small></a></article>'}
function legalArchive(){const categories=[...new Set(legalArticles.map(a=>a.category))];const body='<section class="bp-section bp-legal-archive"><div class="bp-wrap"><h1>금융·재산범죄 피해자 법률정보</h1><p>피해자의 상황에 맞춰 신고와 증거, 불복 절차, 재판과 권리 회복을 살펴보세요.</p><div class="bp-news-toolbar bp-legal-toolbar"><label><span>법률정보 검색</span><input type="search" data-legal-search placeholder="보이스피싱, 가압류, 코인 등"/></label><label><span>주제</span><select data-legal-category-filter><option value="">전체 주제</option>'+categories.map(c=>'<option>'+esc(c)+'</option>').join('')+'</select></label><span data-legal-count aria-live="polite">'+legalArticles.length+'개의 안내</span></div><div class="bp-legal-grid">'+legalArticles.map(legalCard).join('')+'</div><p data-legal-empty hidden>찾는 안내가 없어요. 다른 검색어로 확인해 주세요.</p></div></section><section class="bp-section bp-tinted"><div class="bp-wrap"><div class="bp-heading"><h2>피해 유형별 안내</h2></div><div class="bp-types">'+financeGroups.map(([t,items])=>'<div class="bp-type-group"><h3>'+esc(t)+'</h3>'+items.map(([href,label])=>anchor(href,label)).join('')+'</div>').join('')+'</div></div></section>';return contentPage(legalRoot,'금융·재산범죄 피해자 법률정보','로앤이 금융범죄 법률정보: 사기 고소, 피해금 회수, 가압류, 횡령·배임과 피해자 권리',body,{'@context':'https://schema.org','@type':'CollectionPage',name:'금융·재산범죄 피해자 법률정보',url:publicOrigin+legalRoot,mainEntity:{'@type':'ItemList',itemListElement:legalArticles.map((a,i)=>({'@type':'ListItem',position:i+1,name:a.h1||a.title,url:publicOrigin+a.path}))}});}
function legalDetail(a){const list=a.casePaths?a.casePaths.map(p=>{const item=relationship.find(r=>r.localPath===p);if(!item)throw Error('Missing verified finance case: '+p);return item}):a.match?relationship.filter(r=>new RegExp(a.match).test(r.title+' '+r.category)).slice(0,3):[];const related=legalArticles.filter(x=>a.related.includes(x.slug));const heading=a.h1||a.title,desc=a.description||a.answer;const profile=a.seoTitle?'<section class="bp-legal-answer"><h2>금융·재산범죄 피해자 상담 안내</h2><p>노채은 대표변호사(금융·재산범죄 센터 총괄)는 부천도시공사 인사위원, 인천지방법원 부천지원 마을변호사, 한국소비자원 소송지원 변호사 이력이 있어요.</p><p>서울·수도권 및 전국 비대면·온라인 상담 가능, 전국 다수 피해자 상담 가능합니다. 필요 시 경기도 부천시 부일로205번길 54, 205호 본사무소의 방문 상담을 예약하실 수 있어요.</p></section>':'';const checklist=a.checklist?'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse"><caption style="text-align:left;padding:8px 0">유형별 피해 자료 점검</caption><thead><tr>'+a.checklist.headers.map(h=>'<th scope="col" style="padding:10px;border:1px solid #d9dfd8;text-align:left;background:#f5f7f2">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+a.checklist.rows.map(row=>'<tr>'+row.map((cell,i)=>'<'+(i===0?'th scope="row"':'td')+' style="padding:10px;border:1px solid #d9dfd8;text-align:left;vertical-align:top">'+esc(cell)+'</'+(i===0?'th':'td')+'>').join('')+'</tr>').join('')+'</tbody></table></div>':'';const body='<section class="bp-section bp-news-detail bp-legal-detail"><div class="bp-wrap"><div class="bp-news-breadcrumb"><a href="'+legalRoot+'">금융범죄 법률정보</a> / '+esc(a.category)+'</div><article class="bp-news-detail-card"><span class="bp-case-result">'+esc(a.category)+'</span><h1>'+esc(heading)+'</h1><div class="bp-legal-byline">로앤이 금융·재산범죄 피해자 전문센터 · <a href="/lawyers/roh-chaeeun">센터 총괄 노채은 대표변호사</a><br/>'+(a.dateModified?'최종 수정일: <time datetime="'+esc(a.dateModified)+'">'+esc(a.dateModified)+'</time>':guideNote(a)||('법령 확인 기준: 2026.12.29'+(a.slug==='extortion-after-transfer'?'':' · 공개 전 담당변호사 검토 예정')))+'</div><div class="bp-legal-answer"><strong>먼저 답해드릴게요.</strong><p>'+esc(a.answer)+'</p>'+(a.slug==='victim-opinion-petition'?'<p><a href="https://lawfirmrohandlee.com/apps/sincerity">진심의무게 작성 도구 안내 ↗</a></p><p><a href="https://pf.kakao.com/_YxgWxcn/chat">작성한 탄원서와 사건 진행 상황 상담하기 ↗</a></p>':'')+'</div><div class="bp-prose">'+'<nav class="bp-legal-toc" aria-label="글 목차"><strong>이 글의 목차</strong><ol>'+a.sections.map(([h],i)=>'<li><a href="#legal-section-'+i+'">'+esc(h)+'</a></li>').join('')+'</ol></nav>'+a.sections.map(([h,p],i)=>'<h2 id="legal-section-'+i+'">'+esc(h)+'</h2><p>'+esc(p)+'</p>'+(a.checklist?.section===h?checklist:'')).join('')+(a.slug==='investment-fraud'?'<p>단체 채팅방·가짜 HTS·수익 인증과 관련된 피해라면 <a href="/legal-information/reading-room-fraud">리딩방 사기 피해자 증거 정리 및 고소·회수 안내 ↗</a>에서 구체적인 자료 준비 방법을 살펴보세요.</p>':'')+'</div>'+profile+'<div class="bp-legal-sources"><h2>관련 법령 원문</h2>'+a.sources.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>').join('')+'</div><h2>자주 묻는 질문</h2><div class="bp-faq-grid">'+a.faq.map(([q,v])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(v)+'</p></details>').join('')+'</div><p class="bp-note">일반 법률정보이며, 개별 사건 판단은 사실관계와 적용 법령에 따라 달라져요.</p><a class="bp-cta" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a class="bp-gentle" href="'+booking+'">전화 및 방문상담 예약하기 ↗</a></article>'+(list.length?'<section class="bp-legal-related"><h2>관련 실제 수행 사례</h2><div class="bp-proof-grid">'+list.map(caseCard).join('')+'</div>'+(a.casePaths?'<p class="bp-note">기존 공개 수행 사례이며, 사건마다 결과는 다릅니다. 기소는 유죄 확정을 뜻하지 않으며 피해금 회수를 보장하지 않아요.</p>':'')+'</section>':'')+'<section class="bp-legal-related"><h2>함께 읽으면 좋은 법률정보</h2><div class="bp-legal-grid">'+related.map(legalCard).join('')+'</div></section><a class="bp-gentle bp-back-news" href="'+legalRoot+'">← 법률정보 전체 보기</a></div></section>';const schema={'@context':'https://schema.org','@graph':[{'@type':'Article',...(a.dateModified?{dateModified:a.dateModified,...(a.datePublished?{datePublished:a.datePublished}:{})}:guideNote(a)?{dateModified:'2026-12-30',...(!a.updated?{datePublished:'2026-12-30'}:{})}:{}),headline:heading,description:desc,url:publicOrigin+a.path,publisher:{'@type':'Organization','@id':origin+'/#organization',name:'법률사무소 로앤이'},inLanguage:'ko-KR',citation:a.sources.map(([name,url])=>({'@type':'CreativeWork',name,url}))},{'@type':'FAQPage',mainEntity:a.faq.map(([q,v])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:v}}))},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'금융·재산범죄 피해자 전문센터',item:publicOrigin+'/'},{'@type':'ListItem',position:2,name:'법률정보',item:publicOrigin+legalRoot},{'@type':'ListItem',position:3,name:heading,item:publicOrigin+a.path}]}]};let result=contentPage(a.path,heading,desc,body,schema);if(a.seoTitle)result=result.replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(a.seoTitle)+'</title>').replace(/<meta\b(?=[^>]*(?:property|name)=["'](?:og|twitter):title["'])[^>]*>/gi,m=>m.replace(/content="[^"]*"/,'content="'+esc(a.seoTitle)+'"'));return result;}
function caseSource(r){return publishedCases[decodeURIComponent(r.href).split('/cases/').at(-1)];}
function renderCaseBody(raw){
 // Published text only; omit embedded exhibits/images and never insert raw HTML.
 const clean=raw.replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/<[^>]*>/g,'').replace(/\n{3,}/g,'\n\n');
 const inline=t=>esc(t).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,href)=>{const rawHref=href.replaceAll('&amp;','&');return rawHref.startsWith('https://')?'<a href="'+esc(rawHref)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>':label});
 return clean.split(/\n\s*\n/).map(block=>{const t=block.trim();if(!t||t==='텍스트')return '';if(/^#{1,4}\s/.test(t))return '<h2>'+inline(t.replace(/^#{1,4}\s+/,''))+'</h2>';if(/^\*\*[^*]+\*\*$/.test(t))return '<h2>'+inline(t.replace(/^\*\*|\*\*$/g,''))+'</h2>';if(t.split('\n').every(x=>/^[-*]\s/.test(x)))return '<ul>'+t.split('\n').map(x=>'<li>'+inline(x.replace(/^[-*]\s+/,''))+'</li>').join('')+'</ul>';return '<p>'+t.split('\n').map(inline).join('<br/>')+'</p>'}).join('');
}
function caseDetail(r){const desc=r.summary||r.title,source=caseSource(r),related=legalArticles.filter(a=>a.match&&new RegExp(a.match).test(r.title+' '+r.category)).slice(0,3);return contentPage(r.localPath,r.title,desc,'<section class="bp-section bp-news-detail bp-case-detail"><div class="bp-wrap"><div class="bp-news-breadcrumb"><a href="/centers/cases">실제 수행 사례</a> / '+esc(r.category)+'</div><article class="bp-news-detail-card"><span class="bp-case-result">'+esc(r.result)+'</span><h1>'+esc(r.title)+'</h1><p class="bp-legal-answer">'+esc(desc)+'</p>'+(r.author?'<p class="bp-legal-byline">기존 공개 기록의 담당 표기: '+esc(r.author)+'</p>':'')+(source?.registered?'<p class="bp-note">기존 사이트 등록일: <time datetime="'+source.registered+'">'+source.registered+'</time> · 사건 결과일이 아니에요.</p>':'')+(source?.content?'<div class="bp-prose">'+renderCaseBody(source.content)+'</div>':'')+'<p class="bp-note">'+(source?.full?'기존 공개 상세 본문을 옮겼어요. 기존 삽입 이미지와 문서 사진은 제외했어요.':'기존 공개 요약을 옮겼어요.')+' 선고 확정 여부나 결과일은 공개 자료에 없는 경우 단정하지 않아요. 기소는 유죄 확정이 아니며 사건 결과를 보장하지 않아요.</p><a class="bp-gentle" href="'+esc(origin+r.href)+'">기존 공개 기록 읽기 ↗</a><a class="bp-cta" href="'+freeInquiry+'">무료 비밀 상담 신청 ↗</a><a href="/lawyers/roh-chaeeun">센터 총괄 노채은 대표변호사 소개 ↗</a></article>'+(related.length?'<section class="bp-legal-related"><h2>관련 법률정보</h2><div class="bp-legal-grid">'+related.map(legalCard).join('')+'</div></section>':'')+'<a class="bp-gentle bp-back-news" href="/centers/cases">← 사례 전체 보기</a></div></section>',{'@context':'https://schema.org','@type':'WebPage',url:publicOrigin+r.localPath,name:r.title,description:desc,citation:origin+r.href});}
function caseArchive(){const body='<section class="bp-section bp-archive"><div class="bp-wrap"><h1>금융·재산범죄 피해자 실제 수행 사례</h1><p>로앤이가 공개한 피해자 대리 기록을 사건 결과별로 찾아볼 수 있어요.</p><p class="bp-note">공개 요약에서 확인할 수 있는 사건 결과를 표시해요. 결과일과 확정 여부는 원문에서 확인해 주세요. <a href="/centers/news">월별 언론 보도는 뉴스에서 확인해 보세요 ↗</a></p></div></section>'+cases('금융');return contentPage('/centers/cases','금융·재산범죄 피해자 실제 수행 사례','로앤이 금융·재산범죄 피해자 대리 사례 검색 및 결과별 분류',body,{'@context':'https://schema.org','@type':'CollectionPage',url:publicOrigin+'/centers/cases',name:'금융·재산범죄 피해자 실제 수행 사례',mainEntity:{'@type':'ItemList',itemListElement:relationship.map((r,i)=>({'@type':'ListItem',position:i+1,name:r.title,url:publicOrigin+r.localPath}))}});}
function relatedCases(html,url){if(!url.startsWith(roots[1]+'/')||url.includes('/guide/'))return html;const key=url.split('/').at(-1);const rules={rape:/강간|성폭력/,molestation:/추행/,intoxication:/약물|준강간/,stalking:/스토킹|교제폭력|협박/,workplace:/직장|군인/,distribution:/유포|촬영/, 'hidden-camera':/촬영/,deepfake:/딥페이크/,online:/온라인|유포/,minors:/미성년|아동/,family:/친족|가정/,std:/성병/};const topicMap={rape:['evidence-without-recording','delayed-report','first-investigation'],molestation:['first-investigation','settlement-and-damages','male-victim'],intoxication:['evidence-without-recording','first-investigation'],stalking:['stalking-protection','digital-threat','false-report-response'],workplace:['military-victim','settlement-and-damages'],distribution:['digital-threat','stalking-protection'],'hidden-camera':['digital-threat','evidence-without-recording'],deepfake:['digital-threat','evidence-without-recording'],online:['digital-threat','grooming'],minors:['grooming','delayed-report'],family:['grooming','delayed-report'],std:['settlement-and-damages','first-investigation']};const list=relationship.filter(r=>rules[key]?.test(r.title+' '+r.category)).slice(0,3),articles=legalArticles.filter(a=>(topicMap[key]||[]).includes(a.slug));html=html.replace(/<section\b[^>]*class="[^"]*related-legal-content[^"]*"[^>]*>[\s\S]*?<\/section>/g,'');return html.replace('</main>','<section class="bp-section bp-related"><div class="bp-wrap"><div class="bp-heading"><div><h2>관련 수행 기록과 법률정보</h2><p>성범죄·관계폭력 센터 총괄 — <a href="/lawyers/lee-yurim">이유림 대표변호사</a></p></div></div>'+(list.length?'<div class="bp-proof-grid">'+list.map(caseCard).join('')+'</div>':'')+(articles.length?'<div class="bp-legal-related"><div class="bp-legal-grid">'+articles.map(legalCard).join('')+'</div></div>':'')+'<p><a href="/centers/cases">전체 수행 사례 ↗</a> · <a href="'+legalRoot+'">법률정보 전체 보기 ↗</a> · <a href="/#faq">자주 묻는 질문 ↗</a></p></div></section></main>');}
function transform(html,url){if(url===newsRoot)html=pressList(html);if(url==='/lawyers/roh-chaeeun'){html=html.replaceAll('형사 피의자 대응 · 금융사기 피해자 대리 · 채권추심','금융·재산범죄 피해자 대리 · 재산 회복 · 채권추심').replaceAll('노채은 변호사 | 형사 피의자 대응 · 금융사기 피해자 대리','노채은 변호사 | 금융·재산범죄 피해자 대리').replace('노채은 변호사는 법률사무소 로앤이의 대표변호사로서 형사 피의자·피고인 대응과 금융사기 피해자 대리를 모두 담당한다.','노채은 대표변호사는 로앤이 금융·재산범죄 피해자 전문센터를 총괄해요.').replace('경찰조사·검찰 수사·구속영장 대응, 사기·횡령·배임·보이스피싱·전세사기 피해 지원까지 사건의 입장에 따라 구분하여 수행한다.','사기·횡령·배임·보이스피싱·전세사기 피해의 고소와 재산 회복 절차를 사건에 맞춰 함께 살펴봐요.');}if(url==='/lawyers/lee-yurim')html=html.replace(/<br\s*\/?>(?:법무법인 )?심앤이 소속변호사/g,'').replace(/<li[^>]*>[^<]*심앤이[^<]*<\/li>/g,'');if(url===roots[0])html=home(html);else if(roots.includes(url))html=center(html,['','protect','finance','justice'][roots.indexOf(url)]);return seo(warmPage(shell(relatedCases(replacePromoTiles(html),url),url)),url)}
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
for(const a of financeAreas){const dest=path.join(out,a.path.slice(1),'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,financeAreaDetail(a));}
fs.writeFileSync(path.join(out,'index.html'),transform(read('/centers/financial-fraud'),'/centers/financial-fraud'));
const canonicalPaths=[...allowed].filter(x=>x!==roots[2]&&x!==legalRoot&&!guideTarget(x)&&!x.startsWith(legalRoot+'/')&&!relationship.some(r=>r.localPath===x)); // summaries stay outside production sitemap until full migration
fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+canonicalPaths.map(x=>'<url><loc>'+esc(localCanonical(x))+'</loc></url>').join('')+'</urlset>');
fs.writeFileSync(path.join(out,'robots.txt'),release?'User-agent: *\nAllow: /\nSitemap: '+publicOrigin+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n');console.log('Finance botanical review built:',chosen.length+1,'pages;',records.size,'unique public cases.');

