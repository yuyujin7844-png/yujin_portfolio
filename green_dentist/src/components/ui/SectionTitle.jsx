import { Box, Typography } from '@mui/material';
import { COLORS, MARU } from '../../theme.js';

// 섹션 공통 제목: 영문 소제목 + 타이틀 + 설명
export default function SectionTitle({ as = 'h2', en, enFont = MARU.bold, title, desc, descSize = { xs: 12, md: 16, xl: 20 }, descSx }) {
  return (
    <Box sx={{ textAlign: 'center' }}>
      <Typography
        sx={{ height: { xs: 32, md: 38, xl: 48 }, fontFamily: enFont, fontSize: { xs: 16, md: 18, xl: 22 }, color: COLORS.olive, lineHeight: 'normal' }}
      >
        {en}
      </Typography>
      <Typography component={as} sx={{ fontSize: { xs: 20, md: 34, lg: 38, xl: 48 }, fontWeight: 500, color: COLORS.ink }}>
        {title}
      </Typography>
      {desc && (
        <Typography sx={{ mt: { xs: '30px', md: '32px', lg: '36px', xl: '45px' }, fontSize: descSize, color: COLORS.body, ...descSx }}>
          {desc}
        </Typography>
      )}
    </Box>
  );
}
