import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import { COLORS, GARAMOND } from '../../theme.js';
import { asset } from '../../utils/asset.js';

const bleed = { mx: { xs: '-20px', md: 0 } };

// 틴 케이스 — 웹: 사진 왼쪽 위에 글 / 모바일: 글 아래에 사진
export default function TinCaseSection() {
  return (
    <Box component="section" id="detail" sx={{ pt: { xs: '54px', md: '24px' } }}>
      <Container>
        <Box sx={{ position: 'relative' }}>
          <Box sx={{ position: { md: 'absolute' }, zIndex: 1, left: { md: '5.3%' }, top: { md: '15%', xl: '18.5%' }, textAlign: { xs: 'center', md: 'left' } }}>
            <Typography component="h2" sx={{ fontFamily: GARAMOND, fontWeight: 600, fontSize: { xs: 26, lg: 34, xl: 42 }, color: COLORS.ink, lineHeight: { xs: '37px', md: '34px', lg: '44px', xl: '55px' } }}>
              TIN CASE
              <br />
              Clear Peppermint
            </Typography>
            <Typography sx={{ mt: { xs: '27px', md: '20px', lg: '40px', xl: '64px' }, fontSize: { xs: 'clamp(12px, 3.88vw, 14px)', md: 13, lg: 16, xl: 18 }, color: COLORS.muted, lineHeight: { xs: '20px', xl: '25px' }, whiteSpace: 'nowrap' }}>소리 없이 닫히는 뚜껑처럼, 하루의 소음이 잠시 멎습니다.</Typography>
            <Typography lang="en" sx={{ mt: { xs: '12px', md: '8px', lg: '12px', xl: '14px' }, fontWeight: 300, fontSize: { xs: 14, md: 15, lg: 20, xl: 24 }, color: COLORS.muted, lineHeight: { xs: '17px', md: '19px', lg: '24px', xl: '29px' } }}>
              Like a lid closing without a sound,
              <br />
              the noise of the day comes to rest.
            </Typography>
          </Box>
          <Box sx={{ mt: { xs: '30px', md: 0 }, ...bleed }}>
            <Box component="img" src={asset('img/pd-tin.webp')} alt="티백이 가득 담긴 클리어 페퍼민트 틴 케이스" loading="lazy" sx={{ width: '100%', height: 'auto', aspectRatio: '1440 / 804', objectFit: 'cover' }} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
