import { Box, Typography } from '@mui/material';
import { COLORS, FONT, GARAMOND, RIDI } from '../../theme.js';

// 서브 페이지의 가운데 제목 — 영문 + 한글 + 설명(줄 목록)
export default function CenterTitle({ en, ko, desc, lineHeight = 1.6, koSx, sx }) {
  return (
    <Box sx={{ textAlign: 'center', ...sx }}>
      <Typography component="h2" sx={{ fontFamily: GARAMOND, fontWeight: 400, fontSize: { xs: 22, md: 40, lg: 50, xl: 64 }, color: COLORS.ink, lineHeight: { xs: '27px', md: '49px', lg: '61px', xl: '77px' } }}>
        {en}
      </Typography>
      {ko && <Typography sx={{ mt: { xs: '13px', md: '8px', lg: '10px', xl: '12px' }, fontFamily: RIDI, fontSize: { xs: 18, md: 24, lg: 28, xl: 36 }, color: COLORS.title, lineHeight: { xs: '23px', md: '31px', lg: '36px', xl: '46px' }, ...koSx }}>{ko}</Typography>}
      {desc && (
        <Typography sx={{ mt: ko ? { xs: '38px', md: '36px', lg: '50px', xl: '85px' } : { xs: '29px', md: '32px', lg: '40px', xl: '65px' }, fontFamily: FONT, fontSize: { xs: 14, md: 16, xl: 20 }, letterSpacing: '0.03em', color: COLORS.desc, lineHeight }}>
          {desc.map((line) => (
            <Box component="span" key={line} sx={{ display: 'block' }}>
              {line}
            </Box>
          ))}
        </Typography>
      )}
    </Box>
  );
}
