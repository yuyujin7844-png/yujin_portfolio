# Dear Donut

도넛 브랜드 **Dear Donut**의 모바일 전용 페이지입니다. 포트폴리오용으로 제작한 가상 브랜드입니다.

- 메인: <https://yuyujin7844-png.github.io/yujin_portfolio/dear_dont/>
- 메뉴 소개: <https://yuyujin7844-png.github.io/yujin_portfolio/dear_dont/menu/>
- 디자인: Figma `Dear-Donut` (모바일 360) — 메인 3-4 / 메뉴 소개 204-766 / 메뉴 상세 모달 204-914
- 기술: Vite · React 18 · MUI

## 실행

```bash
npm install
npm run dev
```

## 화면 폭

시안(360px)을 기준으로 320~430px에서 늘어나고, 더 넓은 화면에서는 430px 폭으로 가운데에 보입니다 (`src/theme.js`의 `FRAME_MAX`).

## 구조

```
src/
├── main.jsx · menu.jsx    # 페이지별 시작 파일 (HTML: index.html, menu/)
├── theme.js               # 컬러·폰트·레이아웃 값
├── data/                  # home(메인) · menu(도넛 설명) · site(푸터·하단 탭)
├── hooks/                 # useMenuHash(열린 메뉴를 주소로 기억) · useNotice(준비 중 안내)
├── pages/                 # HomePage · MenuPage
├── sections/              # Hero · MyPick · Event
└── components/            # layout/ 헤더·하단 탭·푸터, ui/ 카드·모달·로고
```

## 동작

- 메뉴 카드를 누르면 상세 모달이 열리고 뒤가 투명한 검정으로 덮임
- 모달은 X, 바깥 영역, Esc, 휴대폰의 뒤로 가기로 닫힘 (주소 예: `menu/#cookie-cream`)
- 메인의 MY PICK 도넛을 누르면 해당 메뉴 설명이 바로 열림
- 아직 화면이 없는 버튼은 '준비 중' 안내를 표시

## 시안에 없어 임의로 채운 내용

- 쿠키 앤 크림을 제외한 도넛 4종의 설명·알레르기·원산지 (`src/data/menu.js`)
- 영양 정보 수치는 시안의 `000`, `00/00` 표기를 그대로 둠
