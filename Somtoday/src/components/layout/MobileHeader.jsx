import { useState } from 'react';
import { Box, Drawer, IconButton, Link } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { COLORS, FONT_KO } from '../../theme.js';
import { NAV_ITEMS } from '../../data/nav.js';
import { asset, pageUrl } from '../../utils/asset.js';

// 메뉴 아이콘 세 줄 (22×22 안의 위치, 피그마에서 좌우 반전)
const MENU_LINES = [
  { src: 'ic/menu-line-1.svg', top: 6.42 },
  { src: 'ic/menu-line-2.svg', top: 10.31 },
  { src: 'ic/menu-line-3.svg', top: 14.21 },
];

const linkSx = {
  display: 'block',
  py: '14px',
  fontFamily: FONT_KO,
  fontSize: 16,
  color: COLORS.text,
  borderBottom: `1px solid ${COLORS.divider}`,
};

// 모바일(768px 이하) 상단 고정 헤더 — 높이 56, 오른쪽 메뉴 버튼으로 전체 메뉴 열기
export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Box
      component="header"
      sx={{
        display: { xs: 'block', tablet: 'none' },
        position: 'fixed',
        zIndex: 30,
        top: 0,
        left: 0,
        right: 0,
        height: 56,
        bgcolor: '#fff',
        boxShadow: '0 3px 4px rgba(212, 212, 212, 0.2)',
      }}
    >
      <Link
        href={pageUrl()}
        aria-label="Sometoday 홈"
        sx={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
      >
        <Box component="img" src={asset('ic/logo.svg')} alt="SomeToday" width={100.462} height={18.873} />
      </Link>
      <IconButton
        aria-label="메뉴 열기"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        sx={{ position: 'absolute', right: 6, top: 6, width: 44, height: 44, p: '11px' }}
      >
        <Box sx={{ position: 'relative', width: 22, height: 22, flex: 'none', transform: 'scaleX(-1)' }}>
          {MENU_LINES.map(({ src, top }) => (
            <Box key={src} component="img" src={asset(src)} alt="" sx={{ position: 'absolute', left: 2.75, top }} />
          ))}
        </Box>
      </IconButton>

      <Drawer
        anchor="right"
        open={open}
        onClose={close}
        slotProps={{ paper: { sx: { width: 'min(280px, 80vw)', px: '24px', pt: '6px', pb: '24px' } } }}
      >
        <IconButton aria-label="메뉴 닫기" onClick={close} sx={{ alignSelf: 'flex-end', mr: '-12px', width: 44, height: 44 }}>
          <CloseIcon />
        </IconButton>
        <Box component="nav" aria-label="전체 메뉴">
          {/* 예약 페이지 모바일에는 푸터가 없어 '오시는 길'은 메인 푸터로 연결 */}
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} href={item.href.startsWith('#') ? pageUrl(item.href) : item.href} underline="none" onClick={close} sx={linkSx}>
              {item.label}
            </Link>
          ))}
        </Box>
      </Drawer>
    </Box>
  );
}
