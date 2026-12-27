import { useCallback, useEffect, useRef, useState } from 'react';

// 가로 스크롤 슬라이더: 터치는 스와이프, 마우스는 끌기, 점 버튼으로 이동
// trackRef: 스크롤되는 영역 / index: 현재 슬라이드 / goTo(i): 해당 슬라이드로 이동
export default function useSlider() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((next) => {
    const track = trackRef.current;
    const slide = track.children[Math.min(Math.max(next, 0), track.children.length - 1)];
    track.scrollTo({ left: slide.offsetLeft - track.children[0].offsetLeft, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const getIndex = () => {
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      return Math.round(track.scrollLeft / step);
    };
    const onScroll = () => setIndex(getIndex());

    let drag = null;
    const onDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || track.scrollWidth <= track.clientWidth + 1) return;
      drag = { x: event.clientX, left: track.scrollLeft, from: getIndex() };
    };
    const onMove = (event) => {
      if (!drag) return;
      const moved = event.clientX - drag.x;
      if (Math.abs(moved) > 4) track.style.scrollSnapType = 'none'; // 끄는 동안에는 스냅을 멈춤
      track.scrollLeft = drag.left - moved;
    };
    const onUp = (event) => {
      if (!drag) return;
      const moved = event.clientX - drag.x;
      const { from } = drag;
      drag = null;
      if (Math.abs(moved) <= 4) return;
      // 조금만 끌어도(60px) 다음 슬라이드로 넘어간다
      const near = getIndex();
      goTo(near === from && Math.abs(moved) > 60 ? from - Math.sign(moved) : near);
      setTimeout(() => {
        track.style.scrollSnapType = '';
      }, 500);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [goTo]);

  return { trackRef, index, goTo };
}
