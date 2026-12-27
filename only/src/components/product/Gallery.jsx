import { useEffect, useRef, useState } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { COLORS } from '../../theme.js';
import { GALLERY } from '../../data/product.js';
import { asset } from '../../utils/asset.js';

const COUNT = GALLERY.length;
const AUTO_TIME = 2500; // 자동으로 넘어가는 간격

// 4번 다음에 1번이 자연스럽게 이어지도록 맨 끝에 첫 사진을 하나 더 둔다
const SLIDES = [...GALLERY, { ...GALLERY[0], alt: '', copy: true }];

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 제품 사진 — 2.5초마다 1-2-3-4-1… 반복. 옆으로 밀거나 아래 막대를 눌러서도 넘긴다
export default function Gallery() {
  const trackRef = useRef(null);
  const currentRef = useRef(0);
  const touchingRef = useRef(false);
  const [current, setCurrent] = useState(0);
  const [restart, setRestart] = useState(0); // 직접 넘기면 2.5초를 처음부터 다시 센다

  const moveTo = (index) => {
    const track = trackRef.current;
    track.scrollTo({ left: index * track.clientWidth, behavior: reducedMotion() ? 'instant' : 'smooth' });
  };

  useEffect(() => {
    // '동작 줄이기'를 켠 사용자에게는 자동으로 넘기지 않는다
    if (reducedMotion()) return undefined;
    const timer = setInterval(() => {
      if (!document.hidden && !touchingRef.current) moveTo(currentRef.current + 1);
    }, AUTO_TIME);
    return () => clearInterval(timer);
  }, [restart]);

  const onScroll = (event) => {
    const track = event.currentTarget;
    // 끝에 복사해 둔 첫 사진에 도착하면 티 나지 않게 진짜 첫 사진으로 옮긴다
    if (track.scrollLeft >= COUNT * track.clientWidth - 1) track.scrollTo({ left: 0, behavior: 'instant' });
    currentRef.current = Math.round(track.scrollLeft / track.clientWidth) % COUNT;
    setCurrent(currentRef.current);
  };

  const onTouchEnd = () => {
    touchingRef.current = false;
    setRestart((count) => count + 1);
  };

  return (
    <Box role="region" aria-label="제품 사진" sx={{ position: 'relative', minWidth: 0, mx: { xs: '-20px', md: 0 }, bgcolor: COLORS.panel }}>
      <Box
        ref={trackRef}
        onScroll={onScroll}
        onTouchStart={() => {
          touchingRef.current = true;
        }}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        sx={{
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {SLIDES.map((photo) => (
          <Box key={photo.copy ? 'copy' : photo.src} aria-hidden={photo.copy} sx={{ flex: '0 0 100%', aspectRatio: '1', overflow: 'hidden', scrollSnapAlign: 'start' }}>
            <Box component="img" src={asset(photo.src)} alt={photo.alt} sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: photo.position, transform: { xs: `scale(${photo.zoom ?? 1})`, md: 'none' } }} />
          </Box>
        ))}
      </Box>

      <Box sx={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: { xs: 14, md: 14, lg: 24, xl: 32 }, width: { xs: 149, md: '70.9%' }, display: 'flex' }}>
        <Box sx={{ position: 'absolute', insetInline: 0, top: '50%', height: '1.5px', bgcolor: '#B9B9B9' }} />
        <Box sx={{ position: 'absolute', left: 0, top: '50%', width: `${100 / COUNT}%`, height: '1.5px', bgcolor: COLORS.greenDark, transform: `translateX(${current * 100}%)`, transition: 'transform .3s' }} />
        {GALLERY.map((photo, i) => (
          <ButtonBase
            key={photo.src}
            aria-label={`${i + 1}번째 사진 보기`}
            aria-current={i === current}
            onClick={() => {
              moveTo(i);
              setRestart((count) => count + 1);
            }}
            sx={{ flex: 1, height: 28, '&.Mui-focusVisible': { outline: `1px solid ${COLORS.greenDark}` } }}
          />
        ))}
      </Box>
    </Box>
  );
}
