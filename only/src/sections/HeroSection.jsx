import { useEffect, useRef, useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import theme, { COLORS, RIDI } from '../theme.js';
import { HERO } from '../data/content.js';
import { asset } from '../utils/asset.js';
import { fadeIn, lineUp, reveal } from '../utils/reveal.js';

// 등장 효과: 다섯 줄(제목 2 · 설명 2 · 버튼)이 0.5초 간격으로 겹치며 떠오르고,
// 사진은 첫 줄과 함께 시작해 마지막 줄이 끝날 때 완전히 선명해진다
const LINE_GAP = 0.5;
const LINE_TIME = 1.2;
const IMAGE_TIME = LINE_GAP * 4 + LINE_TIME;

// 히어로 — 웹 1920 × 977 (왼쪽 글, 오른쪽 사진) / 모바일 360 × 745 (사진 위에 글)
export default function HeroSection() {
  const imageRef = useRef(null);
  const [ready, setReady] = useState(false);

  // 사진을 받은 다음 글과 함께 시작한다 (너무 오래 걸리면 먼저 시작)
  useEffect(() => {
    if (imageRef.current.complete) setReady(true);
    const timer = setTimeout(() => setReady(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const line = (index) => reveal(ready, lineUp, LINE_TIME, index * LINE_GAP);

  return (
    <Box
      component="section"
      id="top"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: COLORS.ivory,
        // 노트북: 헤더를 뺀 화면 높이에 맞추되 웹의 80%(782px)까지
        height: { xs: 745, md: 600, lg: 'clamp(540px, calc(100vh - 68px), 782px)', xl: 977 },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          insetBlock: 0,
          right: 0,
          // 사진이 왼쪽 글(가장 긴 줄 약 280px)에 닿지 않게 시작 위치를 제한한다
          left: { xs: 0, md: 366, lg: 'max(calc(50% - 185px), 376px)', xl: 'calc(50% - 231px)' },
          ...reveal(ready, fadeIn, IMAGE_TIME),
        }}
      >
        <picture>
          <source media={theme.breakpoints.up('md').replace('@media ', '')} srcSet={asset('img/hero.webp')} />
          <Box
            component="img"
            ref={imageRef}
            onLoad={() => setReady(true)}
            src={asset('img/m-hero.webp')}
            alt="따뜻한 허브티가 담긴 머그잔을 두 손으로 감싼 모습"
            fetchpriority="high"
            sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: { xs: '49% 50%', md: '22% 50%', lg: '12% 50%', xl: '0 50%' } }}
          />
        </picture>
        {/* 모바일: 글자가 잘 보이도록 사진 윗부분을 밝게 */}
        <Box sx={{ display: { md: 'none' }, position: 'absolute', insetInline: 0, top: 0, height: 268, background: 'linear-gradient(rgba(247,243,245,0.43), rgba(247,243,245,0.24) 71%, rgba(247,243,245,0))' }} />
      </Box>

      <Container sx={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: { md: 'center' }, top: { xl: '-11px' } }}>
        <Typography component="h1" sx={{ pt: { xs: '86px', md: 0 }, fontFamily: RIDI, fontSize: { xs: 28, md: 32, lg: 34, xl: 40 }, color: COLORS.ink, lineHeight: { xs: '37px', md: '43px', lg: '46px', xl: '54px' }, whiteSpace: 'nowrap' }}>
          {HERO.title.map((text, i) => (
            <Box component="span" key={text} sx={{ display: 'block', ...line(i) }}>
              {text}
            </Box>
          ))}
        </Typography>
        <Typography component="div" sx={{ mt: { xs: '23px', md: '20px', xl: '25px' }, fontSize: { xs: 14, md: 15, lg: 16 }, color: COLORS.ink, lineHeight: { xs: '19px', md: '25px', lg: '26px', xl: '27px' }, whiteSpace: 'nowrap' }}>
          {HERO.desc.map((text, i) => (
            <Box key={text} sx={line(i + 2)}>
              {text}
            </Box>
          ))}
        </Typography>
        <Box
          sx={{
            position: { xs: 'absolute', md: 'static' },
            insetInline: 0,
            bottom: 56,
            mt: { md: '60px', lg: '70px', xl: '95px' },
            display: 'flex',
            justifyContent: 'center',
            ...line(4),
          }}
        >
          <Button
            href="#collection"
            sx={{
              width: { xs: 278, md: 220, lg: 226, xl: 278 },
              height: { xs: 47, md: 46, xl: 54 },
              border: `1px solid ${COLORS.body}`,
              fontSize: 16,
              color: COLORS.body,
              transition: 'background-color .3s, color .3s',
              '&:hover': { bgcolor: COLORS.body, color: COLORS.buttonText },
            }}
          >
            제품 보기
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
