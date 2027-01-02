import { Box, ButtonBase, Typography } from '@mui/material';
import { COLORS, FONT_KO } from '../../theme.js';
import useHeroPassed from '../../hooks/useHeroPassed.js';
import { asset, RESERVATION_URL } from '../../utils/asset.js';

// 기본값은 웹 시안(106×317) 기준. --b: 버튼 지름 배율
const ROOMY_WEB = '@media (min-width: 1680px)';
const ROOMY_LAPTOP = '@media (min-width: 1380px) and (max-width: 1600px)';

// 좌우 여백이 넉넉하면 라벨까지, 좁으면 아이콘만 남겨 콘텐츠를 가리지 않는다
const sizeSx = {
  '--b': '0.66',
  width: 56,
  right: 8,
  py: '10px',
  '& .label': { display: 'none' },
  [ROOMY_LAPTOP]: {
    '--b': '0.8',
    width: 85,
    py: '15px',
    right: 'max(16px, calc(50% - 677px))',
    '& .label': { display: 'block' },
  },
  [ROOMY_WEB]: {
    '--b': '1',
    width: 106,
    pt: '19px',
    pb: '23px',
    right: 'max(12px, calc(50% - 834px))',
    '& .label': { display: 'block' },
  },
};

const s = (px) => `calc(${px}px * var(--b))`;

// 원형 버튼 + 라벨 (원 테두리는 피그마 SVG 그대로 사용)
function FloatingButton({ href, icon, iconSize, iconOffset, label, labelGap, sx }) {
  return (
    <ButtonBase
      href={href}
      aria-label={label}
      sx={{ display: 'block', position: 'relative', width: s(64), borderRadius: s(32), ...sx }}
    >
      <Box component="img" src={asset('ic/floating-circle.svg')} alt="" sx={{ width: s(64), height: s(64) }} />
      <Box
        component="img"
        src={asset(icon)}
        alt=""
        sx={{ position: 'absolute', top: s(iconOffset), left: s(iconOffset), width: s(iconSize), height: s(iconSize) }}
      />
      <Typography
        className="label"
        component="span"
        sx={{
          mt: labelGap,
          textAlign: 'center',
          fontFamily: FONT_KO,
          fontSize: 12,
          lineHeight: '17px',
          color: COLORS.navy,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </Typography>
    </ButtonBase>
  );
}

// 화면 오른쪽 아래 고정 — 히어로 섹션을 벗어나면 나타난다 (768px 이하는 MobileBottomBar 사용)
export default function FloatingMenu() {
  const visible = useHeroPassed();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <Box
      component="aside"
      aria-label="빠른 메뉴"
      sx={{
        position: 'fixed',
        zIndex: 20,
        bottom: 40,
        display: { xs: 'none', tablet: 'flex' },
        flexDirection: 'column',
        alignItems: 'center',
        bgcolor: 'rgba(255, 255, 255, 0.42)',
        backdropFilter: 'blur(6px)',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transform: visible ? 'none' : 'translateY(16px)',
        transition: 'opacity .35s, transform .35s, visibility .35s',
        ...sizeSx,
      }}
    >
      <FloatingButton href="#footer" icon="ic/talk.svg" iconSize={36} iconOffset={14} label="톡 상담" labelGap="0px" />
      <FloatingButton
        href={RESERVATION_URL}
        icon="ic/camera.svg"
        iconSize={32}
        iconOffset={15}
        label="바로 예약"
        labelGap="-2px"
        sx={{ mt: s(21) }}
      />
      <ButtonBase
        onClick={scrollToTop}
        aria-label="맨 위로"
        sx={{ mt: s(30), borderRadius: '50%', transition: 'transform .2s', '&:hover': { transform: 'translateY(-3px)' } }}
      >
        <Box component="img" src={asset('ic/btn-up.svg')} alt="" sx={{ width: s(64), height: s(64) }} />
      </ButtonBase>
    </Box>
  );
}
