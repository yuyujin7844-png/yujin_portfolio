import { Box, Button, Typography } from '@mui/material';
import { BUY_NOTICE } from '../../components/ui/BuyBar.jsx';
import Container from '../../components/ui/Container.jsx';
import theme, { COLORS, RIDI } from '../../theme.js';
import { asset } from '../../utils/asset.js';

// 기프트 히어로 — 웹 1920 × 1006 / 모바일 360 × 631 (선물하기 버튼은 화면 아래 바에 있음)
export default function GiftHeroSection({ onNotice }) {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        // 모바일 높이에는 아래 회색 띠 12px가 들어 있다. 화면 폭에 맞춰 사진 비율을 지켜 선물 상자가 잘리거나 글자에 닿지 않게 한다
        height: { xs: 'max(643px, 130vw)', md: 'max(52.4vw, 420px)', lg: 'min(52.4vw, 800px)', xl: 'min(52.4vw, 1006px)' },
        borderBottom: { xs: '12px solid #F4F4F4', md: 0 },
      }}
    >
      <picture>
        <source media={theme.breakpoints.up('md').replace('@media ', '')} srcSet={asset('img/gf-hero.webp')} />
        <Box component="img" src={asset('img/m-gf-hero.webp')} alt="ONLY, 허브티 선물 상자와 쇼핑백" fetchpriority="high" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 100%' }} />
      </picture>

      <Container sx={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: { md: 'center' }, whiteSpace: 'nowrap' }}>
        <Typography component="h1" sx={{ pt: { xs: '154px', md: 0 }, fontFamily: RIDI, color: COLORS.ink, fontSize: { xs: 30, md: 34, lg: 'clamp(42px, 3.75vw, 54px)', xl: 68 }, lineHeight: { xs: '34px', md: 1.09 } }}>
          ONLY, PRESENTS
          <Box component="span" sx={{ display: 'block', fontSize: { xs: 22, md: 22, lg: 'clamp(26px, 2.25vw, 32px)', xl: 40 }, lineHeight: { xs: '28px', md: 1.28 }, color: '#999999' }}>
            Herbal Tea Set
          </Box>
        </Typography>
        <Typography sx={{ mt: { xs: '26px', md: '18px', lg: '28px', xl: '36px' }, ml: { xs: '2px', md: 0 }, fontSize: { xs: 14, lg: 16 }, color: COLORS.ink, lineHeight: { xs: '23px', lg: '26px', xl: '27px' } }}>
          당신의 소중한 사람에게 ONLY, 만의
          <br />
          편안한 쉼을 선물해보세요.
        </Typography>
        <Button
          onClick={() => onNotice(BUY_NOTICE)}
          sx={{ display: { xs: 'none', md: 'inline-flex' }, mt: { md: '32px', lg: '52px', xl: '92px' }, width: { md: 190, lg: 276, xl: 345 }, height: { md: 44, lg: 54, xl: 67 }, bgcolor: COLORS.ink, color: COLORS.page, fontSize: { md: 15, lg: 16, xl: 18 }, letterSpacing: '0.03em', '&:hover': { bgcolor: COLORS.step } }}
        >
          선물하기
        </Button>
      </Container>
    </Box>
  );
}
