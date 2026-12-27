import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import SubTitle from '../../components/ui/SubTitle.jsx';
import useSlider from '../../hooks/useSlider.js';
import { COLORS } from '../../theme.js';
import { STEPS } from '../../data/treatment.js';
import { asset } from '../../utils/asset.js';

// 치료 과정 5단계 — 웹·태블릿: 한 줄 / 모바일: 가로 스크롤
export default function ProcessSection() {
  const { trackRef } = useSlider();

  return (
    <Box component="section" id="process" sx={{ pt: { xs: '70px', md: '80px', lg: '135px', xl: '208px' } }}>
      <Container>
        <SubTitle>그린임플란트 치료 과정</SubTitle>
        <Box
          component="ol"
          ref={trackRef}
          sx={{
            listStyle: 'none',
            m: 0,
            mt: { xs: '60px', md: '56px', lg: '80px', xl: '128px' },
            mx: { xs: '-20px', md: 0 },
            p: 0,
            px: { xs: '20px', md: 0 },
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(5, 160px)', md: 'repeat(5, minmax(0, 1fr))' },
            columnGap: { xs: '15px', md: '24px', lg: '46px', xl: '56px' },
            overflowX: { xs: 'auto', md: 'visible' },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {STEPS.map((step, i) => (
            <Box component="li" key={step.title} sx={{ position: 'relative', textAlign: 'center' }}>
              <Box sx={{ position: 'relative', width: { xs: 117, md: '100%' }, mx: 'auto' }}>
                <Box component="img" src={asset(`img/step-${i + 1}.webp`)} alt="" loading="lazy" draggable={false} sx={{ width: '100%', height: 'auto', aspectRatio: '1', borderRadius: '50%' }} />
                {i < STEPS.length - 1 && (
                  <Box
                    component="img"
                    src={asset('ic/step-arrow.svg')}
                    alt=""
                    width={12.5}
                    height={20}
                    // 다음 단계와의 사이 가운데
                    sx={{ position: 'absolute', top: '50%', left: { xs: 'calc(100% + 29px)', md: 'calc(100% + 12px)', lg: 'calc(100% + 23px)', xl: 'calc(100% + 28px)' }, transform: 'translate(-50%, -50%)', width: { xs: 6, md: 8, lg: 10, xl: 12.5 }, height: 'auto' }}
                  />
                )}
              </Box>
              <Typography component="h3" sx={{ mt: { xs: '10px', md: '18px', lg: '22px', xl: '30px' }, fontSize: { xs: 14, md: 15, lg: 17, xl: 20 }, fontWeight: 500, color: COLORS.ink }}>
                {step.title}
              </Typography>
              <Typography
                sx={{ mt: { xs: '9px', md: '8px', xl: '10px' }, mx: { md: '-8px', lg: '-4px', xl: '-14px' }, fontSize: { xs: 11, md: 12, lg: 13, xl: 14 }, letterSpacing: { md: '-0.02em', xl: '-0.01em' }, color: COLORS.text, lineHeight: 1.5, whiteSpace: { xl: 'pre-line' }, textWrap: { md: 'balance', xl: 'initial' } }}
              >
                {step.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
