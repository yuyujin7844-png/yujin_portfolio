import { Box, ButtonBase, Typography } from '@mui/material';
import { COLORS, JOST } from '../../theme.js';
import { asset, pageUrl } from '../../utils/asset.js';

// 제품 카드 — 카드 전체를 누를 수 있다 (제품 페이지가 없으면 준비 중 안내)
// wide: 제품 페이지의 넓은 카드 (사진 영역 468 × 404)
export default function ProductCard({ product, wide = false, onNotice }) {
  const link = product.page ? { href: pageUrl(product.page) } : { onClick: () => onNotice('준비 중인 제품이에요.') };

  return (
    <Box
      component="li"
      sx={{
        position: 'relative',
        scrollSnapAlign: 'start',
        textAlign: 'center',
        border: `1px solid ${COLORS.border}`,
        pb: { xs: '10px', md: '16px', lg: '20px', xl: '29px' },
        overflow: 'hidden',
        '&:hover img': { transform: 'scale(1.03)' },
        '&:focus-within': { borderColor: COLORS.desc },
      }}
    >
      <Box sx={{ bgcolor: COLORS.ivory, aspectRatio: { xs: '353.6 / 404', md: wide ? '468 / 404' : '353.6 / 404' }, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <Box component="img" src={asset(`img/can-${product.key}.webp`)} alt="" loading="lazy" draggable={false} sx={{ flexShrink: 0, width: { xs: '96.6%', md: wide ? '73%' : '96.6%' }, height: 'auto', aspectRatio: '4 / 5', transition: 'transform .5s' }} />
      </Box>
      <Typography component="h3" sx={{ mt: { xs: '20px', md: '16px', lg: '22px', xl: '32px' }, fontFamily: JOST, fontSize: { xs: 14, md: 15, lg: 16, xl: 17 }, color: COLORS.ink, lineHeight: { xs: '20px', md: '24px' } }}>
        <ButtonBase disableRipple {...link} sx={{ font: 'inherit', color: 'inherit', position: 'static', '&::after': { content: '""', position: 'absolute', inset: 0 } }}>
          {product.en}
        </ButtonBase>
      </Typography>
      <Typography sx={{ mt: { xs: '5px', md: '3px', xl: '5px' }, fontSize: { xs: 12, md: 14, lg: 15, xl: 16 }, color: COLORS.ink, lineHeight: { xs: '15px', md: '19px' } }}>{product.ko}</Typography>
    </Box>
  );
}
