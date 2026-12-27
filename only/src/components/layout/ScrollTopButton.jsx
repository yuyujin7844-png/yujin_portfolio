import { useEffect, useState } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { asset } from '../../utils/asset.js';

// 콘텐츠 바깥 여백(최소 40px) 안에 버튼을 넣어 글과 사진을 가리지 않게 한다
const margin = (content) => `max(40px, (100% - ${content}px) / 2)`;
const place = (content, size) => {
  const width = `min(${size}px, ${margin(content)} - 8px)`;
  return { width, right: `min(38px, (${margin(content)} - ${width}) / 2)` };
};

// 맨 위로 버튼 (레우코스 버튼) — 첫 화면을 지나면 나타남. 모바일 시안에는 없어 769px부터 표시
export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const md = place(1440, 36);
  const lg = place(1160, 41);
  const xl = place(1440, 51);

  return (
    <ButtonBase
      aria-label="맨 위로"
      onClick={() => window.scrollTo({ top: 0 })}
      sx={{
        display: { xs: 'none', md: 'inline-flex' },
        position: 'fixed',
        zIndex: 9,
        right: { md: md.right, lg: lg.right, xl: xl.right },
        bottom: { md: 24, lg: 32, xl: 40 },
        width: { md: md.width, lg: lg.width, xl: xl.width },
        aspectRatio: '1',
        borderRadius: '50%',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transform: visible ? 'none' : 'translateY(12px)',
        transition: 'opacity .3s, transform .3s, visibility .3s',
        '&.Mui-focusVisible': { outline: '1px solid #888888', outlineOffset: 3 },
      }}
    >
      {/* 피그마 inset(-3.73% -5.69% -7.65%) 그대로: 원보다 큰 그림자 영역 */}
      <Box component="img" src={asset('ic/up.svg')} alt="" sx={{ position: 'absolute', left: '-5.69%', top: '-3.73%', width: '111.38%', height: '111.38%', maxWidth: 'none' }} />
    </ButtonBase>
  );
}
