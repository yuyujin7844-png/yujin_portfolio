import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CroppedImage from './CroppedImage.jsx';
import LikeButton from './LikeButton.jsx';
import { COLORS } from '../../theme.js';
import { won } from '../../data/content.js';
import { asset } from '../../utils/asset.js';

// 수딩 라인 상품 카드 — 337 × 552 (이미지 337 × 448 + 텍스트 영역)
// 모바일은 220.8 × 361.7, 테두리 없음
export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(Boolean(product.liked));

  return (
    <Box
      component="article"
      sx={{
        position: 'relative',
        bgcolor: COLORS.white,
        border: { xs: 0, md: `0.6px solid ${COLORS.line}` },
        transition: 'box-shadow .3s, transform .3s',
        '&:hover': { boxShadow: '0 10px 24px rgba(36, 54, 44, 0.12)', transform: 'translateY(-4px)' },
      }}
    >
      <CroppedImage
        src={asset(product.image)}
        alt={`${product.nameKo} ${product.volume}`}
        crop={product.crop}
        frameW={337}
        frameH={448}
        sx={{ aspectRatio: '337 / 448' }}
      />
      <LikeButton
        liked={liked}
        onToggle={() => setLiked((v) => !v)}
        label={product.nameKo}
        size={{ xs: 22.28, md: 34, lg: 27, xl: 34 }}
        sx={{ top: { xs: 15, md: 23, lg: 18, xl: 23 }, right: { xs: 10, md: 21, lg: 17, xl: 21 } }}
      />

      <Box sx={{ px: { xs: '12px', md: '18px', lg: '14px', xl: '18px' }, pt: { xs: '12px', md: '18px', lg: '14px', xl: '18px' }, pb: { xs: '6px', md: '15px', lg: '12px', xl: '15px' }, lineHeight: 'normal' }}>
        <Typography component="h3" sx={{ fontSize: { xs: 14, md: 16, xl: 18 }, fontWeight: 500, color: COLORS.text, lineHeight: 'normal' }}>
          {product.name}
        </Typography>
        <Box sx={{ mt: { xs: '1px', md: '5px', lg: '4px', xl: '5px' }, display: 'flex', gap: { xs: '8px', md: '10px', lg: '8px', xl: '10px' }, fontSize: { xs: 12, md: 14, lg: 12, xl: 14 }, color: product.volumeColor ?? COLORS.textSub }}>
          <span>{product.nameKo}</span>
          <span>{product.volume}</span>
        </Box>
        <Typography sx={{ mt: { xs: '-1px', md: '4px', lg: '3px', xl: '4px' }, textAlign: 'right', fontSize: { xs: 16, md: 18, lg: 16, xl: 20 }, fontWeight: 500, color: COLORS.red, lineHeight: 'normal' }}>
          {won(product.price)}
        </Typography>
      </Box>
    </Box>
  );
}
