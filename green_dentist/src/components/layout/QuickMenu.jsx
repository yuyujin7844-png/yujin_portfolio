import { useEffect, useState } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { COLORS, FONT } from '../../theme.js';
import { PHONE_HREF } from '../../data/content.js';
import { asset, sectionUrl } from '../../utils/asset.js';

// 아이콘 크기는 웹 시안 / 모바일 시안
const ITEMS = [
  { key: 'home', label: '홈', section: '#top', mobileOnly: true, mobile: [30, 31] },
  { key: 'naver', label: '네이버 예약', web: [42, 41], mobile: [31, 30] },
  { key: 'tel', label: '전화 상담', href: PHONE_HREF, web: [45, 42], mobile: [33, 31] },
  { key: 'location', label: '오시는 길', section: '#location', web: [28, 45], mobile: [22, 33] },
];

const SHADOW = '0 0 5px rgba(98, 88, 80, 0.2)';

// 웹·노트북: 오른쪽 아래 세로 패널 / 모바일·태블릿: 화면 아래 고정 메뉴(100) + 맨 위로 버튼
export default function QuickMenu({ onReserve }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkProps = (item) => {
    if (item.section) return { href: sectionUrl(item.section) };
    return item.href ? { href: item.href } : { onClick: onReserve };
  };
  const toTop = () => window.scrollTo({ top: 0 });

  return (
    <>
      <Box
        component="aside"
        aria-label="빠른 메뉴"
        sx={{
          display: { xs: 'none', lg: 'block' },
          position: 'fixed',
          zIndex: 15,
          // 좌우 여백(PAGE_PX) 안에 들어가 콘텐츠를 가리지 않는 위치, 넓어지면 시안의 56px까지
          right: { lg: 'clamp(5px, calc(50vw - 656px), 40px)', xl: 'clamp(10px, calc(50vw - 820px), 56px)' },
          bottom: { lg: 28, xl: 40 },
          width: { lg: 62, xl: 80 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: { lg: 250, xl: 312 },
            pt: { lg: '22px', xl: '30px' },
            pb: { lg: '20px', xl: '28px' },
            borderRadius: '6px',
            // 노트북은 인물 사진 위에 놓이므로 글자가 잘 보이게 더 불투명하게
            bgcolor: { lg: 'rgba(250, 250, 247, 0.92)', xl: 'rgba(250, 250, 247, 0.7)' },
            boxShadow: SHADOW,
          }}
        >
          {ITEMS.filter((item) => !item.mobileOnly).map((item) => (
            <ButtonBase
              key={item.key}
              disableRipple
              {...linkProps(item)}
              sx={{ flexDirection: 'column', gap: { lg: '9px', xl: '12px' }, fontFamily: FONT, fontSize: 12, letterSpacing: { lg: '-0.03em', xl: 0 }, color: COLORS.quick, whiteSpace: 'nowrap', lineHeight: '14px', transition: 'transform .2s', '&:hover': { transform: 'translateY(-2px)' }, '&.Mui-focusVisible': { outline: `2px solid ${COLORS.green}` } }}
            >
              <Box component="img" src={asset(`ic/${item.key}.svg`)} alt="" width={item.web[0]} height={item.web[1]} sx={{ width: { lg: item.web[0] * 0.78, xl: item.web[0] }, height: { lg: item.web[1] * 0.78, xl: item.web[1] } }} />
              {item.label}
            </ButtonBase>
          ))}
        </Box>
        <ButtonBase
          aria-label="맨 위로"
          onClick={toTop}
          sx={{ mt: { lg: '6px', xl: '8px' }, width: '100%', height: { lg: 62, xl: 80 }, borderRadius: '6px', bgcolor: COLORS.cream, boxShadow: SHADOW, '&.Mui-focusVisible': { outline: `2px solid ${COLORS.green}` } }}
        >
          <Box component="img" src={asset('ic/top.svg')} alt="" width={21} height={48} sx={{ width: { lg: 16, xl: 21 }, height: { lg: 37, xl: 48 } }} />
        </ButtonBase>
      </Box>

      {/* 모바일·태블릿 */}
      <ButtonBase
        aria-label="맨 위로"
        onClick={toTop}
        sx={{
          display: { lg: 'none' },
          position: 'fixed',
          zIndex: 15,
          right: { xs: 6, md: 12 },
          bottom: 'calc(115px + env(safe-area-inset-bottom))',
          width: 52,
          height: 52,
          borderRadius: '3.9px',
          bgcolor: 'rgba(250, 250, 247, 0.5)',
          boxShadow: '0 0 3.25px rgba(98, 88, 80, 0.2)',
          opacity: scrolled ? 1 : 0,
          visibility: scrolled ? 'visible' : 'hidden',
          transition: 'opacity .3s, visibility .3s',
        }}
      >
        <Box component="img" src={asset('ic/m-top.svg')} alt="" width={13.65} height={31.2} />
      </ButtonBase>
      <Box
        component="nav"
        aria-label="빠른 메뉴"
        sx={{
          display: { xs: 'flex', lg: 'none' },
          justifyContent: { xs: 'space-between', sm: 'space-evenly' },
          position: 'fixed',
          zIndex: 16,
          insetInline: 0,
          bottom: 0,
          height: 'calc(100px + env(safe-area-inset-bottom))',
          pt: '24px',
          px: { xs: '21px', sm: 0 },
          bgcolor: COLORS.mobileBar,
          boxShadow: '0 -3px 4px rgba(125, 120, 120, 0.2)',
        }}
      >
        {ITEMS.map((item) => (
          <ButtonBase
            key={item.key}
            disableRipple
            {...linkProps(item)}
            sx={{ position: 'relative', alignSelf: 'flex-start', flexDirection: 'column', fontFamily: FONT, fontSize: 12, lineHeight: '14px', color: COLORS.quickMobile, whiteSpace: 'nowrap', '&::after': { content: '""', position: 'absolute', inset: '-12px -10px' } }}
          >
            <Box sx={{ height: 33, mb: '8px' }}>
              <Box component="img" src={asset(`ic/m-${item.key}.svg`)} alt="" width={item.mobile[0]} height={item.mobile[1]} />
            </Box>
            {item.label}
          </ButtonBase>
        ))}
      </Box>
    </>
  );
}
