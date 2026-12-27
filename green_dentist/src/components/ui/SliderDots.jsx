import { Box, ButtonBase } from '@mui/material';
import { COLORS } from '../../theme.js';

// 슬라이드 위치 점 (15px, 간격 15px) — 누르면 해당 슬라이드로 이동
export default function SliderDots({ labels, index, onSelect, sx }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', gap: { md: '12px', xl: '15px' }, ...sx }}>
      {labels.map((label, i) => (
        <ButtonBase
          key={label}
          aria-label={`${label} 보기`}
          aria-current={i === index}
          onClick={() => onSelect(i)}
          sx={{
            position: 'relative',
            width: { md: 12, xl: 15 },
            height: { md: 12, xl: 15 },
            borderRadius: '50%',
            bgcolor: i === index ? COLORS.green : COLORS.dot,
            transition: 'background-color .3s',
            // 작은 점도 누르기 쉽게 터치 영역 확장
            '&::after': { content: '""', position: 'absolute', inset: '-12px -6px' },
            '&.Mui-focusVisible': { outline: `2px solid ${COLORS.olive}`, outlineOffset: 3 },
          }}
        />
      ))}
    </Box>
  );
}
