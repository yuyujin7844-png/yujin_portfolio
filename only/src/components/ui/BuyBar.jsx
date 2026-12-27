import { useState } from 'react';
import { Box, Button, ButtonBase } from '@mui/material';
import { COLORS } from '../../theme.js';
import { asset } from '../../utils/asset.js';

export const BUY_BAR_HEIGHT = 114;
export const BUY_NOTICE = '포트폴리오용 가상 브랜드라 실제로 구매되지 않아요.';

const square = {
  flexShrink: 0,
  width: { xs: 54, md: 50, lg: 56, xl: 70 },
  height: { xs: 54, md: 50, lg: 56, xl: 70 },
  border: '1px solid #888888',
  transition: 'background-color .3s',
  '&:hover, &.Mui-focusVisible, &[aria-pressed="true"]': { bgcolor: COLORS.border },
};

// 찜 · 장바구니 · 구매하기 — 웹: 제품 정보 아래 / 모바일: 화면 아래 고정
// mobileOnly: 모바일에서만 표시 (기프트 페이지)
export default function BuyBar({ label = '구매하기', quantity = 1, mobileOnly = false, onNotice }) {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
    onNotice(liked ? '관심 제품에서 뺐어요.' : '관심 제품에 담았어요.');
  };

  return (
    <Box
      sx={{
        boxSizing: 'border-box',
        position: { xs: 'fixed', md: 'static' },
        zIndex: 9,
        insetInline: 0,
        bottom: 0,
        height: { xs: BUY_BAR_HEIGHT, md: 'auto' },
        px: { xs: '20px', md: 0 },
        mt: { md: '24px', lg: '28px', xl: '49px' },
        bgcolor: { xs: '#F5F5F5', md: 'transparent' },
        borderTop: { xs: '0.6px solid #E7E7E7', md: 0 },
        display: { xs: 'flex', md: mobileOnly ? 'none' : 'flex' },
        alignItems: 'center',
        gap: { xs: '4px', md: '8px', xl: '10px' },
      }}
    >
      <ButtonBase aria-label="관심 제품" aria-pressed={liked} onClick={toggleLike} sx={square}>
        <Box component="img" src={asset('ic/m-heart.svg')} alt="" sx={{ display: { md: 'none' }, width: 20, height: 18.35 }} />
        <Box component="img" src={asset('ic/heart.svg')} alt="" sx={{ display: { xs: 'none', md: 'block' }, width: { md: 24, xl: 28 }, height: { md: 24, xl: 28 } }} />
      </ButtonBase>
      <ButtonBase aria-label="장바구니 담기" onClick={() => onNotice(`장바구니에 ${quantity}개 담았어요.`)} sx={square}>
        <Box component="img" src={asset('ic/m-bag.svg')} alt="" sx={{ display: { md: 'none' }, width: 19.7, height: 19.29 }} />
        <Box component="img" src={asset('ic/bag.svg')} alt="" sx={{ display: { xs: 'none', md: 'block' }, width: { md: 24, xl: 28 }, height: { md: 24, xl: 28 } }} />
      </ButtonBase>
      <Button
        onClick={() => onNotice(BUY_NOTICE)}
        sx={{ flex: 1, height: { xs: 54, md: 50, lg: 56, xl: 70 }, bgcolor: COLORS.ink, color: COLORS.buttonText, fontSize: { xs: 14, md: 16, lg: 17, xl: 20 }, '&:hover': { bgcolor: COLORS.step } }}
      >
        {label}
      </Button>
    </Box>
  );
}
