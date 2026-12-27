import { Box, Typography } from '@mui/material';
import { COLORS, CORMORANT, RIDI } from '../../theme.js';

// 섹션 제목(영문 + 한글)과 아래 구분선 — 모바일 구분선은 화면 끝까지 이어진다
export default function SectionTitle({ en, ko, weight = 600 }) {
  return (
    <Box
      sx={{
        height: { xs: 59, md: 88, lg: 94, xl: 114 },
        position: 'relative',
        '&::after': { content: '""', position: 'absolute', bottom: 0, insetInline: { xs: '-20px', md: 0 }, height: '1px', bgcolor: { xs: 'rgba(118, 118, 118, 0.45)', md: COLORS.desc } },
      }}
    >
      <Typography component="h2" sx={{ fontFamily: CORMORANT, fontWeight: weight, fontSize: { xs: 18, md: 23, lg: 24, xl: 28 }, color: COLORS.ink, lineHeight: { xs: '22px', md: '28px', lg: '29px', xl: '34px' } }}>
        {en}
      </Typography>
      <Typography sx={{ mt: { xs: '3px', md: '4px', xl: '3px' }, fontFamily: RIDI, fontSize: { xs: 14, md: 18, xl: 22 }, color: COLORS.title, lineHeight: { xs: '20px', md: '26px', xl: '31px' } }}>{ko}</Typography>
    </Box>
  );
}
