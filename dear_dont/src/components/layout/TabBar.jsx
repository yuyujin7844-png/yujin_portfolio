import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import { COLORS, FRAME_MAX, TAB_BAR_HEIGHT } from '../../theme.js';
import { TABS } from '../../data/site.js';
import { asset, pageUrl } from '../../utils/asset.js';
import useNotice from '../../hooks/useNotice.js';

const BG = { position: 'absolute', top: -6, height: 120, maxWidth: 'none' };

export default function TabBar() {
  const notice = useNotice();

  return (
    <Box
      component="nav"
      aria-label="하단 메뉴"
      sx={{
        position: 'fixed',
        zIndex: 'appBar',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: FRAME_MAX,
        height: TAB_BAR_HEIGHT,
        overflowX: 'clip',
        pointerEvents: 'none', // 둥근 부분 옆 빈 곳은 뒤쪽 내용을 누를 수 있게
      }}
    >
      {/* 배경 SVG를 그냥 늘리면 가운데 원이 찌그러진다 → 양옆 평평한 부분만 늘리고, 원은 원래 크기로 겹친다 */}
      <Box
        component="img"
        src={asset('ic/tab-bg.svg')}
        alt=""
        sx={{ ...BG, left: -4, width: 'calc(100% + 8px)', clipPath: 'polygon(0 0, calc(50% - 63.5px) 0, calc(50% - 63.5px) 100%, calc(50% + 63.5px) 100%, calc(50% + 63.5px) 0, 100% 0, 100% 100%, 0 100%)' }}
      />
      <Box component="img" src={asset('ic/tab-bg.svg')} alt="" sx={{ ...BG, left: 'calc(50% - 184px)', width: 368, clipPath: 'inset(0 120px)' }} />

      {TABS.map(({ label, src, page, left, iconCenter, width, height }) => (
        <ButtonBase
          key={label}
          {...(page === undefined ? { onClick: notice } : { component: 'a', href: pageUrl(page) })}
          sx={{
            position: 'absolute',
            left,
            transform: 'translateX(-50%)',
            top: label === 'Order' ? 14 : 44,
            bottom: 4,
            width: label === 'Order' ? 74 : 60,
            borderRadius: '8px',
            pointerEvents: 'auto',
          }}
        >
          <Box
            component="img"
            src={asset(src)}
            alt=""
            sx={{ position: 'absolute', top: iconCenter - height / 2 - (label === 'Order' ? 14 : 44), width, height }}
          />
          <Box
            component="span"
            sx={{
              position: 'absolute',
              bottom: 7,
              fontSize: 11,
              lineHeight: '13px',
              fontWeight: label === 'Home' ? 500 : 400,
              color: label === 'Home' ? COLORS.brown : COLORS.navOff,
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </Box>
        </ButtonBase>
      ))}
    </Box>
  );
}
