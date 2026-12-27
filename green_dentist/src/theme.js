import { createTheme } from '@mui/material/styles';

// ── 컬러 토큰 (피그마 greendentist_main 시안 기준) ───────────────
export const COLORS = {
  green: '#89A50A', // CTA 버튼, 로고, 활성 메뉴
  olive: '#5C6E07', // 영문 소제목, 장비·의료진 이름
  oliveDark: '#425001', // 모바일 히어로 영문
  ink: '#1F2A27', // 섹션 타이틀
  body: '#5D6D69', // 섹션 설명
  text: '#55564E', // 장비 설명, 오시는 길
  sub: '#3E3F37',
  gnb: '#44453F',
  heroDesc: '#71726C',
  cream: '#FAFAF7', // 페이지 배경, 밝은 텍스트
  heroCard: 'rgba(250, 250, 247, 0.8)',
  headerBg: 'rgba(250, 250, 247, 0.65)',
  mobileBar: '#FDFDFD', // 모바일 헤더·하단 메뉴
  mobileVeil: 'rgba(203, 171, 148, 0.54)',
  promiseLabel: '#636564',
  promiseTitle: '#797878',
  promiseHover: 'rgba(41, 47, 13, 0.58)',
  machinePanel: 'rgba(250, 250, 247, 0.72)',
  machineNumber: 'rgba(127, 128, 122, 0.72)',
  doctorRole: '#797979',
  doctorQuote: '#7D7D7D',
  careerBox: 'rgba(217, 217, 203, 0.36)',
  careerTitle: '#56584D',
  dot: '#E2E1E1',
  mapBg: '#ECECE6',
  phone: '#8A9C3C',
  notice: '#71726E',
  footerBg: '#444737',
  footerText: '#D1D1D1',
  quick: '#3F4135',
  quickMobile: '#81817E',
};

export const FONT = '"Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif';
const SERIF = '"Apple SD Gothic Neo", serif';
// 마루 부리는 굵기마다 폰트 이름이 다르다
export const MARU = {
  regular: `MaruBuri, ${SERIF}`,
  semiBold: `MaruBuriSemiBold, ${SERIF}`,
  bold: `MaruBuriBold, ${SERIF}`,
};

// ── 브레이크포인트 ─────────────────────────────────────────────
// xs(0~768): 모바일 시안(360) / md(769~1024): 태블릿 / lg(1025~1600): 노트북 / xl(1601~): 웹 시안(1920)
// 노트북 크기 규칙: 웹의 약 80%, 섹션 사이 여백은 약 65%, 본문 16px·작은 글자 12px 이상
const BREAKPOINTS = { xs: 0, sm: 600, md: 769, lg: 1025, xl: 1601 };

// ── 레이아웃 토큰 ──────────────────────────────────────────────
export const CONTENT_MAX_WIDTH = { xs: 1440, lg: 1160, xl: 1440 };
// 노트북·웹은 오른쪽 퀵메뉴가 콘텐츠를 가리지 않도록 좌우 여백을 퀵메뉴 폭보다 넓게 잡는다
export const PAGE_PX = { xs: '20px', md: '40px', lg: '72px', xl: '100px' };
// 앵커 이동 시 고정 헤더에 가려지지 않게 할 높이
const HEADER_OFFSET = { xs: 50, md: 80, lg: 85, xl: 106 };

const theme = createTheme({
  breakpoints: { values: BREAKPOINTS },
  palette: {
    mode: 'light',
    primary: { main: COLORS.green, contrastText: COLORS.cream },
    background: { default: COLORS.cream, paper: COLORS.cream },
    text: { primary: COLORS.ink, secondary: COLORS.body },
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: FONT,
    button: { fontFamily: FONT, fontWeight: 500, textTransform: 'none' },
  },
});

theme.components = {
  MuiTypography: { styleOverrides: { root: { lineHeight: 1.2 } } },
  MuiButton: { defaultProps: { disableElevation: true } },
  MuiCssBaseline: {
    styleOverrides: {
      html: {
        scrollBehavior: 'smooth',
        '@media (prefers-reduced-motion: reduce)': { scrollBehavior: 'auto' },
      },
      body: { wordBreak: 'keep-all' },
      img: { display: 'block' },
      'section[id]': Object.fromEntries(
        Object.entries(HEADER_OFFSET).map(([key, value]) => [theme.breakpoints.up(key), { scrollMarginTop: value }])
      ),
    },
  },
};

export default theme;
