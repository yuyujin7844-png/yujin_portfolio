import { createTheme } from '@mui/material/styles';

// ── 컬러 토큰 (피그마 Sometody_main 시안 기준) ─────────────────────
export const COLORS = {
  bg: '#FDFFFF', // 페이지 배경 / 버튼 텍스트
  ink: '#272F32', // 메인 타이틀, 예약 버튼, 카피라이트 바
  text: '#474E51', // GNB, About 본문
  textSoft: 'rgba(65, 68, 69, 0.78)', // 히어로 설명
  textEn: 'rgba(10, 62, 77, 0.44)', // About 영문 본문
  muted: '#767575', // 리뷰 본문
  sky: '#9DBDC6', // Review 섹션 배경, 플로팅 버튼 테두리
  skyLine: '#C7D7DB', // Review 구분선
  deep: '#0C3C4A', // 맨 위로 버튼
  navy: '#04181D', // 플로팅 메뉴 라벨
  slate: '#506368', // 리뷰 컨셉명
  border: '#E0E0E0', // 컨셉 카드 테두리
  divider: '#EAEAEA', // 리뷰 카드 구분선
  headerLine: 'rgba(194, 171, 149, 0.63)', // 헤더 하단 라인
  footerBg: '#F0F0F0',
  footerText: '#727272',
  copyright: '#B1B1B1',
  textMobile: '#414445', // 모바일 히어로 설명
  heroGlow: '189, 145, 109', // 모바일 히어로 글자 뒤 그라데이션 (rgb)
  talkLabel: '#0F1112', // 하단 바 '톡 상담'
  // ── 예약하기 페이지 ──
  gnbSub: '#2A2C2C', // 서브 헤더 GNB
  gnbActive: '#050F14', // 서브 헤더 현재 메뉴
  body: '#333333', // 옵션/달력 본문
  cardLine: 'rgba(162, 162, 162, 0.3)', // 컨셉 선택 카드 테두리
  cardShadow: 'rgba(115, 136, 142, 0.5)', // 선택한 컨셉 카드 그림자
  unselected: '#A2A2A2', // 선택하지 않은 컨셉 카드 글자
  sheetCard: '#F4F4F4', // 모바일 선택 내역 카드
  sheetLine: '#DFDFDF',
  handle: '#DCDCDC', // 모바일 시트 손잡이 (시안 #F4F4F4는 흰 배경에서 잘 안 보여 조금 진하게)
  inputLine: '#767676', // 셀렉트 박스 테두리
  stepperBg: '#D9D9D9',
  stepperLine: '#969696',
  stepperBtn: '#EFEFEF',
  disabled: '#878787', // 마감 날짜
  holiday: '#E30000', // 공휴일
};

export const FONT_KO = '"Noto Sans KR", "Roboto", sans-serif';
export const FONT_PRETENDARD = '"Pretendard Variable", "Pretendard", "Noto Sans KR", sans-serif'; // 예약 페이지 선택 내역
export const FONT_EN = '"Roboto", "Noto Sans KR", sans-serif';

// ── 레이아웃 토큰 — 1920 기준, 좌우 마진 240 / 콘텐츠 1440 ────────
export const CONTENT_MAX_WIDTH = 1440;
export const PAGE_PX = { xs: '20px', lg: '40px' };

// 메인·예약 페이지 컨테이너 — Container의 sx로 넘겨서 사용
// 태블릿·노트북은 좌우 72px: 떠 있는 메뉴(8 + 56px)가 콘텐츠를 가리지 않는 폭
export const MAIN_CONTAINER_SX = {
  maxWidth: { xs: 'none', laptop: 1160, web: CONTENT_MAX_WIDTH },
  px: { xs: '19px', tablet: '72px', web: '40px' },
};

// 모바일 하단 고정 바 높이 (아이폰 홈 바 영역 포함)
export const BOTTOM_BAR_HEIGHT = 'calc(105px + env(safe-area-inset-bottom))';

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
      // 반응형 구간: ~768 모바일 / 769~1024 태블릿 / 1025~1600 노트북 / 1601~ 웹 시안
      tablet: 769,
      laptop: 1025,
      web: 1601,
    },
  },
  palette: {
    mode: 'light',
    primary: { main: COLORS.ink, contrastText: COLORS.bg },
    secondary: { main: COLORS.sky, contrastText: COLORS.bg },
    background: { default: COLORS.bg, paper: COLORS.bg },
    text: { primary: COLORS.ink, secondary: COLORS.text },
    divider: COLORS.border,
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: FONT_KO,
    button: { fontFamily: FONT_KO, fontWeight: 500, textTransform: 'none' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { backgroundColor: COLORS.bg, color: COLORS.ink, wordBreak: 'keep-all' },
        img: { display: 'block' },
      },
    },
  },
});

export default theme;
