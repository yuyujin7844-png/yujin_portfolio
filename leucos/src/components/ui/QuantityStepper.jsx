import { Box, ButtonBase } from '@mui/material';
import { COLORS } from '../../theme.js';
import { asset } from '../../utils/asset.js';

const MAX = 99;

// 수량 조절 (웹 132 × 40 / 모바일 시트 92 × 28)
export default function QuantityStepper({ value, onChange, compact = false }) {
  const size = compact ? 28 : 40;
  const icon = compact ? 15.4 : 22;
  const buttonSx = {
    width: size,
    height: '100%',
    flexShrink: 0,
    '&.Mui-focusVisible': { outline: `2px solid ${COLORS.green}` },
    '&.Mui-disabled': { opacity: 0.4 },
  };

  return (
    <Box
      role="group"
      aria-label="수량"
      sx={{
        display: 'flex',
        width: compact ? 92 : 132,
        height: size,
        flexShrink: 0,
        bgcolor: '#FDFDFD',
        border: `1px solid ${COLORS.stepper}`,
      }}
    >
      <ButtonBase aria-label="수량 줄이기" disabled={value <= 1} onClick={() => onChange(value - 1)} sx={buttonSx}>
        <Box component="img" src={asset('ic/detail-ic-minus.svg')} alt="" width={16.7046} height={2.53677} sx={{ width: icon * 0.76, height: 'auto' }} />
      </ButtonBase>
      <Box
        aria-live="polite"
        sx={{
          flex: 1,
          display: 'grid',
          placeItems: 'center',
          borderInline: `1px solid ${COLORS.stepper}`,
          fontSize: compact ? 14 : 20,
          fontWeight: 600,
          color: '#595959',
        }}
      >
        {value}
      </Box>
      <ButtonBase aria-label="수량 늘리기" disabled={value >= MAX} onClick={() => onChange(value + 1)} sx={buttonSx}>
        <Box component="img" src={asset('ic/detail-ic-plus.svg')} alt="" width={22} height={22} sx={{ width: icon, height: icon }} />
      </ButtonBase>
    </Box>
  );
}
