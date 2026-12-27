import { useEffect, useState } from 'react';

const OPEN_ZONE = 40; // 숨은 상태에서 화면 위쪽 40px 안에 마우스가 오면 표시
const HEADER_ZONE = 90; // 표시된 뒤에는 헤더 높이(90px)를 벗어나면 다시 숨김

// 헤더 표시 여부 — 맨 위에서는 항상 표시, 스크롤하면 숨김
// 마우스: 화면 위쪽에 올렸을 때만 표시 / 터치: 호버가 없으므로 위로 스크롤할 때 표시
export default function useHeaderVisible() {
  const [atTop, setAtTop] = useState(true);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)');
    let lastY = window.scrollY;

    const handleScroll = () => {
      // iOS에서 맨 위를 넘겨 당기면 음수가 되므로 0으로 보정
      const y = Math.max(window.scrollY, 0);
      setAtTop(y === 0);
      if (isTouch.matches && y !== lastY) setRevealed(y < lastY);
      lastY = y;
    };
    const handleMouseMove = (event) => {
      if (isTouch.matches) return;
      setRevealed((prev) => event.clientY <= (prev ? HEADER_ZONE : OPEN_ZONE));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return atTop || revealed;
}
