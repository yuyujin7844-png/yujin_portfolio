import { Box, Button, Link, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import CroppedImage from '../components/ui/CroppedImage.jsx';
import { COLORS } from '../theme.js';
import { SET_PRODUCT, won } from '../data/content.js';
import { asset, pageUrl } from '../utils/asset.js';

// 화면에는 숨기고 스크린리더만 읽는 텍스트 (sx에서 width: 1은 100%라 '1px'로 지정)
const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  m: '-1px',
  p: 0,
  border: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
};

// 세트 상품 — 이미지(921 × 499) + 정보 박스(512 × 499), 간격 7
// 모바일은 민트 배경 한 덩어리: 상품명 → 이미지 → 설명 → 가격 → 구매 버튼
// (정보 박스를 display: contents로 풀어 상품명만 이미지 위로 올린다)
export default function SetSection() {
  return (
    <Box component="section" id="set" sx={{
        pt: { xs: '158px', md: '160px', lg: '187px', xl: '267px' },
        pb: { xs: '74px', md: 0 },
        bgcolor: { xs: COLORS.mint, md: 'transparent' },
        overflow: 'hidden',
      }}>
      <Container>
        <Box
          sx={{
            display: { xs: 'flex', md: 'grid' },
            flexDirection: 'column',
            gridTemplateColumns: { md: 'minmax(0, 1fr) 320px', lg: '921fr 512fr' },
            gap: { xs: 0, md: '7px' },
          }}
        >
          <CroppedImage
            component="a"
            href={pageUrl('detail/')}
            src={asset('img/all-product.webp')}
            alt="티트리 가지와 돌 위에 놓인 수딩 토너, 세럼, 크림 세트"
            crop={{ left: 1.78, top: -19.99, width: 931.62, height: 519.94 }}
            frameW={921}
            frameH={499}
            sx={{
              order: { xs: 2, md: 0 },
              aspectRatio: { xs: '921 / 499', md: 'auto', lg: '921 / 499' },
              minHeight: { md: 380, lg: 0 },
              // 모바일: 시안처럼 430px 폭을 유지한 채 좌우를 잘라 화면을 꽉 채운다
              width: { xs: 'max(430px, 100vw)', md: 'auto' },
              alignSelf: { xs: 'center', md: 'stretch' },
              flexShrink: 0,
              mt: { xs: '30px', md: 0 },
            }}
          />

          <Box
            sx={{
              position: 'relative',
              bgcolor: COLORS.mint,
              display: { xs: 'contents', md: 'flex' },
              flexDirection: 'column',
              p: { md: '44px 24px 32px', lg: '60px 38px 36px 35px', xl: '88px 52px 48px 44px' },
              lineHeight: 'normal',
            }}
          >
            <Typography
              component="h2"
              sx={{ order: { xs: 1, md: 0 }, textAlign: { xs: 'center', md: 'left' }, fontSize: { xs: 20, md: 26, lg: 27, xl: 34 }, fontWeight: 500, color: COLORS.greenDeep, lineHeight: 'normal' }}
            >
              <Link
                href={pageUrl('detail/')}
                underline="hover"
                color="inherit"
                sx={{
                  // 정보 박스 어디를 눌러도 이동하도록 링크의 클릭 영역을 박스 전체로 확장
                  // (모바일은 박스가 display: contents라 제외 — 이미지와 구매 버튼으로 이동)
                  '&::after': { content: '""', display: { xs: 'none', md: 'block' }, position: 'absolute', inset: 0 },
                  '&:focus-visible': { outline: 'none' },
                  '&:focus-visible::after': { outline: `2px solid ${COLORS.green}`, outlineOffset: -2 },
                }}
              >
                {SET_PRODUCT.name}
              </Link>
            </Typography>
            <Typography sx={{ order: { xs: 3, md: 0 }, mt: { xs: '14px', md: '24px', lg: '30px', xl: '42px' }, fontSize: { xs: 18, lg: 17, xl: 21 }, color: COLORS.text, lineHeight: 'normal' }}>
              {SET_PRODUCT.line}
            </Typography>
            <Typography sx={{ order: { xs: 4, md: 0 }, mt: { xs: '6px', md: '13px', lg: '10px', xl: '13px' }, fontSize: { xs: 12, md: 16 }, color: COLORS.body, lineHeight: 'normal' }}>
              {SET_PRODUCT.desc}
            </Typography>

            {/* 정가 → 할인가 */}
            <Box
              sx={{
                order: { xs: 5, md: 0 },
                mt: { xs: '64px', md: 'auto' },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: { xs: '14px', md: '16px', lg: '13px', xl: '16px' },
              }}
            >
              <Typography
                component="del"
                sx={{ fontSize: { xs: 16, md: 18, lg: 19, xl: 24 }, color: COLORS.priceOld, lineHeight: 'normal' }}
              >
                <Box component="span" sx={visuallyHidden}>
                  정가
                </Box>
                {won(SET_PRODUCT.originalPrice)}
              </Typography>
              {/* 피그마에서 상하 반전된 화살표 */}
              <Box component="img" src={asset('ic/arrow.svg')} alt="" width={32} height={7} sx={{ display: { xs: 'none', md: 'block' }, width: { md: 32, lg: 26, xl: 32 }, height: { md: 7, lg: 5.7, xl: 7 }, transform: 'scaleY(-1)', mt: '6px' }} />
              <Box component="img" src={asset('ic/arrow-mobile.svg')} alt="" width={28} height={6.26074} sx={{ display: { md: 'none' }, transform: 'scaleY(-1)' }} />
              <Typography sx={{ fontSize: { xs: 20, md: 24, lg: 23, xl: 29 }, fontWeight: 500, color: COLORS.priceSet, lineHeight: 'normal' }}>
                <Box component="span" sx={visuallyHidden}>
                  할인가
                </Box>
                {won(SET_PRODUCT.price)}
              </Typography>
            </Box>

            {/* 모바일 시안에만 있는 구매 버튼 */}
            <Button
              href={pageUrl('detail/')}
              sx={{
                order: 6,
                display: { xs: 'inline-flex', md: 'none' },
                alignSelf: 'center',
                mt: '91px',
                width: 209.66,
                height: 39.74,
                p: 0,
                bgcolor: COLORS.black,
                color: COLORS.cream,
                fontSize: 15,
                fontWeight: 500,
                borderRadius: 0,
                '&:hover': { bgcolor: COLORS.green, color: COLORS.white },
              }}
            >
              세트 구매하기
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
