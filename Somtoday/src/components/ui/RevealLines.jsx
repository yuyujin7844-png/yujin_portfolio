import { Box } from '@mui/material';
import { lineRevealSx } from '../../utils/motion.js';

// 문장을 한 줄씩 차례대로 보여준다.
// lines: ['첫 줄', { text: '둘째 줄', sx: {...} }], from: 몇 번째 줄부터 세는지(앞 문장과 이어질 때)
// display: 모바일/데스크톱 줄바꿈이 다를 때 구간별로 보이기·숨기기
export default function RevealLines({ lines, from = 0, start = 0, stagger = 0.35, duration, active, display = 'block' }) {
  return lines.map((line, i) => {
    const { text, sx } = typeof line === 'string' ? { text: line } : line;
    return (
      <Box
        key={text}
        component="span"
        sx={{
          display,
          width: 'fit-content',
          ...lineRevealSx({ delay: start + (from + i) * stagger, duration, active }),
          ...sx,
        }}
      >
        {text}
      </Box>
    );
  });
}
