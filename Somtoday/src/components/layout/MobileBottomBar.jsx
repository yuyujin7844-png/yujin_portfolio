import { Box, Button, ButtonBase, Typography } from '@mui/material';
import { BOTTOM_BAR_HEIGHT, COLORS, FONT_KO } from '../../theme.js';
import useHeroPassed from '../../hooks/useHeroPassed.js';
import { asset, RESERVATION_URL } from '../../utils/asset.js';

// 모바일(768px 이하) 하단 고정 바 — 톡 상담 + 예약 하기, 히어로를 벗어나면 그 위에 맨 위로 버튼
export default function MobileBottomBar() {
  const heroPassed = useHeroPassed();

  return (
    <Box
      component="aside"
      aria-label="빠른 예약"
      sx={{
        display: { xs: 'flex', tablet: 'none' },
        gap: '6px',
        position: 'fixed',
        zIndex: 20,
        left: 0,
        right: 0,
        bottom: 0,
        height: BOTTOM_BAR_HEIGHT,
        pt: '28px',
        px: '20px',
        borderRadius: '10px 10px 0 0',
        bgcolor: 'rgba(253, 255, 255, 0.8)',
        backdropFilter: 'blur(6px)',
        boxShadow: '0 -3px 4px rgba(212, 212, 212, 0.21)',
      }}
    >
      <ButtonBase
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="맨 위로"
        sx={{
          position: 'absolute',
          right: 14,
          bottom: 'calc(100% + 12px)',
          borderRadius: '50%',
          opacity: heroPassed ? 1 : 0,
          visibility: heroPassed ? 'visible' : 'hidden',
          transition: 'opacity .3s, visibility .3s',
        }}
      >
        <Box component="img" src={asset('ic/btn-up.svg')} alt="" width={32} height={32} />
      </ButtonBase>

      <ButtonBase
        href="#footer"
        sx={{
          flex: 'none',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          width: 56,
          height: 56,
          pt: '7px',
          border: `1px solid ${COLORS.ink}`,
          borderRadius: '4px',
        }}
      >
        <Box component="img" src={asset('ic/talk.svg')} alt="" width={28} height={28} />
        <Typography component="span" sx={{ fontFamily: FONT_KO, fontSize: 12, lineHeight: '17px', color: COLORS.talkLabel }}>
          톡 상담
        </Typography>
      </ButtonBase>
      <Button
        href={RESERVATION_URL}
        variant="contained"
        sx={{ flex: 1, height: 56, borderRadius: '4px', fontSize: 16, color: COLORS.bg, '&:hover': { bgcolor: COLORS.deep } }}
      >
        예약 하기
      </Button>
    </Box>
  );
}
