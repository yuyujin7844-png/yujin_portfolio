import { Box, Typography } from '@mui/material';
import Container from '../ui/Container.jsx';
import { COLORS, GARAMOND } from '../../theme.js';
import { COMPANY, DISCLAIMER } from '../../data/content.js';
import { asset } from '../../utils/asset.js';

// 푸터 — 오른쪽에 세로로 눕힌 큰 로고
export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: COLORS.ink, height: { xs: 418, md: 380, lg: 370, xl: 418 } }}>
      <Container sx={{ position: 'relative', height: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', pt: { xs: '93px', md: '64px', lg: '66px', xl: '85px' }, gap: { xs: '10px', md: '16px', xl: '18px' } }}>
          <Box component="img" src={asset('ic/ft-only.svg')} alt="ONLY," sx={{ width: { xs: 76, md: 108, lg: 112, xl: 135.5 }, height: { xs: 20.9, md: 29.5, lg: 30.6, xl: 37 } }} />
          <Typography sx={{ fontFamily: GARAMOND, fontWeight: 500, fontSize: { xs: 16.8, md: 24, lg: 25, xl: 30 }, color: COLORS.footerLogo, lineHeight: 1, whiteSpace: 'nowrap' }}>HERBAL TEA</Typography>
        </Box>

        <Box component="dl" sx={{ m: 0, mt: { xs: '24px', md: '28px', lg: '30px', xl: '34px' }, fontSize: { xs: 12, md: 13, xl: 14 }, lineHeight: { xs: '28px', md: '26px', xl: '28px' }, whiteSpace: 'nowrap' }}>
          {COMPANY.map(([label, value]) => (
            <Box key={label} sx={{ display: 'flex' }}>
              <Box component="dt" sx={{ width: { xs: 86, md: 104, xl: 110 }, color: COLORS.footerLabel }}>
                {label}
              </Box>
              <Box component="dd" sx={{ m: 0, color: COLORS.footerText }}>
                {value}
              </Box>
            </Box>
          ))}
        </Box>

        <Typography sx={{ position: 'absolute', left: { xs: 0, md: 40 }, right: { xs: 0, md: 'auto' }, bottom: { xs: 18, md: 24 }, textAlign: { xs: 'center', md: 'left' }, fontSize: { xs: 12, md: 13, xl: 15 }, color: COLORS.copyright, lineHeight: { xs: '18px', md: '20px', xl: '23px' } }}>
          {DISCLAIMER}
          <br />
          Copyright (c) Portfolio Only. All right reserved.
        </Typography>

        {/* 가로 로고(317 × 87)를 왼쪽으로 90도 돌려 세운다 */}
        <Box sx={{ position: 'absolute', right: { xs: 20, md: 40 }, top: { xs: 42, md: 44, lg: 46, xl: 56 }, width: { xs: 87, md: 78, lg: 76, xl: 87 }, aspectRatio: '87 / 317', containerType: 'size' }}>
          <Box component="img" src={asset('ic/ft-big.svg')} alt="" sx={{ position: 'absolute', left: '50%', top: '50%', width: '100cqh', height: '100cqw', transform: 'translate(-50%, -50%) rotate(-90deg)', maxWidth: 'none' }} />
        </Box>
      </Container>
    </Box>
  );
}
