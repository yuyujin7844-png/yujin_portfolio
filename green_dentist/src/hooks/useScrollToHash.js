import { useEffect } from 'react';

// 다른 페이지에서 '/#location'처럼 들어왔을 때 해당 섹션으로 이동
// (화면이 그려지기 전에는 섹션이 없어 브라우저가 스스로 이동하지 못한다)
export default function useScrollToHash() {
  useEffect(() => {
    const { hash } = window.location;
    if (hash.length < 2) return undefined;
    let touched = false;
    const move = () => {
      if (!touched) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    };
    const onTouch = () => {
      touched = true;
    };
    move();
    // 폰트가 바뀌며 높이가 달라지면 한 번 더 맞춘다 (이미 직접 스크롤했다면 그대로 둠)
    document.fonts.ready.then(move);
    window.addEventListener('wheel', onTouch, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    return () => {
      touched = true;
      window.removeEventListener('wheel', onTouch);
      window.removeEventListener('touchstart', onTouch);
    };
  }, []);
}
