import { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import Logo from '../ui/Logo.jsx';
import { COLORS, FRAME_MAX, HEADER_HEIGHT } from '../../theme.js';
import { asset, pageUrl } from '../../utils/asset.js';

const LINKS = [
  { label: '홈', page: '' },
  { label: '메뉴 소개', page: 'menu/' },
];

export default function Header({ hasBack = false }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 });

  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        zIndex: 'appBar',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: FRAME_MAX,
        height: HEADER_HEIGHT,
        // 시안: 반투명 흰색 + 위에서 아래로 옅어지는 흰색. 스크롤하면 글자가 비치지 않게 진해진다
        bgcolor: scrolled ? 'rgba(255, 255, 255, 0.94)' : 'rgba(255, 255, 255, 0.5)',
        backgroundImage: 'linear-gradient(#FFFFFF, rgba(255, 255, 255, 0))',
        transition: 'background-color 0.25s',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {hasBack && (
        <IconButton component="a" href={pageUrl()} aria-label="홈으로 돌아가기" sx={{ position: 'absolute', left: 6, top: 5, width: 44, height: 44 }}>
          <Box component="img" src={asset('ic/back.svg')} alt="" sx={{ width: 24, height: 24 }} />
        </IconButton>
      )}
      <Link href={pageUrl()} aria-label="Dear Donut 홈">
        <Logo width={73} height={33} />
      </Link>
      <IconButton onClick={() => setOpen(true)} aria-label="메뉴 열기" sx={{ position: 'absolute', right: 6, top: 5, width: 44, height: 44 }}>
        <Box component="img" src={asset('ic/menu.svg')} alt="" sx={{ width: 26, height: 26 }} />
      </IconButton>

      <Drawer
        anchor="top"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          backdrop: { sx: { bgcolor: COLORS.backdrop } },
          paper: { sx: { maxWidth: FRAME_MAX, mx: 'auto', borderRadius: '0 0 16px 16px', bgcolor: COLORS.cream } },
        }}
      >
        <Box component="nav" aria-label="전체 메뉴" sx={{ p: '20px' }}>
          {LINKS.map(({ label, page }) => (
            <Link
              key={label}
              href={pageUrl(page)}
              underline="none"
              sx={{ display: 'block', py: '14px', fontSize: 18, fontWeight: 500, color: COLORS.brown }}
            >
              {label}
            </Link>
          ))}
        </Box>
      </Drawer>
    </Box>
  );
}
