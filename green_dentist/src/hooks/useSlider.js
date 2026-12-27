import { useCallback, useEffect, useRef, useState } from 'react';

const STAY = 3000; // 한 장이 머무는 시간(ms)
const MOVE = 900; // 다음 장으로 넘어가는 시간(ms)
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

// 자동 반복 슬라이더에서 같은 카드를 몇 벌 이어 붙일지 — 끝 카드 뒤에도 늘 다음 카드가 보이게 한다
export const LOOP_COPIES = 3;

// 가로 스크롤 슬라이더: 터치는 스와이프, 마우스는 끌기, 점 버튼으로 이동
// loop: 카드 개수를 넘기면 3초마다 1 → 2 → 3 → 1 …로 계속 넘어간다 (카드를 LOOP_COPIES벌 그려야 함)
// trackRef: 스크롤되는 영역 / index: 현재 카드 / goTo(i): 해당 카드로 이동
export default function useSlider({ loop = 0 } = {}) {
  const trackRef = useRef(null);
  const frameRef = useRef(0); // 진행 중인 이동 (0이면 멈춰 있음)
  const [index, setIndex] = useState(0);

  const getStep = () => trackRef.current.children[1].offsetLeft - trackRef.current.children[0].offsetLeft;
  const getRaw = useCallback(() => Math.round(trackRef.current.scrollLeft / getStep()), []);

  const stop = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
  }, []);

  // 복사본 카드까지 갔으면 똑같은 원래 카드 위치로 옮긴다 (그림이 같아 티가 나지 않음)
  const rewind = useCallback(() => {
    if (loop && getRaw() >= loop) trackRef.current.scrollLeft -= Math.floor(getRaw() / loop) * loop * getStep();
  }, [loop, getRaw]);

  const slideTo = useCallback(
    (raw) => {
      stop();
      const track = trackRef.current;
      const target = track.children[Math.min(Math.max(raw, 0), track.children.length - 1)];
      const from = track.scrollLeft;
      const to = Math.min(target.offsetLeft - track.children[0].offsetLeft, track.scrollWidth - track.clientWidth);
      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : MOVE;
      const begin = performance.now();
      track.style.scrollSnapType = 'none'; // 움직이는 동안 스냅이 끼어들지 않게
      const move = (now) => {
        const progress = duration ? Math.min(Math.max(now - begin, 0) / duration, 1) : 1;
        track.scrollLeft = from + (to - from) * easeInOut(progress);
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(move);
          return;
        }
        frameRef.current = 0;
        rewind();
        track.style.scrollSnapType = '';
      };
      frameRef.current = requestAnimationFrame(move);
    },
    [rewind, stop]
  );

  const goTo = useCallback(
    (next) => {
      rewind();
      slideTo(next);
    },
    [rewind, slideTo]
  );

  // 현재 카드 표시 + 마우스로 끌어서 넘기기
  useEffect(() => {
    const track = trackRef.current;
    const onScroll = () => setIndex(loop ? getRaw() % loop : getRaw());

    let drag = null;
    const onDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || track.scrollWidth <= track.clientWidth + 1) return;
      stop();
      drag = { x: event.clientX, left: track.scrollLeft, from: getRaw() };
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
      // 조금만 끌어도(60px) 다음 카드로 넘어간다
      const near = getRaw();
      slideTo(near === from && Math.abs(moved) > 60 ? from - Math.sign(moved) : near);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      stop();
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [loop, getRaw, slideTo, stop]);

  // 자동 반복: 화면에 보이는 동안 계속 넘어간다
  // 마우스를 올려도 멈추지 않고, 누르고 있거나 직접 넘기는 동안에만 기다린다
  useEffect(() => {
    const track = trackRef.current;
    if (!loop || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let last = performance.now(); // 마지막으로 움직인 시각
    let visible = false;
    let pressed = false;
    const restart = () => {
      last = performance.now();
    };
    const onPress = () => {
      pressed = true;
    };
    const onTouch = () => {
      pressed = true;
      stop(); // 손가락이 닿으면 자동 이동을 멈추고 손을 따른다
      track.style.scrollSnapType = '';
    };
    const onRelease = () => {
      pressed = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.3 }
    );
    observer.observe(track);

    const timer = setInterval(() => {
      if (!visible || pressed || document.hidden || frameRef.current || track.matches(':focus-visible')) {
        restart();
        return;
      }
      if (performance.now() - last < STAY) return;
      rewind();
      slideTo(getRaw() + 1);
    }, 50);

    // 움직임이 끝난 때부터 3초를 센다
    track.addEventListener('scroll', restart, { passive: true });
    track.addEventListener('pointerdown', onPress);
    track.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('pointerup', onRelease);
    window.addEventListener('pointercancel', onRelease);
    window.addEventListener('touchend', onRelease);
    window.addEventListener('touchcancel', onRelease);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      track.removeEventListener('scroll', restart);
      track.removeEventListener('pointerdown', onPress);
      track.removeEventListener('touchstart', onTouch);
      window.removeEventListener('pointerup', onRelease);
      window.removeEventListener('pointercancel', onRelease);
      window.removeEventListener('touchend', onRelease);
      window.removeEventListener('touchcancel', onRelease);
    };
  }, [loop, getRaw, rewind, slideTo, stop]);

  return { trackRef, index, goTo };
}
