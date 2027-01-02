import { Box, Typography } from '@mui/material';
import { COLORS, FONT_EN, FONT_KO } from '../../theme.js';
import { asset } from '../../utils/asset.js';
import CroppedImage from './CroppedImage.jsx';

// 피그마 리뷰CARD (웹 425×588, 모바일은 같은 카드를 0.594배로 축소)
// 모바일 글자는 시안(8~9.5px)이 읽기 어려워 12px로 키움 → 카드 높이는 글 길이에 맞춰 늘어남
// 좌표는 웹 시안 px 그대로 쓰고, 구간별 배율(--s)만 곱한다. 글자 크기는 따로 지정.
const s = (px) => `calc(${px}px * var(--s))`;
const smallText = { fontSize: 'var(--small)', lineHeight: 1.45, whiteSpace: 'nowrap' };

export default function ReviewCard({ review }) {
  const { author, concept, conceptName, rating, text, image, img } = review;
  return (
    <Box
      component="article"
      sx={{
        '--s': { xs: '0.594', tablet: '0.72', laptop: '0.8', web: '1' },
        '--small': { xs: '12px', web: '14px' },
        width: s(425),
        minHeight: s(588),
        bgcolor: COLORS.bg,
      }}
    >
      <Box sx={{ position: 'relative', height: s(485) }}>
        <CroppedImage
          src={asset(image)}
          alt={`${conceptName} 촬영 후기 사진`}
          crop={img}
          frameW={425}
          frameH={370}
          sx={{ width: '100%', height: s(370) }}
        />

        {/* 프로필 */}
        <Box
          component="img"
          src={asset('img/avatar.png')}
          alt=""
          sx={{ position: 'absolute', left: s(24), top: s(392), width: s(58), height: s(58) }}
        />
        <Box sx={{ position: 'absolute', left: s(93), top: { xs: s(397), tablet: s(403) } }}>
          <Typography sx={{ ...smallText, fontFamily: FONT_KO, color: COLORS.ink }}>{author}</Typography>
          {/* 컨셉 | 컨셉명 */}
          <Box sx={{ display: 'flex', alignItems: 'center', mt: s(1) }}>
            <Typography sx={{ ...smallText, fontFamily: FONT_EN, color: COLORS.ink }}>{concept}</Typography>
            <Box sx={{ width: '1px', height: s(13), mx: s(11), bgcolor: COLORS.divider }} />
            <Typography sx={{ ...smallText, fontFamily: FONT_KO, fontWeight: 500, color: COLORS.slate }}>
              {conceptName}
            </Typography>
          </Box>
        </Box>

        {/* 별점 */}
        <Box
          sx={{ position: 'absolute', right: s(25), top: s(421), display: 'flex', alignItems: 'center', gap: s(4.6) }}
        >
          <Box component="img" src={asset('ic/star.svg')} alt="별점" sx={{ width: s(18.67), height: s(17.86) }} />
          <Typography sx={{ ...smallText, fontFamily: FONT_KO, color: COLORS.muted }}>({rating})</Typography>
        </Box>

        <Box
          component="img"
          src={asset('ic/line-review-card.svg')}
          alt=""
          sx={{ position: 'absolute', left: s(26), top: s(468), width: s(375), height: '1px' }}
        />
      </Box>

      <Typography
        sx={{
          px: s(24),
          pb: { xs: '16px', tablet: '20px', web: 0 },
          fontFamily: FONT_KO,
          fontSize: { xs: 12, tablet: 14, laptop: 16 },
          lineHeight: 1.45,
          color: COLORS.muted,
        }}
      >
        {text}
      </Typography>
    </Box>
  );
}
