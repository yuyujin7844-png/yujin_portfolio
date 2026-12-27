import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import PurchaseButtons from '../../components/ui/PurchaseButtons.jsx';
import QuantityStepper from '../../components/ui/QuantityStepper.jsx';
import Gallery from './Gallery.jsx';
import { COLORS } from '../../theme.js';
import { SET_PRODUCT, won } from '../../data/content.js';
import { DETAIL_PRODUCT } from '../../data/detail.js';
import { asset } from '../../utils/asset.js';

function InfoRow({ label, children, sx }) {
  return (
    <Box sx={{ display: 'flex', fontSize: { xs: 14, md: 16, xl: 18 }, color: COLORS.ink333, lineHeight: 'normal', ...sx }}>
      <Box component="dt" sx={{ width: { xs: 51, md: 64, lg: 58, xl: 72 }, flexShrink: 0, fontSize: { xs: 14, md: 15, lg: 14, xl: 16 } }}>
        {label}
      </Box>
      <Box component="dd" sx={{ m: 0 }}>{children}</Box>
    </Box>
  );
}

// 구매 영역 — 갤러리(805) + 상품 정보(567). 모바일은 세로로 쌓고 수량·버튼은 하단 바로 이동
export default function PurchaseSection({ quantity, onQuantityChange, onOrder }) {
  const total = won(SET_PRODUCT.price * quantity);

  return (
    <Box component="section" id="top" sx={{ pt: { xs: '69px', md: '130px', lg: '153px', xl: '206px' } }}>
      <Container
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))', lg: 'minmax(0, 805fr) minmax(0, 567fr)' },
          columnGap: { md: '32px', lg: 'min(55px, 4.4vw)', xl: 'min(68px, 3.6vw)' },
          alignItems: 'start',
        }}
      >
        <Gallery />

        <Box sx={{ pt: { xs: '37px', md: 0, lg: '4px', xl: '5px' } }}>
          <Typography component="h1" sx={{ fontSize: { xs: 20, md: 24, lg: 26, xl: 'clamp(26px, 1.9vw, 32px)' }, fontWeight: 500, color: COLORS.ink333, lineHeight: 'normal' }}>
            {DETAIL_PRODUCT.name}
          </Typography>
          <Typography sx={{ mt: { xs: '6px', lg: '3px', xl: '4px' }, fontSize: { xs: 14, md: 15, lg: 16, xl: 'clamp(16px, 1.2vw, 20px)' }, color: COLORS.gray585, lineHeight: 'normal' }}>
            {DETAIL_PRODUCT.composition}
          </Typography>

          {/* 별점 · 리뷰 수 */}
          <Box
            sx={{
              mt: { xs: '7px', lg: '10px', xl: '12px' },
              height: { xs: 22, md: 30, lg: 24, xl: 30 },
              display: 'flex',
              alignItems: 'center',
              fontSize: { xs: 12, md: 16, lg: 13, xl: 16 },
              color: COLORS.review,
            }}
          >
            <Box component="img" src={asset('ic/detail-star.svg')} alt="별점" width={24.3802} height={23.2857} sx={{ width: { xs: 16.8, md: 24.38, lg: 19.5, xl: 24.38 }, height: 'auto' }} />
            <Box component="span" sx={{ ml: { xs: '4px', md: '5px' } }}>({DETAIL_PRODUCT.rating})</Box>
            <Box sx={{ width: '1px', height: { xs: 12, md: 14, lg: 11, xl: 14 }, mx: { xs: '7px', md: '10px', lg: '8px', xl: '10px' }, bgcolor: COLORS.review }} />
            <span>리뷰 {DETAIL_PRODUCT.reviewCount.toLocaleString('ko-KR')}</span>
          </Box>

          <Box
            component="dl"
            sx={{
              m: 0,
              mt: { xs: '19px', lg: '14px', xl: '17px' },
              pt: { xs: '18px', md: '24px', lg: '33px', xl: '41px' },
              borderTop: '1px solid rgba(123, 132, 126, 0.42)',
            }}
          >
            <InfoRow label="판매가">
              <Box component="del" sx={{ display: 'block', fontSize: { xs: 14, md: 16, lg: 13, xl: 16 }, color: COLORS.review }}>
                {won(SET_PRODUCT.originalPrice)}
              </Box>
              <Box sx={{ mt: { xs: '6px', md: '5px', lg: '4px', xl: '5px' }, display: 'flex', alignItems: 'center', gap: { xs: '15px', md: '18px', lg: '14px', xl: '18px' }, fontWeight: 500 }}>
                <Box component="span" sx={{ fontSize: { xs: 16, md: 21, lg: 17, xl: 21 }, color: COLORS.sale }}>{DETAIL_PRODUCT.discount}%</Box>
                <Box component="span" sx={{ fontSize: { xs: 18, md: 24, lg: 19, xl: 24 } }}>{won(SET_PRODUCT.price)}</Box>
              </Box>
            </InfoRow>
            <InfoRow label="배송비" sx={{ mt: { xs: '19px', lg: '20px', xl: '25px' } }}>{DETAIL_PRODUCT.shipping}</InfoRow>
            <InfoRow label="적립금" sx={{ mt: { xs: '20px', lg: '18px', xl: '23px' } }}>{DETAIL_PRODUCT.point}</InfoRow>
          </Box>

          {/* 선택 제품 · 합계 · 버튼 — 모바일은 MobilePurchaseBar가 대신한다 */}
          <Box sx={{ display: { xs: 'none', md: 'block' }, color: COLORS.ink333, fontWeight: 500 }}>
            <Box sx={{ mt: { md: '28px', lg: '32px', xl: '40px' }, p: { md: '17px 20px', lg: '14px 16px', xl: '17px 20px' }, bgcolor: COLORS.cream }}>
              <Typography sx={{ fontSize: { md: 17, lg: 16, xl: 20 }, fontWeight: 500, lineHeight: 'normal' }}>{DETAIL_PRODUCT.name}</Typography>
              <Box sx={{ mt: { md: '23px', lg: '18px', xl: '23px' }, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <QuantityStepper value={quantity} onChange={onQuantityChange} />
                <Box component="span" sx={{ fontSize: { md: 18, lg: 16, xl: 20 }, lineHeight: 'normal' }}>{total}</Box>
              </Box>
            </Box>
            <Box sx={{ mt: { md: '24px', lg: '27px', xl: '34px' }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', lineHeight: { md: '29px', lg: '23px', xl: '29px' } }}>
              <Box component="span" sx={{ fontSize: { md: 20, lg: 16, xl: 20 } }}>TOTAL</Box>
              <Box component="span" sx={{ fontSize: { md: 24, lg: 19, xl: 24 } }}>{total}</Box>
            </Box>
            <PurchaseButtons onCart={onOrder} onBuy={onOrder} sx={{ mt: { md: '28px', lg: '42px', xl: '52px' } }} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
