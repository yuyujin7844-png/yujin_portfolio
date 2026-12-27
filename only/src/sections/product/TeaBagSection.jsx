import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import { COLORS, GARAMOND, RIDI } from '../../theme.js';
import { asset } from '../../utils/asset.js';

const line = { fontSize: { xs: 14, md: 15, lg: 16, xl: 20 }, letterSpacing: '0.03em', color: COLORS.teabag, lineHeight: 1.5 };

// 티백 — 웹: 사진 562 + 글 878 / 모바일: 화면 폭 배경 위에 글, 사진 순서
export default function TeaBagSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '66px', md: '96px', lg: '150px', xl: '240px' } }}>
      <Container>
        <Box
          sx={{
            mx: { xs: '-20px', md: 0 },
            px: { xs: '20px', md: 0 },
            pt: { xs: '138px', md: 0 },
            pb: { xs: '39px', md: 0 },
            display: { md: 'grid' },
            gridTemplateColumns: { md: '562fr 878fr' },
            alignItems: 'center',
            background: 'linear-gradient(#F6F6F6, #EBE8E7 60.97%, #E0D9D7)',
          }}
        >
          <Box sx={{ order: { md: 2 }, textAlign: 'center' }}>
            <Typography component="h2" sx={{ fontFamily: GARAMOND, fontWeight: 400, fontSize: { xs: 22, md: 40, lg: 50, xl: 64 }, color: COLORS.ink, lineHeight: { xs: '27px', md: '49px', lg: '61px', xl: '77px' } }}>
              Tea Bag
            </Typography>
            <Typography sx={{ mt: { xs: '14px', md: '10px', lg: '16px', xl: '23px' }, fontFamily: RIDI, fontSize: { xs: 18, md: 24, lg: 32, xl: 40 }, color: '#727272', lineHeight: { xs: '23px', md: '31px', lg: '41px', xl: '51px' } }}>티백</Typography>
            <Typography sx={{ ...line, mt: { xs: '35px', md: '32px', lg: '56px', xl: '89px' } }}>
              한 잔 분량을 하나씩 담았습니다.
              <br />
              표백하지 않은 필터가 향을 그대로 전합니다.
            </Typography>
            <Typography sx={{ ...line, mt: { xs: '12px', md: '20px', lg: '32px', xl: '47px' }, fontSize: { ...line.fontSize, xs: 12 } }}>
              30 tea bags · 60g
              <br />
              개별 포장 · 무표백 필터
            </Typography>
          </Box>
          <Box component="img" src={asset('img/pd-teabag.webp')} alt="ONLY, 태그가 달린 페퍼민트 티백" loading="lazy" sx={{ mt: { xs: '32px', md: 0 }, width: '100%', height: 'auto', aspectRatio: { xs: '320 / 357', md: '562 / 752' }, objectFit: 'cover', objectPosition: '50% 54%' }} />
        </Box>
      </Container>
    </Box>
  );
}
