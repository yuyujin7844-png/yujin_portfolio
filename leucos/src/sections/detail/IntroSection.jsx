import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import { COLORS } from '../../theme.js';
import { SET_PRODUCT } from '../../data/content.js';
import { asset } from '../../utils/asset.js';

// 소개 — 연두 그라데이션 배경 + 문구 + 세트 이미지 (웹 1440 × 1662 / 모바일 360 × 582)
export default function IntroSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '44px', md: '22px', lg: '18px', xl: '22px' }, overflow: 'hidden' }}>
      <Container>
        <Box
          sx={{
            mx: { xs: '-20px', md: 0 },
            pt: { xs: '62px', md: '90px', lg: '102px', xl: '127px' },
            background: 'linear-gradient(180deg, #F4F8EE 0%, #D1D8C2 100%)',
            textAlign: 'center',
            overflow: 'hidden',
          }}
        >
          <Typography sx={{ fontSize: { xs: 16, md: 20, lg: 19, xl: 24 }, fontWeight: 500, color: 'rgba(28, 81, 28, 0.73)', lineHeight: 'normal' }}>
            {SET_PRODUCT.name}
          </Typography>
          <Typography component="h2" sx={{ mt: { xs: '10px', lg: '16px', xl: '20px' }, fontSize: { xs: 'min(20px, 5.6vw)', md: 34, xl: 42 }, fontWeight: 500, color: COLORS.green, lineHeight: 'normal' }}>
            세 단계로 완성하는 티트리 진정 루틴.
          </Typography>
          <Box
            component="img"
            src={asset('ic/detail-teatree.svg')}
            alt=""
            width={95}
            height={156}
            sx={{ mx: 'auto', mt: { xs: '49px', md: '70px', lg: '83px', xl: '104px' }, width: { xs: 28.5, md: 70, lg: 76, xl: 95 }, height: 'auto' }}
          />
          <Typography
            sx={{
              mx: 'auto',
              mt: { xs: '25px', md: '80px', lg: '111px', xl: '139px' },
              px: { xs: '20px', md: 0 },
              maxWidth: { xs: 301, md: 680 },
              fontSize: { xs: 12, md: 20, lg: 19, xl: 24 },
              letterSpacing: { xs: 0, md: '0.03em' },
              color: COLORS.gray4f,
              lineHeight: 1.5,
            }}
          >
            호주 티트리 잎 오일을 담아, 예민해진 피부를 차분하게 정돈합니다.{' '}
            <Box component="br" sx={{ display: { xs: 'none', md: 'inline' } }} />
            필요한 것만 남긴 세 단계로, 피부에 조용한 하루를 선물하세요.
          </Typography>
          {/* 모바일: 432px 폭을 유지한 채 좌우를 잘라 꽉 채운다 */}
          <Box
            component="img"
            src={asset('img/detail-intro-set.webp')}
            alt="티트리 가지와 돌 위에 놓인 수딩 토너, 세럼, 크림"
            width={1439}
            height={803}
            sx={{
              mt: { xs: '51px', md: '100px', lg: '130px', xl: '162px' },
              position: 'relative',
              left: '50%',
              transform: 'translateX(-50%)',
              width: { xs: 'max(432px, 100%)', md: '100%' },
              maxWidth: 'none',
              height: 'auto',
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}
