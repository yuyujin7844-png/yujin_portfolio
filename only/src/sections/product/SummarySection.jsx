import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import BuyBar from '../../components/ui/BuyBar.jsx';
import Gallery from '../../components/product/Gallery.jsx';
import QuantityBox from '../../components/product/QuantityBox.jsx';
import { COLORS, JOST } from '../../theme.js';
import { PRODUCT, won } from '../../data/product.js';
import { asset } from '../../utils/asset.js';

const ROWS = [
  { label: '판매가', value: won(PRODUCT.price), big: true },
  { label: '포인트', value: PRODUCT.point },
  { label: '배송비', value: PRODUCT.shipping, note: PRODUCT.shippingNote },
];

// 제품 사진 + 이름·가격·수량·구매 버튼 (모바일은 수량 없이 구매 바가 화면 아래에 고정)
export default function SummarySection({ onNotice }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <Box component="section" id="top" sx={{ bgcolor: '#FDFDFD', pt: { md: '40px', lg: '48px', xl: '131px' }, pb: { xs: '62px', md: '56px', lg: '72px', xl: '128px' }, borderBottom: { xs: '7px solid #F4F4F4', md: 0 } }}>
      <Container sx={{ display: { md: 'grid' }, gridTemplateColumns: { md: 'minmax(0, 320fr) minmax(0, 337fr)', lg: 'minmax(0, 558fr) minmax(0, 510fr)', xl: '698px 635px' }, justifyContent: 'space-between', columnGap: { md: '32px', lg: 'clamp(48px, 7vw, 92px)', xl: '40px' }, alignItems: 'start' }}>
        <Gallery />

        <Box sx={{ pt: { xs: '22px', md: 0, lg: '8px', xl: '21px' } }}>
          <Typography sx={{ fontSize: { xs: 12, lg: 13, xl: 14 }, color: COLORS.title, lineHeight: { xs: '14px', md: '17px' } }}>{PRODUCT.label}</Typography>
          <Typography component="h1" sx={{ mt: { xs: '6px', md: '2px' }, fontSize: { xs: 22, md: 26, lg: 28, xl: 34 }, color: COLORS.ink, lineHeight: { xs: '26px', md: '32px', lg: '34px', xl: '41px' } }}>
            {PRODUCT.en}
          </Typography>
          <Box sx={{ mt: { xs: '2px', md: '4px' }, display: 'flex', alignItems: 'baseline', gap: { xs: '12px', xl: '16px' } }}>
            <Typography sx={{ fontSize: { xs: 18, xl: 22 }, color: COLORS.ink, lineHeight: { xs: '21px', xl: '26px' } }}>{PRODUCT.ko}</Typography>
            <Typography sx={{ fontSize: { xs: 14, xl: 16 }, color: COLORS.title }}>{PRODUCT.size}</Typography>
          </Box>

          <Box sx={{ mt: { xs: '18px', md: '18px', xl: '28px' }, display: 'flex', alignItems: 'center', height: { xs: 18, md: 22, xl: 24 }, fontSize: { xs: 12, md: 14, xl: 16 }, color: '#666666' }}>
            <Box component="img" src={asset('ic/m-star.svg')} alt="별점" sx={{ display: { md: 'none' }, width: 16, height: 16, mr: '4px' }} />
            <Box component="img" src={asset('ic/star.svg')} alt="별점" sx={{ display: { xs: 'none', md: 'block' }, width: 20, height: 20 }} />
            <Box component="span" sx={{ fontFamily: { md: JOST } }}>({PRODUCT.rating})</Box>
            <Box sx={{ display: { xs: 'none', md: 'block' }, width: '1px', height: 10, bgcolor: '#666666', mx: '8px' }} />
            <Box component="span" sx={{ ml: { xs: '12px', md: 0 } }}>리뷰 {PRODUCT.reviews}</Box>
          </Box>

          <Box component="dl" sx={{ m: 0, mt: { xs: '18px', md: '18px', xl: '26px' }, mx: { xs: '-20px', md: 0 }, px: { xs: '20px', md: 0 }, pt: { xs: '17px', md: '20px', xl: '26px' }, borderTop: '1px solid rgba(118, 118, 118, 0.3)', display: 'grid', rowGap: { xs: '10px', md: '11px', xl: '17px' }, fontSize: { xs: 16, xl: 18 }, lineHeight: { xs: '19px', md: '22px' } }}>
            {ROWS.map((row) => (
              <Box key={row.label} sx={{ display: 'flex', alignItems: 'baseline' }}>
                <Box component="dt" sx={{ flexShrink: 0, width: { xs: 77, md: 68, xl: 77 }, color: COLORS.price }}>
                  {row.label}
                </Box>
                <Box component="dd" sx={{ m: 0, color: COLORS.title, fontSize: row.big ? { md: 18, xl: 22 } : 'inherit' }}>
                  <Box component="span" sx={{ whiteSpace: 'nowrap' }}>{row.value}</Box>
                  {row.note && (
                    <Box component="span" sx={{ ml: '10px', fontSize: { xs: 14, xl: 18 }, whiteSpace: 'nowrap', display: 'inline-block' }}>
                      {row.note}
                    </Box>
                  )}
                </Box>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <QuantityBox quantity={quantity} onChange={setQuantity} />
            <Box sx={{ mt: { md: '24px', lg: '28px', xl: '49px' }, display: 'flex', justifyContent: 'space-between', fontSize: { md: 18, xl: 22 }, lineHeight: { md: '22px', xl: '26px' }, color: '#000000' }}>
              <span>상품금액 합계</span>
              <Box component="strong" aria-live="polite" sx={{ fontWeight: 500, mr: { xl: '8px' } }}>
                {won(PRODUCT.price * quantity)}
              </Box>
            </Box>
          </Box>
          <BuyBar quantity={quantity} onNotice={onNotice} />
        </Box>
      </Container>
    </Box>
  );
}
