/*
  프로젝트 정보 수정 파일
  총 4개 프로젝트가 기본 등록되어 있습니다.
  각 프로젝트는 기획 내용 / 디자인 설정 / 일러스트레이션 세 부분으로 구성됩니다.

  이미지 파일을 assets/images 폴더에 넣은 뒤 아래 경로를 바꾸세요.
  cover: 메인 홈 대표 이미지
  planningImages: 기획 과정 이미지 (선택)
  designImages: 디자인 설정/시안 이미지 (선택)
  illustrationImages: 최종 일러스트 이미지
*/
const projects = [
  {
    id: "mayday-syndrome",
    title: "메이데이 신드롬",
    category: "GAME / TEAM PROJECT DIRECTOR / WORLD BUILDING / STORY / CHARACTER DESIGN / ILLUSTRATION",
    year: "2026",
    role: "Planning / Design / Illustration",
    summary: "『메이데이 신드롬』은 마법소녀 컨셉의 인터렉티브 게임 프로젝트, ,마법을 잃은 주인공이 되어 매직건 컨트롤러를 손에 쥐고 화면을 향해 직접 쏘며 마법소녀의 사명과 평범한 일상 사이에서 갈등하는 스토리를 담은 체감형 슈팅 게임",
    cover: "assets/images/MDS/MDS-cover.png",
    planning: "어린 시절 동경하던 마법 같은 이야기를 주제로 기획되었다, 어른이 되어도 여전히 마법같은 이야기를 꿈꾸거나 동경했던 사람들을 대상으로 막대기나 요술봉처럼 손에 직접 쥐고 마법을 쓰는 주체가 되어 이야기에 몰입하고 마음껏 즐길 수 있는 경험을 제안한다", 

    planningImages: [],
    design: "키치하고 비비드한 컬러감, 몽환적인 분위기의 도시,3D배경과 2D일러스트가 합쳐진 2.5D장르",
    designImages: [
  "assets/images/MDS/main-seona.png",
  "assets/images/MDS/main-mei.png",
  "assets/images/MDS/main-caym.png",
  "assets/images/MDS/main-null.png" ],
    illustrationText: "2026 대구콘텐츠페어 출품, 2026 NMGD 졸업전시회",
    illustrationImages: [],

    exhibitionImages: [
  "assets/images/MDS DP/exhibition-01.jpg",
  "assets/images/MDS DP/exhibition-02.jpg",
  "assets/images/MDS DP/exhibition-03.jpg"
   ],

    pdfs: [
  {
    title: "DESIGN ARCHIVE",
    file: "assets/pdf/mayday-syndrome/design-archive.pdf"
  },
  {
    title: "DETAIL ARCHIVE",
    file: "assets/pdf/mayday-syndrome/detail-MDS.pdf"
  },
  {
    title: "STORYBOOK",
    file: "assets/pdf/mayday-syndrome/storybook.pdf"
  }
],
  },
  {
    id: "coma",
    title: "COMA:혼수상태",
    category: "PERSONAL PROJECT",
    year: "2025",
    role: "Planning / Design / Illustration",
    summary: "『Coma:혼수상태』는 비주얼 노벨 장르로 플레이어는 지하인간 단체의 단원이 되어, 극 중 인간이 사라지는 이상현상을 밝혀내 플레이어는 이상현상이 벌어지는 이곳에서 벗어나야하는 스토리텔링 게임",
    cover: "assets/images/COMA/C-cover.png",
    planning: "포스트아포칼립스 세계관을 배경으로 플레이어는 세계관 속 캐릭터들의 서사와 심도있는 스토리로 흥미와 몰입감을 경험 할 수 있다.",
    planningImages: [],
    design: "포스트 아포칼립스, 메리배드엔딩, 캐릭터간의 서사 중심",
    designImages: ["assets/images/COMA/C-main-01.png", "assets/images/COMA/C-main-02.png"],
    illustrationText: "캐주얼한 그림체, 테크웨어 복장",
    illustrationImages: ["assets/images/COMA/ch-all.png", "assets/images/COMA/C-illust.png"],
    galleryCover: "assets/images/COMA/C-illust.png",
    pdfs: [
   {
    title: "PROJECT DETAILS",
    file: "assets/pdf/coma/detail-C.pdf"
   }
    ],
    
  },
  {
    id: "miche",
    title: "미체(未體)",
    category: "PERSONAL PROJECT",
    year: "2025",
    role: "Planning / Design / Illustration",
    summary: "『미체(未體)』는 TRPG CoC 장르로 플레이어의 스탯 수치를 설정하여 게임 내 특정 스탯 수치를 랜덤으로 돌려 성공/실패를 판정하는 추리형 롤플레잉 게임",
    cover: "assets/images/MICHE/M-cover.jpg",
    planning: "괴담/추리 콘텐츠의 연장선으로 플레이어가 직접 세계관 내 불가사의한 생물, ‘묘현호’를 조사하며 숨겨진 비밀을 파헤치는 스토리로 높은 몰입감을 준다",
    planningImages: [],
    design: "4가지 엔딩, 도시괴담 및 전설, 사이비종교 소재",
    designImages: ["assets/images/MICHE/M-main.jpg"],
    illustrationText: "낮은 채도, 붉은 색감, 노이즈",
    illustrationImages: ["assets/images/MICHE/M-illust-05.png", "assets/images/MICHE/M-illust-07.png"],
    galleryCover: "assets/images/MICHE/M-illust-05.png",
    pdfs: [
   {
    title: "PROJECT DETAILS",
    file: "assets/pdf/miche/detail-M.pdf"
   }
   ],
  },
  {
    id: "lune",
    title: "LUNE",
    category: "PERSONAL PROJECT",
    year: "2025",
    role: "Planning / Design / Illustration",
    summary: "『LUNE』은 AI로 만들어진 가상의 캐릭터로, AI를 활용한 가상 아이돌의 데뷔앨범티저 영상 프로젝트",
    cover: "assets/images/LUNE/L-cover.jpg",
    planning: "가상과 현실의 경계를 희미하게 만드는 AI기술력과 대중이 원하는 클린한 이미지의 아이돌 수요로 인간 중심의 아이돌 시장이 AI기술 중심으로 확장될 가능성을 탐구, ",
    planningImages: [],
    design: "독특한 세계관, 청량 컨셉과 다크 컨셉, 아트필름",
    designImages: [],
    illustrationText: "일정한 외형의 이미지, 이미지와 어울리는 곡 제작",
    illustrationImages: ["assets/images/LUNE/L-main.png", "assets/images/LUNE/L-illust-08.png", "assets/images/LUNE/L-illust-10.png"],
    galleryCover: "assets/images/LUNE/L-illust-08.png",
    pdfs: [
   {
    title: "PROJECT DETAILS",
    file: "assets/pdf/lune/detail-L.pdf"
   }
   ],
  }
];
