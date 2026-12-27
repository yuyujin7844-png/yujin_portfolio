import { Box, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import ProductCard from '../components/ui/ProductCard.jsx';
import { COLORS } from '../theme.js';
import { PRODUCTS } from '../data/content.js';
import { asset } from '../utils/asset.js';

// 1440 콘텐츠 기준 비율 (데스크톱에서 카드가 사진 위로 겹쳐지는 배치)
const W = 1440;
const pct = (v) => `${(v / W) * 100}%`;

// SOOTHING LINE — 배경 #F2F4F1, 티트리 사진 + 텍스트 + 상품 카드 3장
// 모바일은 사진 없이 텍스트(가운데) + 카드 가로 스크롤
export default function SoothingLineSection() {
  return (
    <Box
      component="section"
      id="line"
      sx={{
        mt: { xs: '100px', md: '160px', lg: '174px', xl: '248px' },
        bgcolor: COLORS.cream,
        pt: { xs: '166px', md: '100px', lg: '111px', xl: '158px' },
        pb: { xs: '136px', md: '100px', lg: '67px', xl: '96px' },
      }}
    >
      <Container>
        {/* 절대 배치 기준(콘텐츠 1440 영역) */}
        <Box
          sx={{
            position: 'relative',
            display: { xs: 'flex', lg: 'block' },
            flexDirection: 'column',
            gap: { xs: '55px', md: '32px' },
          }}
        >
          {/* 티트리 사진 608 × 815 */}
          <Box
            sx={{
              display: { xs: 'none', md: 'block' },
              position: 'relative',
              order: { xs: 2, lg: 0 },
              width: { md: '100%', lg: pct(608) },
              aspectRatio: { md: '16 / 9', lg: '608 / 815' },
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src={asset('img/tea-tree.webp')}
              alt="햇살 아래 티트리 잎 그림자"
              loading="lazy"
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(270deg, rgba(230,225,221,0.16) 0%, rgba(230,225,221,0) 100%)',
              }}
            />
          </Box>

          {/* 텍스트 (1920 기준 x 890, y 2621) */}
          <Box
            sx={{
              order: { xs: 1, lg: 0 },
              position: { lg: 'absolute' },
              top: { lg: 26, xl: 32 },
              left: { lg: pct(650) },
              textAlign: { xs: 'center', md: 'left' },
              lineHeight: 'normal',
            }}
          >
            <Typography component="h2" sx={{ fontSize: { xs: 20, md: 38, lg: 37, xl: 46 }, fontWeight: 500, color: COLORS.green, lineHeight: 'normal' }}>
              SOOTHING LINE
            </Typography>
            <Typography sx={{ mt: { xs: '15px', md: '10px', lg: '12px', xl: '15px' }, fontSize: { xs: 18, md: 22, lg: 21, xl: 26 }, fontWeight: 500, color: COLORS.sub, lineHeight: 'normal' }}>
              세 단계로 완성하는 티트리 진정 루틴.
            </Typography>
            <Typography sx={{ mt: { xs: '36px', md: '16px', lg: '13px', xl: '16px' }, fontSize: { xs: 12, md: 16 }, color: COLORS.body, letterSpacing: '0.03em', lineHeight: { xs: 1.5, md: '23px' } }}>
              호주 티트리 잎에서 얻은 오일을 중심으로, 피부를
              <br />
              진정시키는 데 필요한 성분만 담았습니다.
            </Typography>
          </Box>

          {/* 상품 카드 337 × 552, 간격 18 (1920 기준 x 634, y 2826) */}
          <Box
            sx={{
              order: 3,
              position: { lg: 'absolute' },
              top: { lg: 191, xl: 237 },
              left: { lg: pct(394) },
              width: { lg: pct(1047) },
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(3, 220.8px)', md: 'repeat(3, 1fr)' },
              // 모바일: 화면 끝까지 스크롤되고, 카드 3장이 다 들어가는 폭에서는 가운데 정렬
              justifyContent: { xs: 'safe center', md: 'normal' },
              gap: { xs: '10px', md: '12px', lg: '14px', xl: '18px' },
              mx: { xs: '-20px', md: 0 },
              px: { xs: '20px', md: 0 },
              scrollPaddingInline: '20px',
              overflowX: { xs: 'auto', md: 'visible' },
              scrollSnapType: { xs: 'x mandatory', md: 'none' },
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
              '& > *': { scrollSnapAlign: 'start' },
              // 스크롤 영역이 hover 그림자를 자르지 않도록 위아래 여백
              pt: { xs: '22px', md: 0 },
              pb: { xs: '32px', md: 0 },
              mb: { xs: '-32px', md: 0 },
            }}
          >
            {PRODUCTS.map((product) => (
              <ProductCard key={product.key} product={product} />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
