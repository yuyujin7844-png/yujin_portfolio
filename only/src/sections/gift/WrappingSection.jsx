import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import { COLORS, RIDI } from '../../theme.js';
import { asset } from '../../utils/asset.js';

const text = { fontSize: { xs: 14, md: 16 }, letterSpacing: '0.03em', color: COLORS.desc };
const bleed = { mx: { xs: '-20px', md: 0 } };
const photo = { width: '100%', height: 'auto' };

// 선물 포장 — 상자와 쇼핑백
export default function WrappingSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '118px', md: '40px', lg: '64px', xl: '113px' }, pb: { xs: 0, md: '120px', lg: '200px', xl: '652px' } }}>
      <Container sx={{ textAlign: 'center' }}>
        <Typography component="h2" sx={{ fontFamily: RIDI, fontSize: { xs: 22, md: 30, lg: 34, xl: 40 }, letterSpacing: '0.03em', color: COLORS.ink, lineHeight: { xs: '35px', md: '46px', lg: '54px', xl: '64px' } }}>
          ONLY, 만의
          <Box component="span" sx={{ display: 'block', mt: { xl: '-5px' }, fontSize: { xs: 18, xl: 22 }, color: COLORS.title, lineHeight: { xs: '34px', xl: '41px' } }}>
            정성을 담은 특별한 선물 포장
          </Box>
        </Typography>
        <Typography sx={{ ...text, mt: { xs: '40px', md: '24px', lg: '28px', xl: '39px' }, lineHeight: 1.6 }}>
          차분한 컬러와 정갈한 디테일로 완성한 포장으로, <Box component="br" sx={{ display: { md: 'none' } }} />
          소중한 마음을 더욱 특별하게 전해보세요.
        </Typography>
        <Box sx={{ mt: { xs: '64px', md: '24px', lg: '40px', xl: '86px' }, ...bleed }}>
          <Box component="img" src={asset('img/gf-box-2.webp')} alt="쉼표 무늬 포장지가 보이는 열린 선물 상자" loading="lazy" sx={{ ...photo, aspectRatio: '1' }} />
        </Box>
        <Typography sx={{ ...text, mt: { xs: '105px', md: '40px', lg: '64px', xl: '138px' }, lineHeight: '30px' }}>
          건네는 순간까지 쉼이 이어집니다.
          <br />
          오늘은 누군가의 시간을 선물해보세요.
        </Typography>
        <Box sx={{ mt: { xs: '67px', md: '56px', lg: '88px', xl: '137px' }, ...bleed }}>
          <Box component="img" src={asset('img/gf-bag.webp')} alt="ONLY, 쇼핑백 두 개" loading="lazy" sx={{ ...photo, aspectRatio: '3 / 2' }} />
        </Box>
      </Container>
    </Box>
  );
}
