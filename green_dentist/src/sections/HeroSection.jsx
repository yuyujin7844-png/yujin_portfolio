import { useEffect, useRef, useState } from 'react';
import { keyframes } from '@emotion/react';
import { Box, Button, Typography } from '@mui/material';
import { COLORS, CONTENT_MAX_WIDTH, MARU, PAGE_PX } from '../theme.js';
import { asset } from '../utils/asset.js';

// 노트북: 화면 높이에 맞추되 웹의 80%(840px)까지. 좁은 화면은 사진이 모자라지 않게 폭으로도 제한
const LAPTOP_HEIGHT = 'clamp(620px, 100vh, min(840px, max(62vw, 680px)))';

const veilIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });
const lineUp = keyframes({ from: { opacity: 0, transform: 'translateY(18px)' }, to: { opacity: 1, transform: 'none' } });

// 모바일 등장 효과: 사진만 보임 → 갈색 막이 천천히 덮임 → 글이 한 줄씩 떠오름
// (막이 다 덮이기 전에 첫 줄이 시작되어 끊김 없이 이어진다)
const mobileReveal = (ready, name, duration, delay) => ({
  opacity: { xs: 0, md: 1 },
  animation: { xs: ready ? `${name} ${duration}s cubic-bezier(0.33, 0, 0.2, 1) ${delay}s forwards` : 'none', md: 'none' },
  '@media (prefers-reduced-motion: reduce)': { opacity: 1, animation: 'none' },
});

// 히어로 — 웹 1920 × 1050 (왼쪽 안내 카드) / 모바일 360 × 733 (가운데 문구)
export default function HeroSection({ onReserve }) {
  const mobileImageRef = useRef(null);
  const [ready, setReady] = useState(false);

  // 사진이 보인 다음에 효과를 시작한다 (이미 캐시에 있거나 오래 걸리면 바로 시작)
  useEffect(() => {
    if (mobileImageRef.current.complete) setReady(true);
    const timer = setTimeout(() => setReady(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const button = {
    height: { md: 44, xl: 54 },
    px: 0,
    width: { md: 162, xl: 203 },
    borderRadius: '89px',
    fontSize: { md: 15, xl: 17 },
    whiteSpace: 'nowrap',
  };

  return (
    <Box component="section" id="top" sx={{ position: 'relative', overflow: 'hidden', height: { xs: 733, md: 680, lg: LAPTOP_HEIGHT, xl: 1050 }, bgcolor: '#DCC9B8' }}>
      <Box
        component="img"
        src={asset('img/hero.webp')}
        alt="거울 앞에서 함께 양치하는 엄마와 아이"
        fetchpriority="high"
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          left: 0,
          top: { md: 0, xl: '-12px' },
          maxWidth: 'none',
          // 노트북: 안내 카드가 인물을 가리지 않도록 사진을 키워 인물을 오른쪽으로 옮긴다
          width: { md: '100%', lg: 'max(112%, 1236px)', xl: '100%' },
          height: { md: '100%', lg: 'auto', xl: '1072px' },
          objectFit: 'cover',
          objectPosition: { md: '78% 50%', xl: 'left center' },
        }}
      />
      {/* 모바일: 시안 배치(679.84 × 843.83)를 유지하며 화면이 넓어지면 함께 커진다 */}
      <Box
        component="img"
        ref={mobileImageRef}
        onLoad={() => setReady(true)}
        src={asset('img/m-hero.webp')}
        alt="거울 앞에서 함께 양치하는 엄마와 아이"
        fetchpriority="high"
        sx={{ display: { md: 'none' }, position: 'absolute', left: '50%', top: -34, width: 'max(680px, 151vw)', maxWidth: 'none', height: 'auto', transform: 'translateX(-66.7%)' }}
      />
      <Box sx={{ display: { md: 'none' }, position: 'absolute', inset: 0, bgcolor: COLORS.mobileVeil, ...mobileReveal(ready, veilIn, 2, 0.6) }} />

      <Box
        sx={{
          position: 'relative',
          height: '100%',
          boxSizing: 'content-box',
          maxWidth: CONTENT_MAX_WIDTH,
          mx: 'auto',
          px: PAGE_PX,
          display: { md: 'flex' },
          alignItems: { md: 'center', xl: 'flex-start' },
          // 600~768px은 사진이 커져 문구가 얼굴에 걸리므로 인물 위쪽으로 올린다
          pt: { xs: '286px', sm: '80px', md: 0 },
          // 헤더 아래 남은 공간의 가운데
          '& > *': { mt: { md: '36px', lg: '42px', xl: '252px' } },
        }}
      >
        <Box
          sx={{
            textAlign: 'center',
            boxSizing: 'border-box',
            width: { md: 380, lg: 'clamp(400px, 36vw, 470px)', xl: 588 },
            height: { md: 440, lg: 481, xl: 601 },
            pt: { md: '84px', lg: '92px', xl: '115px' },
            pl: { xl: '11px' },
            borderRadius: '10px',
            bgcolor: { md: COLORS.heroCard },
          }}
        >
          <Typography sx={{ ...mobileReveal(ready, lineUp, 1.2, 1.7), height: { xs: 28, xl: 35 }, fontFamily: MARU.semiBold, fontSize: { xs: 16, md: 13, xl: 16 }, color: { xs: COLORS.oliveDark, md: COLORS.olive }, lineHeight: 'normal' }}>
            GREEN DENTAL CLINIC
          </Typography>
          <Typography component="h1" sx={{ ...mobileReveal(ready, lineUp, 1.2, 2.4), fontSize: { xs: 22, md: 32, lg: 35, xl: 44 }, fontWeight: 500, color: { xs: '#EAEAEA', md: COLORS.ink }, whiteSpace: 'nowrap' }}>
            편안하고 신뢰를 주는 치과
          </Typography>
          <Typography sx={{ display: { xs: 'none', md: 'block' }, mt: { md: '40px', lg: '48px', xl: '63px' }, fontSize: { md: 15, lg: 16, xl: 20 }, letterSpacing: { md: '-0.02em', xl: 0 }, color: COLORS.heroDesc, lineHeight: 1.5, whiteSpace: 'nowrap' }}>
            치료 전 충분히 설명하고, 치료 중에도 불편함을 먼저 살핍니다.
            <br />
            미뤄왔던 치료, 그린치과에서 편하게 시작하세요.
          </Typography>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: { md: '12px', xl: '15px' }, mt: { md: '64px', lg: '82px', xl: '122px' } }}>
            <Button onClick={onReserve} sx={{ ...button, bgcolor: COLORS.green, color: COLORS.cream, '&:hover': { bgcolor: COLORS.olive } }}>
              진료 예약하기
            </Button>
            <Button href="#location" sx={{ ...button, border: `1px solid ${COLORS.text}`, color: COLORS.text, '&:hover': { bgcolor: COLORS.text, color: COLORS.cream } }}>
              진료시간 안내
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
