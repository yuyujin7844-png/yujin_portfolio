import { createTheme } from '@mui/material/styles';

// ── 컬러 토큰 (피그마 Dear-Donut 시안 기준) ─────────────────────
export const COLORS = {
  brown: '#452810', // 로고, 제목
  brownLight: '#795434', // 영문 메뉴 이름
  ink: '#221E1F',
  yellow: '#FAD351',
  yellowCard: 'rgba(253, 239, 191, 0.64)',
  cream: '#FEFDED', // 푸터, 상세 사진 배경
  pink: '#FFE8E4', // 메뉴 카드
  page: '#FBFAFA',
  outside: '#F1ECE4', // PC에서 휴대폰 화면 바깥
  card: '#FCFCFC',
  sheet: '#FFFBFB', // 메뉴 상세 모달
  tabOff: '#5D5D5D',
  navOff: '#9E9995',
  date: '#595959',
  backdrop: 'rgba(0, 0, 0, 0.6)', // 모달 뒤 투명 검정
  // 이벤트 카드
  eventYellow: '#FFFBD5',
  eventPink: '#FFE6E6',
  eventBlue: '#E4F6FF',
  wine: '#990E3C',
  blue: '#246F96',
};

export const FONT = '"Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif';
export const PRATA = '"Prata", serif'; // 영문 메뉴 이름

// ── 레이아웃 토큰 ──────────────────────────────────────────────
// 모바일 전용: 시안은 360px. 넓은 화면에서는 430px 폭으로 가운데에 보여준다
export const FRAME_MAX = 430;
export const PAGE_PX = '20px';
export const HEADER_HEIGHT = 55;
export const TAB_BAR_HEIGHT = 112;

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: COLORS.brown, contrastText: '#FFFFFF' },
    background: { default: COLORS.page, paper: COLORS.page },
    text: { primary: COLORS.ink, secondary: COLORS.date },
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: FONT,
    button: { fontFamily: FONT, textTransform: 'none' },
  },
  components: {
    MuiTypography: { styleOverrides: { root: { lineHeight: 1.2 } } },
    MuiButtonBase: {
      styleOverrides: {
        root: { '&.Mui-focusVisible': { outline: `2px solid ${COLORS.brown}`, outlineOffset: 2 } },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: COLORS.outside, wordBreak: 'keep-all' },
        img: { display: 'block' },
      },
    },
  },
});

export default theme;
