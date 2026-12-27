import { Box, ButtonBase } from '@mui/material';
import Container from './Container.jsx';
import { COLORS } from '../../theme.js';

// 서브 페이지 탭 — current인 탭만 진하게, 웹에서는 밑줄 표시
// tabs: [{ label, current, href 또는 onClick }] / sx: 바깥 여백 / navSx: 줄 배치 / tabSx: 글자와 간격
export default function TabNav({ label: navLabel, tabs, sx, navSx, tabSx }) {
  return (
    <Container sx={sx}>
      <Box
        component="nav"
        aria-label={navLabel}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mx: { xs: '-20px', md: 0 },
          borderBottom: `1px solid ${COLORS.line}`,
          overflowX: { xs: 'auto', md: 'visible' },
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          ...navSx,
        }}
      >
        {tabs.map(({ label, current, ...link }) => (
          <ButtonBase
            key={label}
            {...link}
            aria-current={current ? 'true' : undefined}
            sx={{
              flexShrink: 0,
              whiteSpace: 'nowrap',
              pt: '10px',
              pb: { xs: '9px', md: '15px' },
              mb: { md: '-1px' },
              fontSize: { xs: 14, md: 16 },
              fontWeight: current ? 500 : 400,
              lineHeight: { xs: '17px', md: '19px' },
              color: current ? COLORS.ink : COLORS.desc,
              borderBottom: { md: `1px solid ${current ? COLORS.title : 'transparent'}` },
              '&:hover, &.Mui-focusVisible': { color: COLORS.ink, borderBottomColor: COLORS.title },
              ...tabSx,
            }}
          >
            {label}
          </ButtonBase>
        ))}
      </Box>
    </Container>
  );
}
