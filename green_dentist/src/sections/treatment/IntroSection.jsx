import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import SubTitle from '../../components/ui/SubTitle.jsx';
import { COLORS } from '../../theme.js';
import { asset } from '../../utils/asset.js';

// 그린임플란트 소개 + 사진 (1440 × 599)
export default function IntroSection() {
  return (
    <Box component="section" id="intro" sx={{ pt: { xs: '87px', md: '80px', lg: '86px', xl: '130px' } }}>
      <Container>
        <SubTitle size="large">그린임플란트</SubTitle>
        <Typography
          sx={{ mt: { xs: '30px', md: '32px', lg: '40px', xl: '61px' }, minHeight: { xs: 54, md: 0 }, fontSize: { xs: 12, md: 16, lg: 18, xl: 22 }, letterSpacing: { xs: '-0.03em', xl: 0 }, color: COLORS.text, textAlign: 'center', lineHeight: 1.5, mx: { xs: '-3px', md: 0 }, textWrap: { sm: 'balance' } }}
        >
          임플란트는 빠진 치아 자리의 잇몸뼈에 인공 치아 뿌리를 심고, 그 위에 치아 모양의 보철물을 씌우는 치료입니다.{' '}
          <Box component="br" sx={{ display: { xs: 'none', lg: 'inline' } }} />
          주변 치아를 깎지 않아도 되어 남아 있는 치아를 지킬 수 있습니다.
        </Typography>
        <Box component="picture" sx={{ display: 'block', mt: { xs: '92px', md: '56px', lg: '64px', xl: '98px' } }}>
          {/* 모바일 시안은 사진을 세로로 더 넓게 보여준다 */}
          <source media="(max-width: 768.95px)" srcSet={asset('img/m-implant.webp')} />
          <Box component="img" src={asset('img/implant.webp')} alt="잇몸뼈에 심은 임플란트 치아 모형" sx={{ width: '100%', height: 'auto', aspectRatio: { xs: '315 / 169.7', md: '1440 / 599' } }} />
        </Box>
      </Container>
    </Box>
  );
}
