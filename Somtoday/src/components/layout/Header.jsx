import { Box, Link } from '@mui/material';
import { COLORS, FONT_KO } from '../../theme.js';
import { NAV_ITEMS } from '../../data/nav.js';
import { asset, pageUrl } from '../../utils/asset.js';

// 히어로 이미지 위에 겹쳐지는 헤더 (웹 시안 높이 157 = 로고 바 94 + GNB 63)
// 768px 이하에서 MobileHeader로 대체되고, 태블릿·노트북에서는 약 80%로 줄어든다
// variant="sub" : 예약하기 등 서브 페이지 — 반투명 배경 이미지, 하단 라인 없음, 현재 메뉴 강조
const SIZE = {
  height: { tablet: 126, web: 157 },
  barHeight: { tablet: 75, web: 94 },
  logoTop: { tablet: 25, web: 32 },
  logoWidth: { tablet: 147, web: 183.538 },
  personTop: { tablet: 28, web: 36 },
  personRight: { tablet: 40, laptop: 'max(40px, calc(50% - 580px))', web: 'max(40px, calc(50% - 721px))' },
  gnbGap: { tablet: '40px', laptop: '60px', web: '75px' },
  gnbTop: { tablet: '15px', web: '20px' },
};

export default function Header({ variant = 'main', active }) {
  const isSub = variant === 'sub';

  return (
    <Box
      component="header"
      sx={{
        display: { xs: 'none', tablet: 'block' },
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        height: SIZE.height,
        ...(isSub && {
          backgroundImage: `url(${asset('img/header-bg.png')})`,
          backgroundSize: '100% 100%',
        }),
      }}
    >
      {/* 로고 바 */}
      <Box
        sx={{
          position: 'relative',
          height: SIZE.barHeight,
          borderBottom: isSub ? 'none' : `1px solid ${COLORS.headerLine}`,
        }}
      >
        <Link href={pageUrl()} aria-label="Sometoday 홈" sx={{ position: 'absolute', top: SIZE.logoTop, left: '50%', transform: 'translateX(-50%)' }}>
          <Box component="img" src={asset('ic/logo.svg')} alt="SomeToday" sx={{ width: SIZE.logoWidth, aspectRatio: '183.538 / 34.48' }} />
        </Link>
        <Link
          href="#"
          aria-label="마이페이지"
          sx={{ position: 'absolute', top: SIZE.personTop, right: SIZE.personRight }}
        >
          {/* 피그마에서 좌우 반전된 아이콘 */}
          <Box
            component="img"
            src={asset('ic/person.svg')}
            alt=""
            width={22}
            height={22}
            sx={{ transform: 'scaleX(-1)' }}
          />
        </Link>
      </Box>

      {/* GNB */}
      <Box
        component="nav"
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: SIZE.gnbGap,
          pt: SIZE.gnbTop,
          px: '20px',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = item.key === active;
          const baseColor = isSub ? COLORS.gnbSub : COLORS.text;
          return (
            <Link
              key={item.key}
              href={item.href}
              underline="none"
              aria-current={isActive ? 'page' : undefined}
              sx={{
                flexShrink: 0,
                fontFamily: FONT_KO,
                fontSize: 16,
                fontWeight: isActive ? 500 : 400,
                lineHeight: 'normal',
                color: isActive ? COLORS.gnbActive : baseColor,
                transition: 'color .2s',
                '&:hover': { color: COLORS.deep },
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </Box>
    </Box>
  );
}
