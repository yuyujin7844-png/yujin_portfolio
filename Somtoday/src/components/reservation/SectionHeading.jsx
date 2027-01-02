import { Typography } from '@mui/material';
import { COLORS, FONT_KO } from '../../theme.js';

// 단계별 섹션 제목 (예: 컨셉 선택, 옵션 선택) — 웹 24px Bold
export default function SectionHeading({ children, sx }) {
  return (
    <Typography
      component="h3"
      sx={{ fontFamily: FONT_KO, fontWeight: { xs: 500, tablet: 700 }, fontSize: { xs: 18, tablet: 20, web: 24 }, lineHeight: { xs: '21px', tablet: '30px', web: '35px' }, color: COLORS.ink, ...sx }}
    >
      {children}
    </Typography>
  );
}
