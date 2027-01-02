import { Box, Typography } from '@mui/material';
import { COLORS, FONT_EN, FONT_KO } from '../../theme.js';
import { asset, RESERVATION_URL } from '../../utils/asset.js';

const fadeOf = (colors) => colors.map((c) => `linear-gradient(to bottom, ${c}00, ${c})`).join(', ');

// 웹 시안 630×470 / 모바일 시안 302×225
export default function ConceptCard({ concept, isClone = false }) {
  const { no, title, desc, image, fades, fadesMobile = fades, labelMobile = COLORS.text } = concept;
  return (
    <Box
      component="a"
      href={`${RESERVATION_URL}?concept=${no}`}
      aria-label={`${title} 컨셉으로 예약하기`}
      tabIndex={isClone ? -1 : undefined}
      draggable={false}
      sx={{
        display: 'block',
        position: 'relative',
        width: { xs: 302, tablet: 420, laptop: 504, web: 630 },
        height: { xs: 225, tablet: 313, laptop: 376, web: 470 },
        border: `1px solid ${COLORS.border}`,
        overflow: 'hidden',
        '&:hover img': { transform: 'scale(1.04)' },
      }}
    >
      <Box
        component="img"
        src={asset(image)}
        alt=""
        draggable={false}
        sx={{ width: '100%', height: '100%', objectFit: 'cover', userSelect: 'none', transition: 'transform .6s ease' }}
      />
      {/* 하단 그라데이션 (투명 → 카드별 톤) */}
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: { xs: 110, tablet: 120, laptop: 133, web: 166 },
          background: { xs: fadeOf(fadesMobile), tablet: fadeOf(fades) },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: { xs: 11, tablet: 16, laptop: 18, web: 23 },
          right: { xs: 11, tablet: 16, laptop: 18, web: 23 },
          bottom: { xs: 15, tablet: 16, laptop: 18, web: 23 },
        }}
      >
        <Typography
          sx={{
            fontFamily: FONT_EN,
            fontWeight: 500,
            fontSize: { xs: 12, web: 14 },
            lineHeight: { xs: '14px', web: '16px' },
            color: { xs: labelMobile, tablet: COLORS.text },
          }}
        >
          Concept {no}.
        </Typography>
        <Typography
          component="h3"
          sx={{
            mt: { xs: '2px', tablet: 0, web: '-3px' },
            fontFamily: FONT_KO,
            fontWeight: 500,
            fontSize: { xs: 20, tablet: 22, laptop: 24, web: 28 },
            lineHeight: { xs: '29px', tablet: '32px', laptop: '35px', web: '41px' },
            color: '#000',
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            mt: { xs: '10.6px', tablet: '4px', web: '5.6px' },
            fontFamily: FONT_EN,
            fontSize: { xs: 14, tablet: 12, laptop: 13, web: 14 },
            lineHeight: '16px',
            letterSpacing: '-0.03em',
            color: '#333',
            // 모바일 시안처럼 한 줄 + 말줄임
            whiteSpace: { xs: 'nowrap', tablet: 'normal' },
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {desc}
        </Typography>
      </Box>
    </Box>
  );
}
