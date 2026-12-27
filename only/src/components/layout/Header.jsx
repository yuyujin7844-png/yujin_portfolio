import { useEffect, useState } from 'react';
import { Box, ButtonBase } from '@mui/material';
import Container from '../ui/Container.jsx';
import Logo from './Logo.jsx';
import { COLORS, HEADER_HEIGHT, JOST } from '../../theme.js';
import { NAV_ITEMS } from '../../data/content.js';
import { asset, pageUrl, sectionUrl } from '../../utils/asset.js';

const focus = { '&.Mui-focusVisible': { outline: '1px solid #888888', outlineOffset: 4 } };

// 현재 메뉴 글자. 모든 메뉴가 이 크기의 보이지 않는 글자(::after)로 너비를 미리 잡아 두어, 현재 메뉴가 바뀌어도 자리가 움직이지 않는다
const ACTIVE = { fontSize: { md: 17, lg: 18, xl: 22 }, fontWeight: 600 };

const hrefOf = (item) => {
  if (item.page) return pageUrl(item.page);
  return item.section && sectionUrl(item.section);
};

// 화면 위에 고정되는 헤더 — 웹: 로고·메뉴·검색 / 모바일: 가운데 로고 + 점 세 개 메뉴
// current: 지금 페이지의 메뉴 이름. 서브 페이지는 시안대로 웹에서 검정 헤더, 모바일에서 뒤로 가기 화살표가 나온다
export default function Header({ current, onNotice }) {
  const isSub = Boolean(current);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const linkProps = (item) => ({
    href: hrefOf(item),
    'aria-current': item.label === current ? 'page' : undefined,
    onClick: () => {
      setOpen(false);
      if (!hrefOf(item)) onNotice();
    },
  });

  return (
    <Box component="header" sx={{ position: 'sticky', top: 0, zIndex: 10, height: HEADER_HEIGHT, bgcolor: { xs: COLORS.header, md: isSub ? COLORS.ink : COLORS.header }, backdropFilter: 'blur(14px)' }}>
      <Container sx={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', md: 'flex-start' } }}>
        {isSub ? (
          <>
            <ButtonBase component="a" href={pageUrl()} aria-label="메인 페이지로 돌아가기" sx={{ display: { md: 'none' }, position: 'absolute', left: 10, top: 5, width: 44, height: 44, ...focus }}>
              <Box component="img" src={asset('ic/m-back.svg')} alt="" sx={{ width: 19.97, height: 5.6 }} />
            </ButtonBase>
            <Logo sx={{ display: { md: 'none' }, width: 138 }} />
            <Logo white sx={{ display: { xs: 'none', md: 'block' }, width: { md: 210, lg: 246, xl: 308 } }} />
          </>
        ) : (
          <Logo sx={{ width: { xs: 138, md: 210, lg: 246, xl: 308 } }} />
        )}

        <Box component="nav" aria-label="주요 메뉴" sx={{ display: { xs: 'none', md: 'flex' }, gap: { md: '36px', lg: '52px', xl: '65px' }, ml: { md: '60px', lg: '114px', xl: '142px' } }}>
          {NAV_ITEMS.map((item) => (
            <ButtonBase
              key={item.label}
              disableRipple
              {...linkProps(item)}
              sx={{ fontFamily: JOST, flexDirection: 'column', ...(item.label === current ? ACTIVE : { fontSize: { md: 16, lg: 17, xl: 20 } }), '&::after': { content: `"${item.label}"`, height: 0, overflow: 'hidden', visibility: 'hidden', ...ACTIVE }, color: isSub ? COLORS.navLight : COLORS.ink, lineHeight: { md: '25px', lg: '26px', xl: '32px' }, whiteSpace: 'nowrap', backgroundImage: 'linear-gradient(currentColor, currentColor)', backgroundRepeat: 'no-repeat', backgroundPosition: '0 100%', backgroundSize: '0 1px', transition: 'background-size .3s', '&:hover': { backgroundSize: '100% 1px' }, ...focus }}
            >
              {item.label}
            </ButtonBase>
          ))}
        </Box>
        <ButtonBase aria-label="검색" onClick={() => onNotice()} sx={{ display: { xs: 'none', md: 'flex' }, ml: 'auto', width: 34, height: 34, ...focus }}>
          <Box component="img" src={asset(isSub ? 'ic/search-white.svg' : 'ic/search.svg')} alt="" sx={{ width: 20.125, height: 20.125 }} />
        </ButtonBase>

        {/* 모바일 메뉴 버튼: 누르면 점이 채워지며 가로로 눕는다 (시안의 클릭 상태) */}
        <ButtonBase
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          sx={{ display: { md: 'none' }, position: 'absolute', right: 10, top: 5, width: 44, height: 44, ...focus }}
        >
          <Box component="img" src={asset(open ? 'ic/m-dots-open.svg' : 'ic/m-dots.svg')} alt="" sx={{ width: 5, height: 19, transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .3s' }} />
        </ButtonBase>
      </Container>

      <Box
        component="nav"
        aria-label="모바일 메뉴"
        sx={{
          display: { md: 'none' },
          position: 'absolute',
          top: '100%',
          insetInline: 0,
          py: '12px',
          bgcolor: COLORS.ivory,
          boxShadow: '0 12px 24px rgba(71, 56, 46, 0.08)',
          opacity: open ? 1 : 0,
          visibility: open ? 'visible' : 'hidden',
          transform: open ? 'none' : 'translateY(-8px)',
          transition: 'opacity .3s, visibility .3s, transform .3s',
        }}
      >
        {NAV_ITEMS.map((item) => (
          <ButtonBase key={item.label} {...linkProps(item)} sx={{ display: 'flex', width: '100%', height: 48, fontFamily: JOST, fontSize: 18, color: COLORS.ink }}>
            {item.label}
          </ButtonBase>
        ))}
      </Box>
    </Box>
  );
}
