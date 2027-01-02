import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import InsetIcon from '../components/ui/InsetIcon.jsx';
import { COLORS, PAGE_PX } from '../theme.js';
import { ORDER_TYPES } from '../data/home.js';
import { asset } from '../utils/asset.js';
import useNotice from '../hooks/useNotice.js';

export default function HeroSection() {
  const notice = useNotice();

  return (
    <Box component="section" aria-label="주문하기">
      <Box sx={{ position: 'relative', aspectRatio: '360 / 482' }}>
        <Box component="img" src={asset('img/hero.webp')} alt="바닷가 모래 위에 놓인 파란 도넛과 음료" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <Box aria-hidden sx={{ position: 'absolute', insetInline: 0, bottom: 0, height: 86, background: 'linear-gradient(rgba(157, 145, 137, 0), #9D9189)' }} />
        <Typography
          aria-hidden
          sx={{
            position: 'absolute',
            bottom: 46,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 49,
            borderRadius: '48px',
            bgcolor: 'rgba(182, 170, 165, 0.65)',
            boxShadow: '2px 2.5px 3px 0.5px rgba(0, 0, 0, 0.27)',
            fontSize: 14,
            fontWeight: 500,
            lineHeight: '20px',
            color: '#FAFAFA',
            textAlign: 'center',
          }}
        >
          <b>1</b> / 5
        </Typography>
      </Box>
      <Box
        sx={{
          position: 'relative',
          mx: PAGE_PX,
          mt: '-24px',
          height: 123,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          borderRadius: '6px',
          bgcolor: COLORS.card,
          boxShadow: '0 0 8px 0.5px rgba(0, 0, 0, 0.14)',
        }}
      >
        {ORDER_TYPES.map(({ label, size, parts }) => (
          <ButtonBase key={label} onClick={notice} sx={{ position: 'relative', borderRadius: '6px' }}>
            <InsetIcon width={size} parts={parts} sx={{ position: 'absolute', top: 48 - size / 2 }} />
            <Typography component="span" sx={{ position: 'absolute', top: 80, fontSize: 16, fontWeight: 500, lineHeight: '19px', color: COLORS.brown, whiteSpace: 'nowrap' }}>
              {label}
            </Typography>
          </ButtonBase>
        ))}
      </Box>
    </Box>
  );
}
