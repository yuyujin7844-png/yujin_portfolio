import { Box, ButtonBase, Typography } from '@mui/material';
import { COLORS, JOST } from '../../theme.js';
import { PRODUCT, won } from '../../data/product.js';

const MAX = 99;
const step = { width: 35, height: 35, bgcolor: '#EEEEEE', border: '1px solid #D9D9D9', fontSize: 20, color: '#333333', '&.Mui-disabled': { color: '#AAAAAA' }, '&.Mui-focusVisible': { borderColor: COLORS.ink } };

// 수량 선택 상자 (웹 632 × 133)
export default function QuantityBox({ quantity, onChange }) {
  return (
    <Box sx={{ boxSizing: 'border-box', mt: { md: '28px', lg: '32px', xl: '53px' }, height: { md: 116, xl: 133 }, bgcolor: COLORS.panel, px: { md: '14px', xl: '20px' }, pt: '10px', color: '#333333' }}>
      <Typography sx={{ fontFamily: JOST, fontSize: { md: 16, xl: 18 }, lineHeight: { md: '23px', xl: '26px' } }}>{PRODUCT.en}</Typography>
      <Typography sx={{ fontSize: { md: 15, lg: 16, xl: 17 }, lineHeight: '20px' }}>{PRODUCT.ko}</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', mt: { md: '-10px', xl: 0 } }}>
        <Box role="group" aria-label="수량" sx={{ display: 'flex', alignItems: 'center' }}>
          <ButtonBase aria-label="수량 줄이기" disabled={quantity === 1} onClick={() => onChange(quantity - 1)} sx={step}>
            -
          </ButtonBase>
          <Box aria-live="polite" sx={{ width: 60, height: 37, bgcolor: COLORS.page, border: '1px solid #D9D9D9', display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 500 }}>
            {quantity}
          </Box>
          <ButtonBase aria-label="수량 늘리기" disabled={quantity === MAX} onClick={() => onChange(quantity + 1)} sx={step}>
            +
          </ButtonBase>
        </Box>
        <Typography sx={{ mt: { md: '5px', xl: '8px' }, fontSize: 16, lineHeight: '19px' }}>{won(PRODUCT.price * quantity)}</Typography>
      </Box>
    </Box>
  );
}
