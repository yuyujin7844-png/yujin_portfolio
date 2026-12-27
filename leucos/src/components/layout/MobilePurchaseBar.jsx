import { useState } from 'react';
import { Box, Drawer, Typography, useMediaQuery } from '@mui/material';
import PurchaseButtons from '../ui/PurchaseButtons.jsx';
import QuantityStepper from '../ui/QuantityStepper.jsx';
import { COLORS } from '../../theme.js';
import { SET_PRODUCT, won } from '../../data/content.js';
import { DETAIL_PRODUCT } from '../../data/detail.js';

// 모바일 하단 고정 구매 바 (높이 93) — 바로구매를 누르면 수량 선택 시트가 올라온다
export default function MobilePurchaseBar({ quantity, onQuantityChange, onOrder }) {
  const [open, setOpen] = useState(false);
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('md'));

  const handleOrder = () => {
    setOpen(false);
    onOrder();
  };

  return (
    <>
      <Box
        sx={{
          display: { md: 'none' },
          position: 'fixed',
          insetInline: 0,
          bottom: 0,
          zIndex: 15,
          bgcolor: COLORS.white,
          boxShadow: '0 -2px 4.1px rgba(183, 183, 183, 0.2)',
          p: '22px 20px',
          pb: 'max(22px, env(safe-area-inset-bottom))',
        }}
      >
        <PurchaseButtons onCart={onOrder} onBuy={() => setOpen(true)} />
      </Box>

      <Drawer
        anchor="bottom"
        open={open && isMobile}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { 'aria-label': '수량 선택', sx: { borderRadius: '10px 10px 0 0', p: '22px 20px 28px' } } }}
      >
        <Box sx={{ width: 40, height: 4, borderRadius: 2, bgcolor: '#C4C4C4', mx: 'auto' }} />
        <Box sx={{ mt: '32px', p: '20px', bgcolor: COLORS.cream }}>
          <Typography sx={{ fontSize: 14, fontWeight: 500, color: COLORS.ink333, lineHeight: 'normal' }}>{DETAIL_PRODUCT.name}</Typography>
          <Box sx={{ mt: '24px', display: 'flex', justifyContent: 'flex-end' }}>
            <QuantityStepper compact value={quantity} onChange={onQuantityChange} />
          </Box>
        </Box>
        <Box sx={{ mt: '13px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: COLORS.ink333, fontWeight: 500 }}>
          <Box component="span" sx={{ fontSize: 14 }}>TOTAL</Box>
          <Box component="span" sx={{ fontSize: 16 }}>{won(SET_PRODUCT.price * quantity)}</Box>
        </Box>
        <PurchaseButtons onCart={handleOrder} onBuy={handleOrder} sx={{ mt: '36px' }} />
      </Drawer>
    </>
  );
}
