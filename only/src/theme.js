import { createTheme } from '@mui/material/styles';

// ── 컬러 토큰 (피그마 Only_Tea-Brand 시안 기준) ─────────────────
export const COLORS = {
  ink: '#1A1A1A', // 제목, 메뉴, 검정 버튼, 푸터 배경
  title: '#3B3B3B', // 한글 섹션 제목
  body: '#4F4C4A', // 본문, 외곽선 버튼
  desc: '#767676', // 허브 카드 설명, 구분선
  step: '#47382E', // 티를 즐기는 방법 설명
  stepEn: '#87827F',
  page: '#FDFFFF', // 페이지 배경
  ivory: '#FAF8F5', // 히어로·허브·제품 배경
  paper: '#FAF6EF', // 브랜드 스토리 배경
  buttonText: '#F9F7F5',
  header: 'rgba(245, 245, 245, 0.66)',
  border: '#EAEAEA',
  navLight: '#C7C7C7', // 검정 헤더의 메뉴
  dots: '#A4917F',
  footerLabel: '#CECECE',
  footerText: '#C0C0C0',
  footerLogo: '#A7A9AC',
  copyright: '#959595',
  // 제품 페이지
  price: '#575757',
  panel: '#F7F7F9', // 제품 사진 배경, 수량 상자
  line: '#D4D4D4',
  muted: '#929292', // 사진 위 설명
  teabag: '#A48F8A',
  green: '#61B48D',
  greenLine: '#93D3B5',
  greenDark: '#1F6846', // 사진 위치 표시
};

export const FONT = '"Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif';
export const JOST = '"Jost", "Pretendard", sans-serif'; // 영문 메뉴·버튼·카드
export const RIDI = '"RIDIBatang", "Apple SD Gothic Neo", serif'; // 한글 제목
export const CORMORANT = '"Cormorant", serif'; // 영문 섹션 제목
export const GARAMOND = '"Cormorant Garamond", serif'; // 푸터 로고 옆 HERBAL TEA, 제품 페이지 영문 제목

// ── 브레이크포인트 ─────────────────────────────────────────────
// xs(0~768): 모바일 시안(360) / md(769~1024): 태블릿 / lg(1025~1600): 노트북 / xl(1601~): 웹 시안(1920)
// 노트북 크기 규칙: 웹의 약 80%, 섹션 사이 여백은 약 65%, 본문 16px·작은 글자 12px 이상
const BREAKPOINTS = { xs: 0, sm: 600, md: 769, lg: 1025, xl: 1601 };

// ── 레이아웃 토큰 ──────────────────────────────────────────────
export const CONTENT_MAX_WIDTH = { xs: 1440, lg: 1160, xl: 1440 };
export const PAGE_PX = { xs: '20px', md: '40px' };
export const HEADER_HEIGHT = { xs: 55, md: 64, lg: 68, xl: 85 };

const theme = createTheme({
  breakpoints: { values: BREAKPOINTS },
  palette: {
    mode: 'light',
    primary: { main: COLORS.ink, contrastText: COLORS.buttonText },
    background: { default: COLORS.page, paper: COLORS.page },
    text: { primary: COLORS.ink, secondary: COLORS.body },
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: FONT,
    button: { fontFamily: FONT, fontWeight: 400, textTransform: 'none' },
  },
});

theme.components = {
  MuiTypography: { styleOverrides: { root: { lineHeight: 1.2 } } },
  MuiButton: { defaultProps: { disableElevation: true } },
  MuiCssBaseline: {
    styleOverrides: {
      '@font-face': {
        fontFamily: 'RIDIBatang',
        src: "url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_twelve@1.0/RIDIBatang.woff') format('woff')",
        fontDisplay: 'swap',
      },
      html: {
        scrollBehavior: 'smooth',
        '@media (prefers-reduced-motion: reduce)': { scrollBehavior: 'auto' },
      },
      body: { wordBreak: 'keep-all' },
      img: { display: 'block' },
      // 메뉴로 이동할 때 고정 헤더에 가려지지 않게
      'section[id]': Object.fromEntries(
        Object.entries(HEADER_HEIGHT).map(([key, value]) => [theme.breakpoints.up(key), { scrollMarginTop: value }])
      ),
    },
  },
};

export default theme;
