import { Box } from '@mui/material';
import { COLORS } from '../../theme.js';

// 제품 카드 줄 — 웹: columns칸 / 모바일: 옆으로 밀어 보기
export default function CardRow({ label, columns, gap, sx, children }) {
  return (
    <Box
      component="ul"
      tabIndex={0}
      aria-label={label}
      sx={{
        listStyle: 'none',
        p: 0,
        m: 0,
        mx: { xs: '-20px', md: 0 },
        px: { xs: '20px', md: 0 },
        display: 'grid',
        gridTemplateColumns: { xs: `repeat(${columns}, 226px)`, md: `repeat(${columns}, minmax(0, 1fr))` },
        gap: { xs: '5px', ...gap },
        overflowX: { xs: 'auto', md: 'visible' },
        scrollSnapType: { xs: 'x proximity', md: 'none' },
        scrollPaddingInline: '20px',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
        '&:focus-visible': { outline: `1px solid ${COLORS.desc}`, outlineOffset: 4 },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
