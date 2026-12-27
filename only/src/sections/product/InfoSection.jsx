import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import CenterTitle from '../../components/ui/CenterTitle.jsx';
import { COLORS, GARAMOND, JOST, RIDI } from '../../theme.js';
import { INFO_ROWS } from '../../data/product.js';
import { asset } from '../../utils/asset.js';

function InfoRow({ row }) {
  return (
    <Box sx={{ display: 'flex' }}>
      <Box component="dt" sx={{ flexShrink: 0, width: { xs: 143, md: 118, lg: 190, xl: 255 }, fontFamily: RIDI, lineHeight: 1.28 }}>
        <Box sx={{ fontSize: { xs: 16, md: 15, lg: 17, xl: 21 }, color: COLORS.ink }}>{row.en}</Box>
        <Box sx={{ mt: '3px', fontSize: { xs: 14, lg: 15, xl: 17 }, color: COLORS.desc }}>{row.ko}</Box>
      </Box>
      <Box component="dd" sx={{ m: 0, minWidth: 0, whiteSpace: { xl: 'nowrap' }, display: 'grid', rowGap: { xs: '7px', xl: '17px' } }}>
        {row.values.map(([en, ko]) => (
          <Box key={en}>
            <Box sx={{ fontFamily: JOST, fontSize: { xs: 14, lg: 16, xl: 17 }, color: COLORS.ink, lineHeight: { xs: '20px', lg: '23px', xl: '25px' } }}>{en}</Box>
            <Box sx={{ mt: '4px', fontSize: { xs: 12, md: 13, lg: 14, xl: 16 }, color: COLORS.desc, lineHeight: { xs: '15px', md: '18px', xl: '19px' } }}>{ko}</Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

// 제품 정보 — 웹: 사진 730 + 표 700 / 모바일: 위아래
export default function InfoSection() {
  return (
    <Box component="section" id="info" sx={{ pt: { xs: '137px', md: '96px', lg: '112px', xl: '172px' } }}>
      <Container>
        <CenterTitle en="Product Information" ko="제품 정보" />
        <Box sx={{ mt: { xs: '36px', md: '44px', lg: '52px', xl: '85px' }, display: 'grid', gridTemplateColumns: { md: 'minmax(0, 730fr) minmax(0, 700fr)' }, gap: { xs: '10px', md: '8px', xl: '10px' } }}>
          {/* 사진 배경색을 칸 배경색과 맞춰 칸 비율이 달라져도 경계가 보이지 않는다 */}
          <Box sx={{ position: 'relative', overflow: 'hidden', bgcolor: COLORS.panel, aspectRatio: { xs: '320 / 348', md: 'auto' } }}>
            <Box component="img" src={asset('img/pd-clear-set.webp')} alt="클리어 페퍼민트 틴 케이스의 옆면과 앞면" loading="lazy" sx={{ position: 'absolute', left: { xs: '-6.6%', md: '-1.7%' }, top: '49.5%', transform: 'translateY(-50%)', width: { xs: '113%', md: '110.6%' }, height: 'auto', aspectRatio: '1', maxWidth: 'none' }} />
          </Box>

          <Box sx={{ bgcolor: '#FFFFFF', boxShadow: 'inset 0 0 4px rgba(154, 167, 161, 0.2)', pt: { xs: '31px', md: '32px', lg: '48px', xl: '69px' }, pb: { xs: '32px', md: '32px', lg: '48px', xl: '68px' }, px: { md: '20px', lg: '44px', xl: '94px' } }}>
            <Typography component="h3" sx={{ px: { xs: '2px', md: 0 }, fontFamily: GARAMOND, fontWeight: 600, fontSize: { xs: 18, md: 20, lg: 28, xl: 35 }, color: COLORS.green, lineHeight: { xs: '22px', md: '26px', lg: '34px', xl: '42px' }, whiteSpace: 'nowrap' }}>
              PRODUCT INFORMATION
            </Typography>
            <Typography sx={{ px: { xs: '2px', md: 0 }, mt: { xs: '6px', xl: '16px' }, fontFamily: RIDI, fontSize: { xs: 16, lg: 18, xl: 23 }, color: COLORS.desc, lineHeight: { xs: '21px', lg: '23px', xl: '30px' } }}>제품 정보</Typography>
            <Box component="dl" sx={{ m: 0, mt: { xs: '40px', md: '28px', lg: '36px', xl: '55px' }, pt: { xs: '35px', md: '32px', lg: '40px', xl: '71px' }, pb: { xs: '46px', md: '32px', lg: '40px', xl: '71px' }, px: { xs: '6px', md: 0 }, maxWidth: { xl: 510 }, borderBlock: `1px solid ${COLORS.greenLine}`, display: 'grid', rowGap: { xs: '30px', md: '28px', lg: '36px', xl: '63px' } }}>
              {INFO_ROWS.map((row) => (
                <InfoRow key={row.en} row={row} />
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
