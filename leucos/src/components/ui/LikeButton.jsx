import { Box, ButtonBase } from '@mui/material';
import { asset } from '../../utils/asset.js';

// 상품 찜 버튼 (34 × 34) — 피그마 컴포넌트 btn: heart/default, heart/click
// 그림자가 포함된 42px SVG를 (-4, -2) 위치에 겹쳐 배치
// 내부 좌표는 34px 기준 비율이라 size만 바꾸면 함께 축소된다 (모바일 22.28px)
const pct = (v) => `${(v / 34) * 100}%`;

export default function LikeButton({ liked, onToggle, label, size = 34, sx }) {
  return (
    <ButtonBase
      onClick={onToggle}
      aria-pressed={liked}
      aria-label={liked ? `${label} 찜 해제` : `${label} 찜하기`}
      disableRipple
      sx={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '50%',
        transition: 'transform .2s',
        // 작은 버튼도 누르기 쉽도록 터치 영역 확장
        '&::after': { content: '""', position: 'absolute', inset: '-8px' },
        '&:hover': { transform: 'scale(1.08)' },
        '&.Mui-focusVisible': { outline: '2px solid #305E45', outlineOffset: 2 },
        ...sx,
      }}
    >
      <Box
        component="img"
        src={asset(liked ? 'ic/heart-click.svg' : 'ic/heart-bg.svg')}
        alt=""
        width={42}
        height={42}
        sx={{ position: 'absolute', left: pct(-4), top: pct(-2), width: pct(42), height: pct(42), maxWidth: 'none' }}
      />
      {!liked && (
        <Box
          component="img"
          src={asset('ic/heart.svg')}
          alt=""
          width={16.8731}
          height={15.1157}
          sx={{ position: 'absolute', left: pct(8.56), top: pct(9.44), width: pct(16.8731), height: pct(15.1157) }}
        />
      )}
    </ButtonBase>
  );
}
