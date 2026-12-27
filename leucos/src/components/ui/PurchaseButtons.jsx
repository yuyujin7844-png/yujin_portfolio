import { Box, Button } from '@mui/material';
import { COLORS } from '../../theme.js';

// 장바구니 / 바로구매 버튼 한 쌍 (구매 영역·모바일 하단 바·시트에서 공통 사용)
export default function PurchaseButtons({ onCart, onBuy, sx }) {
  const base = {
    flex: 1,
    height: { xs: 49, md: 54, lg: 50, xl: 63 },
    p: 0,
    border: `1px solid ${COLORS.green}`,
    borderRadius: 0,
    fontSize: { xs: 14, md: 18, xl: 22 },
    fontWeight: 500,
  };
  return (
    <Box sx={{ display: 'flex', gap: { xs: '4px', md: '6px', lg: '5px', xl: '6px' }, ...sx }}>
      <Button onClick={onCart} sx={{ ...base, color: COLORS.ink333, '&:hover': { bgcolor: COLORS.cream } }}>
        장바구니
      </Button>
      <Button onClick={onBuy} sx={{ ...base, bgcolor: COLORS.green, color: '#EEEEEE', '&:hover': { bgcolor: COLORS.forest } }}>
        바로구매
      </Button>
    </Box>
  );
}
