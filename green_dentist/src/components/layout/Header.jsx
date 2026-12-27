import { useEffect, useState } from 'react';
import { Box, ButtonBase, Drawer, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { COLORS, FONT, MARU, PAGE_PX, CONTENT_MAX_WIDTH } from '../../theme.js';
import { NAV_ITEMS } from '../../data/content.js';
import { asset, pageUrl, sectionUrl } from '../../utils/asset.js';

function Logo({ sx }) {
  return (
    <Box
      component="a"
      href={sectionUrl('#top')}
      aria-label="그린치과의원 홈"
      sx={{ fontFamily: MARU.bold, color: COLORS.ink, textDecoration: 'none', whiteSpace: 'nowrap', lineHeight: 'normal', ...sx }}
    >
      <Box component="span" sx={{ color: COLORS.green }}>그린</Box>
      치과의원
    </Box>
  );
}

const getHref = (item) => {
  if (item.section) return sectionUrl(item.section);
  return item.page ? pageUrl(item.page) : undefined;
};

// current: 지금 보고 있는 메뉴 이름
// 웹: 둥근 반투명 바(1440 × 72) / 모바일: 흰 바(50) + 가운데 로고 + 메뉴 버튼
export default function Header({ current, onNotice }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkProps = (item) => (getHref(item) ? { href: getHref(item) } : { onClick: onNotice });

  return (
    <Box component="header" sx={{ position: 'fixed', zIndex: 20, top: { xs: 0, md: 16, lg: 27, xl: 34 }, left: 0, right: 0, px: { xs: 0, md: PAGE_PX.md, lg: PAGE_PX.lg, xl: PAGE_PX.xl }, pointerEvents: 'none' }}>
      <Box
        sx={{
          pointerEvents: 'auto',
          position: 'relative',
          maxWidth: { xs: 'none', md: CONTENT_MAX_WIDTH.xs, lg: CONTENT_MAX_WIDTH.lg, xl: CONTENT_MAX_WIDTH.xl },
          mx: 'auto',
          height: { xs: 50, md: 56, lg: 58, xl: 72 },
          px: { xs: '10px', md: '24px', lg: '38px', xl: '48px' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: { xs: 'center', md: 'space-between' },
          borderRadius: { xs: 0, md: '128px' },
          bgcolor: { xs: COLORS.mobileBar, md: scrolled ? 'rgba(250, 250, 247, 0.86)' : COLORS.headerBg },
          backdropFilter: { md: scrolled ? 'blur(10px)' : 'none' },
          boxShadow: { xs: '0 3px 3.7px rgba(125, 120, 120, 0.2)', md: scrolled ? '0 2px 10px rgba(98, 88, 80, 0.12)' : 'none' },
          transition: 'background-color .3s, box-shadow .3s',
        }}
      >
        <Logo sx={{ fontSize: { xs: 16, md: 20, lg: 23, xl: 28 } }} />

        <Box
          component="nav"
          aria-label="주 메뉴"
          sx={{
            display: { xs: 'none', md: 'flex' },
            gap: { md: 0, lg: 'min(19px, 0.8vw)', xl: '24px' },
            // 넓은 화면은 시안처럼 바의 정가운데에 배치
            position: { lg: 'absolute' },
            left: '50%',
            transform: { lg: 'translateX(-50%)' },
          }}
        >
          {NAV_ITEMS.map((item) => (
            <ButtonBase
              key={item.label}
              disableRipple
              {...linkProps(item)}
              aria-current={item.label === current ? 'page' : undefined}
              sx={{
                width: { md: 84, lg: 101, xl: 126 },
                height: { md: 36, lg: 37, xl: 46 },
                borderRadius: '61px',
                fontFamily: FONT,
                fontSize: { md: 15, xl: 18 },
                color: item.label === current ? COLORS.olive : COLORS.gnb,
                fontWeight: item.label === current ? 500 : 400,
                '&:hover, &.Mui-focusVisible': { bgcolor: COLORS.green, color: COLORS.cream, fontWeight: 600 },
              }}
            >
              {item.label}
            </ButtonBase>
          ))}
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: { md: '10px', lg: '11px', xl: '14px' } }}>
          {['LOGIN', 'JOIN'].map((label, i) => (
            <ButtonBase
              key={label}
              disableRipple
              onClick={onNotice}
              sx={{
                position: 'relative',
                fontFamily: FONT,
                fontSize: { md: 13, xl: 16 },
                color: COLORS.gnb,
                '&:hover': { color: COLORS.green },
                '&.Mui-focusVisible': { outline: `2px solid ${COLORS.green}`, outlineOffset: 3 },
                // LOGIN | JOIN 사이 세로선
                ...(i === 1 && {
                  pl: { md: '10px', lg: '11px', xl: '14px' },
                  '&::before': { content: '""', position: 'absolute', left: 0, top: '50%', width: '1px', height: 11, transform: 'translateY(-50%)', bgcolor: '#61635B' },
                }),
              }}
            >
              {label}
            </ButtonBase>
          ))}
        </Box>

        <IconButton aria-label="메뉴 열기" onClick={() => setOpen(true)} sx={{ display: { md: 'none' }, position: 'absolute', right: 10, top: 4, p: 0 }}>
          <Box component="img" src={asset('ic/m-menu.svg')} alt="" width={42} height={42} />
        </IconButton>
      </Box>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, minHeight: '100%', p: '10px 20px 24px', bgcolor: COLORS.cream }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box component="span" sx={{ fontFamily: MARU.bold, fontSize: 16, color: COLORS.ink }}>
              <Box component="span" sx={{ color: COLORS.green }}>그린</Box>치과의원
            </Box>
            <IconButton aria-label="메뉴 닫기" onClick={() => setOpen(false)} sx={{ mr: '-8px' }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box component="nav" aria-label="모바일 메뉴" sx={{ mt: '24px', display: 'flex', flexDirection: 'column' }}>
            {NAV_ITEMS.map((item) => (
              <ButtonBase
                key={item.label}
                href={getHref(item)}
                onClick={() => {
                  setOpen(false);
                  if (!getHref(item)) onNotice();
                }}
                sx={{ justifyContent: 'flex-start', py: '14px', fontFamily: FONT, fontSize: 18, fontWeight: 500, color: item.label === current ? COLORS.olive : COLORS.gnb, borderBottom: '1px solid rgba(85, 86, 78, 0.14)' }}
              >
                {item.label}
              </ButtonBase>
            ))}
          </Box>
          <Box sx={{ mt: '24px', display: 'flex', gap: '20px' }}>
            {['LOGIN', 'JOIN'].map((label) => (
              <ButtonBase
                key={label}
                onClick={() => {
                  setOpen(false);
                  onNotice();
                }}
                sx={{ fontFamily: FONT, fontSize: 14, color: COLORS.gnb, py: '8px' }}
              >
                {label}
              </ButtonBase>
            ))}
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}
