# 그린치과의원 (Green Dentist)

가상의 동네 치과 **그린치과의원**의 메인 페이지입니다. (포트폴리오용)

- 배포: <https://yuyujin7844-png.github.io/yujin_portfolio/green_dentist/>
- 디자인: Figma `greendentist_main` (웹 1920 · 모바일 360 기준) — 이미지·아이콘은 피그마에서 내려받아 `assets/`에 저장 (사진은 webp로 변환)
- 스택: Vite 5 · React 18 · MUI v9 (`sx`) · Pretendard · 마루 부리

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
├── App.jsx                     # 섹션 조립, 안내 문구(Snackbar)
├── theme.js                    # 컬러/폰트/브레이크포인트/레이아웃 토큰
├── data/content.js             # 메뉴·진료·약속·장비·의료진·진료시간 데이터
├── hooks/useSlider.js          # 가로 슬라이더 (스와이프·끌기·점 버튼)
├── components/
│   ├── layout/  Header · Footer · QuickMenu
│   └── ui/      Container · SectionTitle · SliderDots
└── sections/    Hero · Treatment · Promise · Equipment · Doctor · Location
```

## 반응형

| 구간 | 주요 변화 |
|---|---|
| xl (1601~) | 웹 시안(1920) 배치 |
| lg (1025~1600) | 노트북(시안 없음) — 웹의 약 80%. 콘텐츠 최대 1160px, 섹션 여백 약 65%, 본문 16px·작은 글자 12px 이상 |
| md (769~1024) | 태블릿(시안 없음) — 약속 2열, 진료 과목 가로 스크롤, 이력 상자는 사진 아래, 하단 고정 메뉴 |
| xs (~768) | 모바일 시안(360) — 가운데 로고 + 메뉴 버튼, 약속 1열(설명 항상 표시), 하단 고정 메뉴 |

## 인터랙션

- 헤더 메뉴: 마우스를 올리면 초록 버튼, 누르면 섹션으로 이동
- 약속 카드: 마우스를 올리면 어두운 배경 + 설명 (모바일·태블릿은 항상 표시)
- 장비·의료진: 스와이프, 마우스로 끌기, 점 버튼으로 넘기기
- 예약·로그인·SNS: 연결할 페이지가 없어 안내 문구 표시
