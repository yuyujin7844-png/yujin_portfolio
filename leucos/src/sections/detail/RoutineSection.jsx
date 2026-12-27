import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import { COLORS, SECTION_TITLE_SIZE } from '../../theme.js';
import { ROUTINE_STEPS } from '../../data/detail.js';
import { asset } from '../../utils/asset.js';

const pct = (v) => `${(v / 270) * 100}%`;

function RoutineStep({ step, index }) {
  return (
    <Box
      component="li"
      sx={{ position: 'relative', width: { xs: 'auto', md: '33.33%', lg: 232, xl: 290 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      <Box
        sx={{
          width: { xs: 59, md: 90, lg: 85, xl: 106 },
          height: { xs: 22.26, md: 34, lg: 32, xl: 40 },
          borderRadius: '43px',
          bgcolor: COLORS.green,
          color: '#EEEEEE',
          display: 'grid',
          placeItems: 'center',
          fontSize: { xs: 10, md: 15, lg: 14, xl: 18 },
          fontWeight: 600,
          letterSpacing: '0.03em',
        }}
      >
        STEP0{index + 1}
      </Box>
      <Box
        sx={{
          position: 'relative',
          mt: { xs: '20px', md: '32px', lg: '34px', xl: '43px' },
          width: { xs: 200, md: 'min(270px, 22vw)', lg: 216, xl: 'min(270px, 22vw)' },
          aspectRatio: '1',
          borderRadius: '50%',
          bgcolor: COLORS.white,
        }}
      >
        <Box
          component="img"
          src={asset(step.image)}
          alt={step.alt}
          loading="lazy"
          sx={{
            position: 'absolute',
            left: pct(step.box.left),
            top: pct(step.box.top),
            width: pct(step.box.width),
            height: pct(step.box.height),
            objectFit: 'cover',
            mixBlendMode: 'multiply',
          }}
        />
      </Box>
      <Typography
        sx={{
          mt: { xs: '16px', lg: '13px', xl: '16px' },
          // 모바일 세로 라인이 글자를 지나가지 않도록 배경색을 깐다
          bgcolor: COLORS.cream,
          fontSize: { xs: 14, md: 'clamp(13px, 1.3vw, 18px)', lg: 16, xl: 'clamp(13px, 1.3vw, 18px)' },
          letterSpacing: '0.03em',
          color: COLORS.ink333,
          textAlign: 'center',
          lineHeight: 1.5,
          whiteSpace: 'pre',
        }}
      >
        {step.desc}
      </Typography>
    </Box>
  );
}

// 티트리 루틴 — 웹은 가로 라인 위 3단계 / 모바일은 세로 라인을 따라 3단계
export default function RoutineSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '177px', md: '140px', lg: '188px', xl: '268px' } }}>
      <Container>
        <Box
          sx={{
            mx: { xs: '-20px', md: 0 },
            bgcolor: COLORS.cream,
            pt: { xs: '90px', md: '80px', lg: '90px', xl: '112px' },
            pb: { xs: '104px', md: '80px', lg: '93px', xl: '116px' },
            textAlign: 'center',
          }}
        >
          <Typography sx={{ fontSize: { xs: 14, md: 22, lg: 24, xl: 30 }, fontWeight: 500, color: COLORS.gray585, lineHeight: 'normal' }}>
            수분진정 전문 케어
          </Typography>
          <Typography component="h2" sx={{ mt: { xs: '6px', lg: '5px', xl: '6px' }, fontSize: SECTION_TITLE_SIZE, fontWeight: 500, color: COLORS.green, lineHeight: 'normal' }}>
            레우코스 티트리 루틴
          </Typography>

          <Box
            component="ol"
            sx={{
              position: 'relative',
              listStyle: 'none',
              m: 0,
              p: 0,
              px: { lg: '34px', xl: '43px' },
              mt: { xs: '46px', md: '80px', lg: '106px', xl: '132px' },
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              gap: { xs: '80px', md: 0 },
              // 단계를 잇는 라인
              '&::before': {
                content: '""',
                position: 'absolute',
                bgcolor: '#CACDC7',
                left: { xs: '50%', md: '16.66%', lg: 150, xl: 188 },
                right: { md: '16.66%', lg: 150, xl: 188 },
                top: { xs: 11, md: 17, lg: 16, xl: 20 },
                bottom: { xs: 225, md: 'auto' },
                width: { xs: '1px', md: 'auto' },
                height: { md: '1px' },
              },
            }}
          >
            {ROUTINE_STEPS.map((step, index) => (
              <RoutineStep key={step.key} step={step} index={index} />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
