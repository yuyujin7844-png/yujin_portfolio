import { Box, Button, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import CroppedImage from '../../components/ui/CroppedImage.jsx';
import { COLORS, SECTION_TITLE_SIZE } from '../../theme.js';
import { CARE_PRODUCTS } from '../../data/detail.js';
import { asset, pageUrl } from '../../utils/asset.js';

function CareCard({ product }) {
  return (
    <Box component="article" sx={{ display: 'flex', flexShrink: 0, scrollSnapAlign: 'start' }}>
      {/* 아치형 이미지 307 × 376 (모바일 213 × 260) */}
      <CroppedImage
        src={asset(product.image)}
        alt={product.type}
        crop={product.crop}
        frameW={307}
        frameH={375.92}
        sx={{
          flexShrink: 0,
          width: { xs: 213, md: 'min(307px, 20.2vw)', lg: 'min(247px, 19.9vw)', xl: 'min(307px, 20.2vw)' },
          aspectRatio: '307 / 375.92',
          borderRadius: '50% 50% 0 0 / 40.83% 40.83% 0 0',
        }}
      />
      <Box
        sx={{
          flex: 1,
          minWidth: { xs: 212, md: 0 },
          pl: { xs: '12px', md: 0 },
          pr: { lg: 'min(19px, 1.5vw)', xl: 'min(24px, 1.2vw)' },
          alignSelf: { xs: 'flex-end', md: 'center' },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          letterSpacing: { md: '0.03em' },
        }}
      >
        <Typography component="h3" sx={{ fontSize: { xs: 20, md: 'clamp(18px, 1.84vw, 28px)', lg: 22, xl: 'clamp(18px, 1.84vw, 28px)' }, fontWeight: 500, letterSpacing: '0.03em', color: COLORS.green, lineHeight: 'normal' }}>
          {product.name}
        </Typography>
        <Typography sx={{ mt: { xs: '4px', md: '2px' }, fontSize: { xs: 16, md: 'clamp(14px, 1.32vw, 20px)', lg: 16, xl: 'clamp(14px, 1.32vw, 20px)' }, letterSpacing: '0.03em', color: '#000000', lineHeight: 'normal' }}>
          {product.type}
        </Typography>
        {/* 가로 라인(18 × 1)을 세워서 사용 */}
        <Box sx={{ my: { xs: '10px', md: 'min(14px, 0.9vw)', lg: '11px', xl: 'min(14px, 0.9vw)' }, height: { xs: 14, md: 18, lg: 14, xl: 18 }, display: 'grid', placeItems: 'center' }}>
          <Box component="img" src={asset('ic/detail-divider.svg')} alt="" width={18} height={1} sx={{ width: { xs: 14, md: 18, lg: 14, xl: 18 }, height: '1px', transform: 'rotate(-90deg)' }} />
        </Box>
        <Typography sx={{ fontSize: { xs: 16, md: 'clamp(14px, 1.32vw, 20px)', lg: 16, xl: 'clamp(14px, 1.32vw, 20px)' }, letterSpacing: 'inherit', color: COLORS.ink333, lineHeight: 1.45, whiteSpace: 'pre' }}>
          {product.desc}
        </Typography>
        <Box
          sx={{
            mt: { xs: '4px', md: '8px', lg: '6px', xl: '8px' },
            display: 'flex',
            gap: '8px',
            fontSize: { xs: 12, md: 'clamp(11px, 1.05vw, 16px)', lg: 13, xl: 'clamp(11px, 1.05vw, 16px)' },
            fontWeight: 500,
            letterSpacing: { md: 0, lg: '0.03em' },
            color: { xs: COLORS.tagMobile, md: COLORS.tag },
            lineHeight: 1.5,
          }}
        >
          {product.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </Box>
        <Button
          href={`${pageUrl()}#line`}
          aria-label={`${product.name} 제품 보러가기`}
          sx={{
            mt: { xs: '36px', md: 'clamp(16px, 3.1vw, 48px)', lg: 'min(38px, 2.6vw)', xl: 'clamp(16px, 3.1vw, 48px)' },
            width: { xs: 173.5, md: 'clamp(150px, 15vw, 227px)', lg: 182, xl: 'clamp(150px, 15vw, 227px)' },
            height: { xs: 40.77, md: 'clamp(38px, 3.1vw, 47px)', lg: 38, xl: 'clamp(38px, 3.1vw, 47px)' },
            p: 0,
            borderRadius: 0,
            bgcolor: COLORS.black,
            color: '#EEEEEE',
            fontSize: { xs: 14, lg: 15, xl: 'clamp(15px, 1.2vw, 18px)' },
            fontWeight: 400,
            letterSpacing: '0.03em',
            '&:hover': { bgcolor: COLORS.green, color: COLORS.white },
          }}
        >
          제품 보러가기
        </Button>
      </Box>
    </Box>
  );
}

// SOOTHING CARE — 왼쪽 사진(662 × 1278) + 오른쪽 제품 3개. 모바일은 사진 없이 가로 스크롤
export default function CareSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '154px', md: '160px', lg: '202px', xl: '289px' } }}>
      <Container>
        <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Typography component="h2" sx={{ fontSize: SECTION_TITLE_SIZE, fontWeight: 500, color: COLORS.greenDeep, lineHeight: 'normal' }}>
            SOOTHING CARE
          </Typography>
          <Typography sx={{ mt: { xs: '22px', md: '16px', lg: '13px', xl: '16px' }, fontSize: { xs: 'min(14px, 3.9vw)', md: 17, lg: 18, xl: 22 }, color: COLORS.gray585, lineHeight: 'normal' }}>
            레우코스의 수분진정케어 제품으로 빠르게 수분은 채우고{' '}
            <Box component="br" sx={{ display: { md: 'none' } }} />
            트러블을 진정시켜보세요.
          </Typography>
        </Box>

        <Box sx={{ mt: { xs: '134px', md: '40px', lg: '53px', xl: '66px' }, display: 'flex' }}>
          <Box
            sx={{
              display: { xs: 'none', md: 'block' },
              position: 'relative',
              flexShrink: 0,
              width: { md: '38%', lg: '45.97%' },
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src={asset('img/tea-tree.webp')}
              alt="햇살 아래 티트리 잎 그림자"
              loading="lazy"
              sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '9% 50%' }}
            />
            {/* 아래에서 위로 읽는 세로 문구 */}
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                right: { md: 'min(34px, 1.8vw)', lg: 'min(27px, 2.2vw)', xl: 'min(34px, 1.8vw)' },
                bottom: { md: 'min(50px, 2.6vw)', lg: 'min(40px, 3.2vw)', xl: 'min(50px, 2.6vw)' },
                display: 'flex',
                alignItems: 'center',
                writingMode: 'vertical-rl',
                transform: 'rotate(180deg)',
                opacity: 0.45,
                lineHeight: 'normal',
                whiteSpace: 'nowrap',
              }}
            >
              <Box component="span" sx={{ fontSize: { md: 'min(65px, 3.4vw)', lg: 'min(52px, 4.2vw)', xl: 'min(65px, 3.4vw)' }, fontWeight: 600, color: 'rgba(69, 69, 69, 0.72)' }}>LEUCOS</Box>
              <Box component="span" sx={{ fontSize: { md: 'min(40px, 2.1vw)', lg: 'min(32px, 2.6vw)', xl: 'min(40px, 2.1vw)' }, fontWeight: 500, color: 'rgba(80, 80, 80, 0.72)' }}>SOOTHING LINE</Box>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              ml: { xs: '-20px', md: 'min(80px, 4.1vw)', lg: 'min(64px, 4.1vw)', xl: 'min(80px, 4.1vw)' },
              mr: { xs: '-20px', md: 0 },
              px: { xs: '20px', md: 0 },
              pt: { lg: '18px', xl: '22px' },
              pb: { lg: '5px', xl: '6px' },
              display: 'flex',
              flexDirection: { xs: 'row', md: 'column' },
              gap: { xs: '34px', md: '40px', lg: '49px', xl: '61px' },
              overflowX: { xs: 'auto', md: 'visible' },
              scrollSnapType: { xs: 'x mandatory', md: 'none' },
              scrollPaddingInline: '20px',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {CARE_PRODUCTS.map((product) => (
              <CareCard key={product.key} product={product} />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
