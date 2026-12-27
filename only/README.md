# ONLY, HERBAL TEA

무카페인 허브티 브랜드 **ONLY,** 의 메인·제품·기프트 페이지입니다. 포트폴리오용으로 제작한 가상 브랜드입니다.

- 배포 주소: <https://yuyujin7844-png.github.io/yujin_portfolio/only/>
- 제품 페이지: <https://yuyujin7844-png.github.io/yujin_portfolio/only/products/>
- 기프트 페이지: <https://yuyujin7844-png.github.io/yujin_portfolio/only/gift/>
- 디자인: Figma `Only_Tea-Brand` (웹 1920 / 모바일 360)
- 기술: Vite · React 18 · MUI

## 실행

```bash
npm install
npm run dev
```

## 반응형 기준 (`src/theme.js`)

| 구간 | 기준 |
| --- | --- |
| ~768px | 모바일 시안 |
| 769~1024px | 태블릿 |
| 1025~1600px | 노트북 (웹의 약 80%, 콘텐츠 최대 1160px) |
| 1601px~ | 웹 시안 |

## 구조

```
src/
├── main.jsx · products.jsx · gift.jsx  # 페이지별 시작 파일 (HTML: index.html, products/, gift/)
├── pages/                 # HomePage · ProductPage · GiftPage
├── theme.js               # 컬러·폰트·브레이크포인트
├── data/                  # content(공통·메인) · product(제품) · gift(기프트)
├── hooks/                 # useInView(화면에 들어왔는지) · useScrollToHash(다른 페이지에서 섹션으로)
├── utils/                 # asset(파일 경로) · reveal(등장 효과)
├── components/
│   ├── layout/   PageLayout · Header · Logo · Footer · ScrollTopButton
│   ├── product/  Gallery · QuantityBox
│   └── ui/       Container · SectionTitle · CenterTitle · TabNav · BuyBar · StepList · CardRow · ProductCard
└── sections/     메인 섹션, product/ 제품, gift/ 기프트 페이지 섹션
```

## 동작

- 히어로: 글이 한 줄씩 떠오르고, 같은 시간 동안 사진이 투명에서 선명하게 나타남 (약 3.2초)
- 브랜드 스토리: 화면에 들어오면 글이 한 줄씩 나타나고, 다 나온 뒤 버튼이 나타남
- 제품 페이지: 사진이 2.5초마다 자동으로 넘어가며 반복, 수량에 따라 합계 변경, 모바일에서는 구매 바가 아래에 고정
- 맨 위로 버튼: 769px 이상에서 콘텐츠 바깥 여백에 표시
- 컬렉션: 모바일에서는 옆으로 밀어서 보기
- 동작 줄이기 설정을 켠 사용자에게는 효과 없이 바로 표시
