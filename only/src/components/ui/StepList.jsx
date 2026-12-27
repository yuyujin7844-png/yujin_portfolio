import { Box, Typography } from '@mui/material';
import theme, { COLORS, JOST } from '../../theme.js';
import { STEPS } from '../../data/content.js';
import { asset } from '../../utils/asset.js';

// 티를 즐기는 방법 — 웹: 사진과 글이 좌우로 엇갈림 / 모바일: 사진 위에 글
function Step({ step }) {
  const reversed = step.no === 2; // 글이 왼쪽, 사진이 오른쪽

  return (
    <Box component="li" sx={{ position: 'relative', display: 'flex', flexDirection: reversed ? 'row-reverse' : 'row', aspectRatio: { xs: '360 / 138', md: 'auto' }, height: { md: 190, lg: 190, xl: 237 } }}>
      <Box component="picture" sx={{ flexShrink: 0, width: { xs: '100%', md: '44.5%' }, height: '100%' }}>
        <source media={theme.breakpoints.up('md').replace('@media ', '')} srcSet={asset(`img/step-${step.no}.webp`)} />
        <Box component="img" src={asset(`img/m-step-${step.no}.webp`)} alt="" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Box>
      <Box
        sx={{
          position: { xs: 'absolute', md: 'static' },
          inset: 0,
          flex: 1,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: reversed ? 'flex-end' : 'flex-start',
          px: { xs: '20px', md: '20px', xl: '22px' },
          pb: { xs: '7px', md: '15px', xl: '17px' },
          textAlign: { xs: reversed ? 'right' : 'left', md: 'left' },
          background: { xs: `linear-gradient(rgba(250,248,245,0), ${step.tintMobile})`, md: `linear-gradient(${step.tint.join(', ')})` },
        }}
      >
        <Box sx={{ pr: { xl: reversed ? '5px' : 0 } }}>
          <Typography component="h3" sx={{ fontFamily: JOST, fontSize: { xs: 18, xl: 20 }, color: COLORS.ink, lineHeight: { xs: '26px', xl: '29px' } }}>
            Step {step.no}
          </Typography>
          <Typography sx={{ mt: { xs: '8px', md: '10px', xl: '15px' }, fontSize: { xs: 14, md: 15 }, color: COLORS.step, lineHeight: '18px' }}>{step.ko}</Typography>
          <Typography lang="en" sx={{ fontFamily: JOST, fontSize: { xs: 14, md: 15 }, color: COLORS.stepEn, lineHeight: '21px' }}>
            {step.en}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function StepList({ sx }) {
  return (
    <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mx: { xs: '-20px', md: 0 }, ...sx }}>
      {STEPS.map((step) => (
        <Step key={step.no} step={step} />
      ))}
    </Box>
  );
}
