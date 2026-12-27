import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import { COLORS, SECTION_TITLE_SIZE } from '../../theme.js';
import { INGREDIENTS } from '../../data/detail.js';
import { asset } from '../../utils/asset.js';

// 웹(467 × 600)과 모바일(120 × 180)의 자르는 위치가 달라 각각 비율로 변환
const cropSx = ({ crop, cropMobile }) => {
  const pair = (key, mobileBase, webBase) => ({
    xs: `${(cropMobile[key] / mobileBase) * 100}%`,
    md: `${(crop[key] / webBase) * 100}%`,
  });
  return {
    left: pair('left', 120, 467),
    top: pair('top', 180, 600),
    width: pair('width', 120, 467),
    height: pair('height', 180, 600),
  };
};

// TRANSPARENCY — 성분 3가지. 모바일은 화면 폭을 꽉 채운 3열
export default function TransparencySection() {
  return (
    <Box component="section" sx={{ pt: { xs: '103px', md: '140px', lg: '132px', xl: '189px' } }}>
      <Container>
        <Box sx={{ textAlign: 'center' }}>
          <Typography component="h2" sx={{ fontSize: SECTION_TITLE_SIZE, fontWeight: 500, color: COLORS.greenDeep, lineHeight: 'normal' }}>
            TRANSPARENCY
          </Typography>
          <Typography sx={{ mt: { xs: '12px', md: '18px', lg: '22px', xl: '28px' }, fontSize: { xs: 14, md: 18, lg: 19, xl: 24 }, color: COLORS.gray4f, lineHeight: 'normal' }}>
            피부가 온전히 쉴 수 있도록, LEUCOS는{' '}
            <Box component="br" sx={{ display: { md: 'none' } }} />
            꼭 필요한 성분만 남겼습니다.
          </Typography>
        </Box>

        <Box
          sx={{
            mt: { xs: '55px', md: '40px', lg: '48px', xl: '60px' },
            pt: { md: '40px', lg: '44px', xl: '55px' },
            borderTop: { md: '1px solid #CECECE' },
            mx: { xs: '-20px', md: 0 },
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: { xs: '1px', md: '12px', lg: '16px', xl: '20px' },
          }}
        >
          {INGREDIENTS.map((item) => (
            <Box component="article" key={item.key} sx={{ textAlign: 'center' }}>
              <Box sx={{ position: 'relative', overflow: 'hidden', aspectRatio: { xs: '120 / 180', md: '467 / 600' } }}>
                <Box
                  component="img"
                  src={asset(item.image)}
                  alt=""
                  loading="lazy"
                  sx={{ position: 'absolute', maxWidth: 'none', objectFit: 'cover', transform: item.flip ? 'scaleX(-1)' : 'none', ...cropSx(item) }}
                />
              </Box>
              <Typography component="h3" sx={{ mt: { xs: '8px', md: '20px', lg: '27px', xl: '34px' }, fontSize: { xs: 12, md: 20, lg: 19, xl: 24 }, fontWeight: { xs: 500, md: 600 }, color: COLORS.green, lineHeight: 'normal' }}>
                {item.name}
              </Typography>
              <Typography
                sx={{
                  mt: { xs: '5px', md: '10px', lg: '16px', xl: '27px' },
                  mx: 'auto',
                  px: { xs: '4px', md: 0 },
                  maxWidth: { xs: 230, md: 'none' },
                  fontSize: { xs: 'clamp(10px, 2.2vw, 14px)', md: 15, lg: 16, xl: 18 },
                  color: COLORS.caption73,
                  lineHeight: 1.5,
                }}
              >
                {item.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
