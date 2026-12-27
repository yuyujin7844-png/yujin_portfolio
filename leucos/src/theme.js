import { createTheme } from '@mui/material/styles';

// ── 컬러 토큰 (피그마 LEUCOS_main 시안 기준) ─────────────────────
export const COLORS = {
  white: '#FFFFFF',
  green: '#305E45', // 섹션 타이틀, 로고
  greenDeep: '#1C511C', // 세트 상품명
  forest: '#24362C', // 푸터 연락처
  ink: '#11251A', // 히어로 타이틀
  black: '#070F0B', // CTA 버튼
  text: '#181818', // 기본 본문 / 상품명
  textSub: '#222222', // 상품 용량
  body: '#59595B', // 설명 문단
  story: '#777D7A', // 브랜드 스토리 문단
  sub: '#555555', // 섹션 서브 타이틀
  gnb: '#5C5C5C',
  caption: '#999999',
  red: '#FE0000', // 상품 가격
  priceSet: '#26311F', // 세트 할인가
  priceOld: '#B2B9AD', // 세트 정가(취소선)
  line: '#EBEBEB', // 상품 카드 테두리
  cream: '#F2F4F1', // 수딩 라인 섹션 배경, CTA 텍스트
  mint: '#E6EFE0', // 세트 정보 박스
  headerBg: 'rgba(242, 244, 241, 0.29)',
  overlay: 'rgba(65, 76, 64, 0.7)', // 스토리 카드 hover 오버레이
  footerBg: '#E4E6E5',
  footerText: '#6B6B6B',
  footerBar: '#101613',
  copyright: '#C4C4C4',
  notice: '#BEBBBB',
  // 세트 구매 페이지
  ink333: '#333333',
  gray585: '#585E5A',
  gray4f: '#4F5250',
  caption73: '#737774',
  review: '#7B847E', // 별점·리뷰, 정가(취소선)
  sale: '#F61B1F', // 할인율
  stepper: '#B4B4B4',
  tag: '#97A09A',
  tagMobile: '#ACACAC',
  heroVeil: 'rgba(189, 189, 180, 0.53)', // 모바일 히어로 가운데 베일
};

export const FONT = '"Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif';

// ── 레이아웃 토큰 — 웹 1920 기준, 좌우 마진 240 / 콘텐츠 1440, 노트북(lg)은 약 80%로 콘텐츠 1160 ──
export const CONTENT_MAX_WIDTH = { xs: 1440, lg: 1160, xl: 1440 };
export const PAGE_PX = { xs: '20px', md: '40px' };
export const HEADER_HEIGHT = { xs: 69, md: 90, lg: 72, xl: 90 };

// 세트 구매 페이지 섹션 타이틀 크기 (웹 54 / 노트북 43 / 모바일 20)
export const SECTION_TITLE_SIZE = { xs: 20, md: 'clamp(34px, 3.55vw, 54px)', lg: 43, xl: 'clamp(34px, 3.55vw, 54px)' };

// ── 브레이크포인트 ─────────────────────────────────────────────
// xs(0~768): 모바일 시안(360 기준) / md(769~1024): 태블릿 / lg(1025~1600): 노트북 / xl(1601~): 웹 시안(1920 기준)
// 노트북 크기 규칙: 웹의 약 80%, 섹션 사이 여백은 약 70%, 본문 16px·작은 글자 12px 이상
// ※ lg만 쓰면 웹(xl)까지 이어지므로, 노트북 전용 값에는 반드시 xl 값을 함께 적는다
const BREAKPOINTS = { xs: 0, sm: 600, md: 769, lg: 1025, xl: 1601 };

const theme = createTheme({
  breakpoints: { values: BREAKPOINTS },
  palette: {
    mode: 'light',
    primary: { main: COLORS.green, contrastText: COLORS.white },
    secondary: { main: COLORS.black, contrastText: COLORS.cream },
    background: { default: COLORS.white, paper: COLORS.white },
    text: { primary: COLORS.text, secondary: COLORS.body },
    divider: COLORS.line,
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: FONT,
    button: { fontFamily: FONT, fontWeight: 500, textTransform: 'none' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { backgroundColor: COLORS.white, color: COLORS.text, wordBreak: 'keep-all' },
        img: { display: 'block' },
        // 고정 헤더에 가려지지 않도록 앵커 이동 시 여백
        '[id]': { scrollMarginTop: HEADER_HEIGHT.md },
        [`@media (max-width: ${BREAKPOINTS.md - 0.05}px)`]: {
          '[id]': { scrollMarginTop: HEADER_HEIGHT.xs },
        },
        [`@media (min-width: ${BREAKPOINTS.lg}px) and (max-width: ${BREAKPOINTS.xl - 0.05}px)`]: {
          '[id]': { scrollMarginTop: HEADER_HEIGHT.lg },
        },
      },
    },
  },
});

export default theme;
