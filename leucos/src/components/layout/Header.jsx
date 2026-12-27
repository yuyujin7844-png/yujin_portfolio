import { useState } from 'react';
import { Box, Drawer, IconButton, Link } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Container from '../ui/Container.jsx';
import { COLORS, FONT, HEADER_HEIGHT } from '../../theme.js';
import { NAV_ITEMS } from '../../data/content.js';
import useHeaderVisible from '../../hooks/useHeaderVisible.js';
import { asset, pageUrl } from '../../utils/asset.js';

const ICONS = [
  { key: 'search', label: '검색', src: 'ic/ic-search.svg', w: 17.0828, h: 17.7398 },
  { key: 'login', label: '로그인', src: 'ic/ic-log.svg', w: 24, h: 24 },
  { key: 'cart', label: '장바구니', src: 'ic/ic-shop.svg', w: 23, h: 24 },
];

// 상단 고정 헤더 (높이 90 / 노트북 72, 반투명 배경)
// 모바일(~768): 높이 69, 가운데 로고 + 오른쪽 메뉴 버튼. 검색·로그인·장바구니는 메뉴 안으로 이동
// variant="sub" : 세트 구매 페이지 — 메뉴가 메인 페이지의 각 섹션으로 이동하고, 모바일에 뒤로가기가 생긴다
export default function Header({ variant = 'main' }) {
  const [open, setOpen] = useState(false);
  const visible = useHeaderVisible();
  const isSub = variant === 'sub';
  const home = isSub ? pageUrl() : '';

  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        height: HEADER_HEIGHT,
        bgcolor: COLORS.headerBg,
        backdropFilter: 'blur(10px)',
        transform: visible ? 'none' : 'translateY(-100%)',
        transition: 'transform .3s ease',
        // 키보드(Tab)로 메뉴에 들어왔을 때도 보이도록
        '&:has(:focus-visible)': { transform: 'none' },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}
    >
      <Container sx={{ height: '100%', display: 'flex', alignItems: 'center' }}>
        {isSub && (
          <Link
            href={pageUrl()}
            aria-label="메인으로 돌아가기"
            sx={{ display: { xs: 'grid', md: 'none' }, placeItems: 'center', width: 36, height: 36, ml: '-12px' }}
          >
            <Box component="img" src={asset('ic/back.svg')} alt="" width={20} height={20} />
          </Link>
        )}
        <Link href={isSub ? home : '#top'} aria-label="LEUCOS 홈" sx={{
            display: 'block',
            flexShrink: 0,
            // 모바일: 화면 가운데 고정
            position: { xs: 'absolute', md: 'static' },
            left: '50%',
            top: '50%',
            transform: { xs: 'translate(-50%, -50%)', md: 'none' },
          }}
        >
          <Box
            component="img"
            src={asset('ic/logo.svg')}
            alt="LEUCOS"
            width={176.156}
            height={29.6905}
            sx={{ width: { xs: 81, md: 150, lg: 141, xl: 176.156 }, height: 'auto' }}
          />
        </Link>

        {/* GNB — 피그마: 로고 오른쪽 133px, 간격 34px */}
        <Box
          component="nav"
          sx={{ display: { xs: 'none', md: 'flex' }, gap: { md: '22px', lg: '27px', xl: '34px' }, ml: { md: '40px', lg: '106px', xl: '133px' } }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={`${home}${item.href}`}
              underline="none"
              sx={{
                fontFamily: FONT,
                fontSize: { md: 16, lg: 15, xl: 18 },
                color: COLORS.gnb,
                transition: 'color .2s',
                '&:hover': { color: COLORS.green },
              }}
            >
              {item.label}
            </Link>
          ))}
        </Box>

        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: { md: '18px', lg: '21px', xl: '26px' } }}>
          {ICONS.map((icon) => (
            <Link
              key={icon.key}
              href="#"
              aria-label={icon.label}
              sx={{ width: 24, height: 24, display: { xs: 'none', md: 'grid' }, placeItems: 'center' }}
            >
              <Box component="img" src={asset(icon.src)} alt="" width={icon.w} height={icon.h} sx={{ width: { xs: icon.w, lg: icon.w * 0.8, xl: icon.w }, height: { xs: icon.h, lg: icon.h * 0.8, xl: icon.h } }} />
            </Link>
          ))}
          <IconButton
            aria-label="메뉴 열기"
            onClick={() => setOpen(true)}
            sx={{ display: { md: 'none' }, p: 0, mr: '-6px' }}
          >
            <Box component="img" src={asset('ic/menu.svg')} alt="" width={36} height={36} />
          </IconButton>
        </Box>
      </Container>

      {/* 모바일 메뉴 */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, p: '20px', bgcolor: COLORS.cream, height: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton aria-label="메뉴 닫기" onClick={() => setOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box component="nav" sx={{ display: 'flex', flexDirection: 'column', gap: '24px', mt: '16px' }}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={`${home}${item.href}`}
                underline="none"
                onClick={() => setOpen(false)}
                sx={{ fontSize: 20, fontWeight: 500, color: COLORS.green }}
              >
                {item.label}
              </Link>
            ))}
          </Box>
          <Box sx={{ display: 'flex', gap: '24px', mt: '40px', pt: '24px', borderTop: `1px solid ${COLORS.line}` }}>
            {ICONS.map((icon) => (
              <Link
                key={icon.key}
                href="#"
                aria-label={icon.label}
                onClick={() => setOpen(false)}
                sx={{ width: 24, height: 24, display: 'grid', placeItems: 'center' }}
              >
                <Box component="img" src={asset(icon.src)} alt="" width={icon.w} height={icon.h} />
              </Link>
            ))}
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}
