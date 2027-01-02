import { Box, Button, Typography } from '@mui/material';
import { COLORS, FONT_KO } from '../theme.js';
import { asset, RESERVATION_URL } from '../utils/asset.js';
import { riseInSx } from '../utils/motion.js';
import RevealLines from '../components/ui/RevealLines.jsx';

// 등장 순서: 제목 → 설명 1 → 설명 2 → 버튼 (앞줄이 끝나기 전에 다음 줄이 이어서 나타남)
const REVEAL = { start: 0.3, stagger: 0.8, duration: 1.2 };
const BUTTON_DELAY = REVEAL.start + REVEAL.stagger * 2 + REVEAL.duration;

const DESC = [
  { text: '내일은 볼 수 없는 아이들의 오늘의 사랑스러운 모습을 기록합니다.', sx: { letterSpacing: '-0.07em' } },
  { text: 'someday와 함께 언젠가 그리워 할 그 날의 시간을 남겨보세요.', sx: { letterSpacing: '-0.04em' } },
];
const DESC_MOBILE = ['내일은 볼 수 없는 아이들의 오늘의', '사랑스러운 모습을 기록합니다.'].map((text) => ({
  text,
  sx: { mx: 'auto' },
}));

// 웹 1920×1056 시안 — 높이는 화면 폭에 비례, 이미지 크롭 비율도 시안과 동일하게 유지
// 모바일 360×745 시안 — 이미지 크기는 고정하고 아이가 가운데 오도록 배치
export default function HeroSection() {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        // 모바일: 화면이 짧으면(주소창 포함) 이미지 위쪽 벽 여백을 최대 130px 줄여 버튼까지 보이게 함
        '--cut': 'clamp(0px, calc(828px - 100svh), 130px)',
        position: 'relative',
        overflow: 'hidden',
        mt: { xs: '56px', tablet: 0 },
        height: { xs: 'calc(745px - var(--cut))', tablet: 'max(540px, calc(100vw * 1056 / 1920))' },
      }}
    >
      <Box
        component="img"
        src={asset('img/hero.webp')}
        alt="종이비행기를 들고 웃는 아이"
        fetchPriority="high"
        sx={{
          position: 'absolute',
          left: { xs: 'calc(50% - 503.83px)', tablet: '-1.209%' },
          top: { xs: 'calc(-8.39px - var(--cut))', tablet: '-1.027%' },
          width: { xs: 1366.83, tablet: '103.032%' },
          height: { xs: 762.84, tablet: '104.550%' },
          maxWidth: 'none',
          objectFit: 'cover',
          objectPosition: { xs: 'center', tablet: 'right center', laptop: 'center' },
        }}
      />
      {/* 모바일: 글자 뒤 그라데이션 */}
      <Box
        aria-hidden
        sx={{
          display: { xs: 'block', tablet: 'none' },
          position: 'absolute',
          left: 0,
          right: 0,
          top: 'calc(351px - var(--cut))',
          height: 174,
          background: `linear-gradient(to bottom, rgba(${COLORS.heroGlow}, 0), rgba(${COLORS.heroGlow}, .66) 49.5%, rgba(${COLORS.heroGlow}, 0))`,
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          // 노트북: 글자(약 400px)가 떠 있는 메뉴 자리(72px)를 침범하지 않는 선에서 시안 비율 유지
          left: { xs: 0, tablet: 'auto', laptop: 'min(60.5%, calc(100% - 480px))', web: 'calc(50% + 202px)' },
          right: { xs: 0, tablet: '72px', laptop: 'auto' },
          top: { xs: 'calc(392px - var(--cut))', tablet: '36.08%' },
          textAlign: { xs: 'center', tablet: 'left' },
        }}
      >
        <Typography
          component="h1"
          sx={{
            fontFamily: FONT_KO,
            fontSize: { xs: 24, tablet: 32, laptop: 38, web: 48 },
            lineHeight: { xs: '35px', tablet: 1.45 },
            color: COLORS.ink,
            whiteSpace: 'nowrap',
            '& > span': { mx: { xs: 'auto', tablet: 0 } },
          }}
        >
          <RevealLines lines={['언젠가 그리워 할, 오늘']} {...REVEAL} />
        </Typography>
        <Typography
          component="div"
          sx={{
            mt: { xs: '9px', tablet: '16px', laptop: '18px', web: '23px' },
            fontFamily: FONT_KO,
            fontSize: { xs: 14, laptop: 16 },
            lineHeight: { xs: '20px', tablet: '24px' },
            color: { xs: COLORS.textMobile, tablet: COLORS.textSoft },
            whiteSpace: 'nowrap',
          }}
        >
          <RevealLines lines={DESC} from={1} {...REVEAL} display={{ xs: 'none', tablet: 'block' }} />
          <RevealLines lines={DESC_MOBILE} from={1} {...REVEAL} display={{ xs: 'block', tablet: 'none' }} />
        </Typography>
        <Button
          id="reserve"
          href={RESERVATION_URL}
          variant="contained"
          sx={{
            mt: { xs: 'clamp(20px, calc(100svh - 702px + var(--cut)), 134px)', tablet: '44px', laptop: '56px', web: '80px' },
            width: { xs: 257.4, tablet: 230, web: 286 },
            height: { xs: 50.4, tablet: 48, web: 56 },
            borderRadius: '4px',
            bgcolor: COLORS.ink,
            color: COLORS.bg,
            fontSize: { xs: 18, tablet: 16, laptop: 17, web: 20 },
            fontWeight: 500,
            lineHeight: 'normal',
            '&:hover': { bgcolor: COLORS.deep },
            ...riseInSx({ delay: BUTTON_DELAY }),
          }}
        >
          예약 하기
        </Button>
      </Box>
    </Box>
  );
}
