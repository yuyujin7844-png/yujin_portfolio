import { useEffect, useRef } from 'react';

const SPEED = 45; // 1초에 움직이는 거리(px)
const RESUME_DELAY = 1000; // 손을 뗀 뒤 다시 흐르기까지(ms)

// 멈추지 않고 가로로 흐르는 목록
// 같은 카드를 두 벌 이어 붙여 두고(count = 한 벌의 개수), 한 벌만큼 지나면 티 나지 않게 처음으로 되돌린다
// 손으로 넘기는 동안에는 멈추고, 놓으면 그 자리에서 다시 흐른다
export default function useMarquee(count) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let before = 0;
    let position = track.scrollLeft; // 소수점까지 기억해야 느린 속도에서도 부드럽다
    let resumeAt = 0;
    let touching = false;
    let drag = null;
    let dragged = false;

    const hold = () => {
      resumeAt = performance.now() + RESUME_DELAY;
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const elapsed = Math.min(now - before, 50);
      before = now;
      if (track.scrollWidth <= track.clientWidth + 1) return; // 카드가 다 보이는 노트북·웹
      if (touching || drag || now < resumeAt) {
        position = track.scrollLeft;
        return;
      }
      const loop = track.children[count].offsetLeft - track.children[0].offsetLeft;
      position = (position + (SPEED * elapsed) / 1000) % loop;
      track.scrollLeft = position;
    };

    // 화면에 보일 때만 움직인다
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || reduced) return;
      before = performance.now();
      frame = requestAnimationFrame(tick);
    });
    observer.observe(track);

    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      hold();
    };
    // 손을 뗀 뒤 관성으로 더 움직이는 동안에는 기다린다
    const onScroll = () => {
      if (performance.now() < resumeAt && Math.abs(track.scrollLeft - position) > 1) hold();
    };
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) hold();
    };
    const onDown = (event) => {
      dragged = false;
      if (event.pointerType === 'mouse' && event.button === 0) drag = { x: event.clientX, left: track.scrollLeft };
    };
    const onMove = (event) => {
      if (!drag) return;
      const moved = event.clientX - drag.x;
      if (Math.abs(moved) > 4) dragged = true;
      track.scrollLeft = drag.left - moved;
    };
    const onUp = () => {
      if (drag && dragged) hold();
      drag = null;
    };
    // 끌어서 넘긴 것이 카드 누름(페이지 이동)으로 처리되지 않게 한다
    const onClick = (event) => {
      if (dragged) event.preventDefault();
    };

    track.addEventListener('touchstart', onTouchStart, { passive: true });
    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('wheel', onWheel, { passive: true });
    track.addEventListener('pointerdown', onDown);
    track.addEventListener('click', onClick);
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      track.removeEventListener('touchstart', onTouchStart);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('wheel', onWheel);
      track.removeEventListener('pointerdown', onDown);
      track.removeEventListener('click', onClick);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [count]);

  return trackRef;
}
