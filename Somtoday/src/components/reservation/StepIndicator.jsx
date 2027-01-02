import { Box, Typography } from '@mui/material';
import { COLORS, FONT_EN, FONT_KO } from '../../theme.js';
import { STEPS } from '../../data/reservation.js';
import { asset } from '../../utils/asset.js';

// 1440 기준 각 화살표 도형의 x / 폭 (피그마 좌표)
const SHAPES = [
  { x: 0, w: 323.254 },
  { x: 280.9, w: 321.29 },
  { x: 559.84, w: 321.29 },
  { x: 838.77, w: 321.29 },
  { x: 1117.71, w: 321.29 },
];
const pct = (v, base) => `${(v / base) * 100}%`;

// 시안에 없는 상태(2~5단계의 현재/완료)는 같은 도형을 CSS로 채워서 표현
const FIRST_CLIP = 'polygon(0 0, 83.08% 0, 100% 50%, 83.08% 100%, 0 100%)';
const NOTCH_CLIP = 'polygon(0 0, 82.98% 0, 100% 50%, 82.98% 100%, 0 100%, 17.02% 50%)';

// 모바일 시안의 글자(6·8px)는 읽기 어려워 12px로 키움
// → 좁은 화면에서는 화살표 안에 'Step 1', 바로 아래에 단계 이름을 둔다
const ARROW_HEIGHT = { xs: 30, sm: 50, tablet: 73, web: 91 };

export default function StepIndicator({ current }) {
  return (
    <Box
      component="ol"
      aria-label="예약 진행 단계"
      sx={{ position: 'relative', height: ARROW_HEIGHT, mb: { xs: '72px', sm: 0 }, mt: 0, mx: 0, p: 0, listStyle: 'none' }}
    >
      {STEPS.map((name, i) => {
        const { x, w } = SHAPES[i];
        const state = i === current ? 'current' : i < current ? 'done' : 'todo';
        const isFirst = i === 0;
        const nameLeft = isFirst ? '46.9%' : '54.5%';
        const light = state !== 'todo';
        // 1단계 '현재' / 2~5단계 '예정' 은 피그마 SVG 그대로 사용
        const useAsset = (isFirst && state === 'current') || (!isFirst && state === 'todo');

        return (
          <Box
            component="li"
            key={name}
            aria-current={state === 'current' ? 'step' : undefined}
            sx={{ position: 'absolute', top: 0, bottom: 0, left: pct(x, 1440), width: pct(w, 1440) }}
          >
            {useAsset ? (
              <Box
                component="img"
                src={asset(`ic/step-${i + 1}.svg`)}
                alt=""
                width={w}
                height={91}
                sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              />
            ) : (
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  bgcolor: state === 'current' ? COLORS.deep : COLORS.sky,
                  clipPath: isFirst ? FIRST_CLIP : NOTCH_CLIP,
                }}
              />
            )}
            <Typography
              sx={{
                position: 'absolute',
                top: { xs: 0, sm: 6, tablet: '14%' },
                left: { xs: nameLeft, sm: isFirst ? '5.9%' : '16.5%' },
                transform: { xs: 'translateX(-50%)', sm: 'none' },
                fontFamily: FONT_EN,
                fontWeight: light ? 500 : 400,
                fontSize: { xs: 12, tablet: 13, web: 16 },
                lineHeight: { xs: `${ARROW_HEIGHT.xs}px`, sm: 'normal' },
                color: light ? COLORS.bg : COLORS.text,
                whiteSpace: 'nowrap',
              }}
            >
              Step {i + 1}
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: { xs: ARROW_HEIGHT.xs + 6, sm: 23, tablet: '34%' },
                left: nameLeft,
                transform: 'translateX(-50%)',
                width: 'max-content',
                maxWidth: { xs: 60, sm: 'none' },
                textAlign: 'center',
                fontFamily: FONT_KO,
                fontWeight: { xs: state === 'current' ? 700 : 400, sm: 500 },
                fontSize: { xs: 12, sm: 'clamp(12px, 2vw, 16px)', tablet: 14, laptop: 16, web: 20 },
                letterSpacing: { xs: '-0.02em', sm: 'normal' },
                lineHeight: { xs: '17px', sm: 1.45 },
                color: { xs: state === 'current' ? COLORS.deep : COLORS.text, sm: light ? COLORS.bg : COLORS.text },
              }}
            >
              {name}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}
