# LEUCOS

티트리 진정 스킨케어 가상 브랜드 **LEUCOS**의 메인 페이지와 세트 구매 페이지입니다. (포트폴리오용)

- 배포: <https://yuyujin7844-png.github.io/yujin_portfolio/leucos/>
- 디자인: Figma `LEUCOS_main` (웹 1920 · 모바일 360 기준) — 이미지·아이콘은 피그마에서 내려받아 `assets/`에 저장
- 스택: Vite 5 · React 18 · MUI v9 (`sx`) · Pretendard

## 실행

```bash
npm install
npm run dev     # 개발 서버
npm run build   # dist/ 빌드
npm run lint
```

## 구조

```
src/
├── App.jsx                     # 메인 페이지 섹션 조립
├── pages/DetailPage.jsx        # 세트 구매 페이지 (/detail/)
├── renderPage.jsx              # 페이지 공통 렌더 (테마 적용)
├── theme.js                    # 컬러/폰트/레이아웃 토큰
├── data/content.js             # 메뉴·스토리·상품·SNS 데이터
├── components/
│   ├── layout/  Header · Footer · ScrollTopButton
│   └── ui/      Container · CroppedImage · ProductCard · LikeButton
└── sections/    Hero · Story · SoothingLine · Set
    └── detail/  Purchase(Gallery) · DetailTabs · Intro · Care · Routine · Transparency
```

## 반응형

| 구간 | 주요 변화 |
|---|---|
| xl (1601~) | 웹 시안(1920) 배치 — 수딩 라인 카드가 사진 위로 겹침 |
| lg (1025~1600) | 노트북(시안 없음) — 웹 배치를 약 80%로 축소. 콘텐츠 최대 1160px, 섹션 사이 여백 약 70%, 본문 16px·작은 글자 12px 이상 |
| md (769~1024) | 태블릿(시안 없음) — 웹 구성을 유지하며 축소, 수딩 라인은 텍스트 → 사진 → 카드 3열 |
| xs (~768) | 모바일 시안(360) — 가운데 로고 + 메뉴 버튼, 스토리 3열 꽉 채움, 상품 가로 스크롤, 세트 구매 버튼, 가운데 정렬 푸터 |

브레이크포인트는 `theme.js`의 `BREAKPOINTS`에서 관리합니다. (`md`를 769로 변경해 768px까지 모바일)

## 인터랙션

- 스토리 카드: 마우스를 올리거나 탭하면 녹색 오버레이 + 문구 (시안의 Gentle 카드 상태) — 모바일은 문구 항상 표시
- 상품 카드 하트: 찜 토글 (토너는 시안처럼 찜된 상태로 시작)
- 맨 위로 버튼: 히어로를 지나면 나타남 (769px 이상)
- 세트 구매 페이지: 갤러리 좌우 이동, 수량에 따른 합계 계산, 탭 전환, 모바일 바로구매 시트
- 헤더: 스크롤하면 숨고, 화면 위쪽에 마우스를 올리면 내려옴 (터치 기기는 위로 스크롤할 때)
- GNB: 각 섹션으로 이동 (SHOP → 세트, ABOUT → 스토리, INGREDIENT → 수딩 라인, JOURNAL → 푸터)
