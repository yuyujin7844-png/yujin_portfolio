import { useRef } from 'react';
import { Box, ButtonBase } from '@mui/material';
import CroppedImage from '../../components/ui/CroppedImage.jsx';
import { COLORS } from '../../theme.js';
import { GALLERY } from '../../data/detail.js';
import { asset } from '../../utils/asset.js';

const ARROWS = [
  { key: 'left', label: '이전 사진', step: -1, flip: true },
  { key: 'right', label: '다음 사진', step: 1 },
];

// 제품 사진 갤러리 (805 × 658) — 마우스를 올리면 좌우 버튼, 터치 화면은 스와이프
export default function Gallery() {
  const trackRef = useRef(null);

  const move = (step) => {
    const track = trackRef.current;
    const current = Math.round(track.scrollLeft / track.clientWidth);
    const next = (current + step + GALLERY.length) % GALLERY.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
  };

  return (
    <Box
      role="region"
      aria-label="제품 사진"
      sx={{
        position: 'relative',
        minWidth: 0,
        mx: { xs: '-20px', md: 0 },
        '&:hover .gallery-arrow, &:focus-within .gallery-arrow': { opacity: 1 },
      }}
    >
      <Box
        ref={trackRef}
        sx={{
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {GALLERY.map((item) => (
          <Box key={item.src} sx={{ flex: '0 0 100%', scrollSnapAlign: 'start' }}>
            <CroppedImage
              src={asset(item.src)}
              alt={item.alt}
              crop={item.crop ?? { left: 0, top: 0, width: 805, height: 658 }}
              frameW={805}
              frameH={658}
              sx={{ aspectRatio: '805 / 658' }}
            />
          </Box>
        ))}
      </Box>

      {ARROWS.map((arrow) => (
        <ButtonBase
          key={arrow.key}
          className="gallery-arrow"
          aria-label={arrow.label}
          onClick={() => move(arrow.step)}
          sx={{
            position: 'absolute',
            top: '50%',
            [arrow.key]: { xs: 12, lg: 19, xl: 24 },
            width: { xs: 36, lg: 46, xl: 58 },
            height: { xs: 36, lg: 46, xl: 58 },
            borderRadius: '50%',
            transform: `translateY(-50%)${arrow.flip ? ' scaleX(-1)' : ''}`,
            opacity: 0,
            transition: 'opacity .25s',
            '&.Mui-focusVisible': { outline: `2px solid ${COLORS.green}` },
            // 마우스가 없는 기기에서는 항상 표시
            '@media (hover: none)': { opacity: 1 },
          }}
        >
          <Box component="img" src={asset('ic/detail-arrow-right.svg')} alt="" width={58} height={58} sx={{ width: '100%', height: '100%' }} />
        </ButtonBase>
      ))}
    </Box>
  );
}
