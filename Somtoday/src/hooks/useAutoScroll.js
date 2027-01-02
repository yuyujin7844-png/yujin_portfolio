import { useCallback, useEffect, useRef } from 'react';

const RESUME_DELAY = 1500; // 손을 뗀 뒤 다시 흐르기까지(ms)

// 카드 목록이 왼쪽으로 천천히, 끝없이 흐르게 하는 훅
// - 목록을 2벌 이상 이어 붙여 두고(AutoScrollRow), 한 벌만큼 지나면 티 나지 않게 되감는다
// - 마우스를 올리거나, 끌거나, 터치하거나, 키보드 포커스가 들어오면 멈춘다
// - '동작 줄이기' 설정이면 자동으로 흐르지 않고 직접 넘기기만 가능하다
// count: 한 벌의 카드 수, speed: 초당 이동 거리(px)
export default function useAutoScroll({ count, speed = 40 }) {
  const ref = useRef(null);
  const resumeAt = useRef(0);

  // 한 벌의 길이(px)와 왼쪽 안쪽 여백
  const measure = useCallback(() => {
    const el = ref.current;
    const first = el.children[0].offsetLeft;
    return { loop: el.children[count].offsetLeft - first, inset: parseFloat(getComputedStyle(el).paddingLeft) || 0 };
  }, [count]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let { loop, inset } = measure();
    let pos = el.scrollLeft; // scrollLeft는 소수점이 잘릴 수 있어 따로 기억
    let raf = 0;
    let last = 0;
    let visible = false;
    let hovered = false;
    let focused = false;
    let touching = false;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let lastX = 0;

    const pauseFor = (ms) => {
      resumeAt.current = Math.max(resumeAt.current, performance.now() + ms);
    };
    const moveTo = (next) => {
      pos = next;
      if (pos >= loop + inset) pos -= loop;
      el.scrollLeft = pos;
    };

    const tick = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const paused = hovered || focused || touching || dragging || reduced.matches || now < resumeAt.current;
      if (!paused) {
        // 직접 넘긴 위치와 1px 넘게 차이 나면 그 자리에서 이어서 흐른다
        if (Math.abs(el.scrollLeft - pos) > 1) pos = el.scrollLeft;
        moveTo(pos + (speed * dt) / 1000);
      }
      raf = requestAnimationFrame(tick);
    };

    // 화면에 보일 때만 동작
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(el);

    const ro = new ResizeObserver(() => {
      ({ loop, inset } = measure());
    });
    ro.observe(el);

    const onEnter = (e) => {
      if (e.pointerType === 'mouse') hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };
    const onFocusIn = (e) => {
      focused = e.target.matches(':focus-visible');
    };
    const onFocusOut = () => {
      focused = false;
    };
    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = (e) => {
      touching = e.touches.length > 0;
      pauseFor(RESUME_DELAY);
    };

    // 마우스로 끌어서 넘기기 (터치는 기본 스크롤 사용)
    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      lastX = e.clientX;
      pos = el.scrollLeft;
    };
    const onMove = (e) => {
      if (!dragging) return;
      if (Math.abs(e.clientX - startX) > 4) {
        moved = true;
        el.style.cursor = 'grabbing';
      }
      let next = pos - (e.clientX - lastX);
      if (next < 0) next += loop; // 맨 앞에서 오른쪽으로 끌면 뒤쪽 벌로 이어짐
      lastX = e.clientX;
      moveTo(next);
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = '';
      pauseFor(RESUME_DELAY / 2);
    };
    // 드래그 직후의 클릭(링크 이동)은 막는다
    const onClick = (e) => {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('focusin', onFocusIn);
    el.addEventListener('focusout', onFocusOut);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', onTouchEnd);
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('focusin', onFocusIn);
      el.removeEventListener('focusout', onFocusOut);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
    };
  }, [measure, speed]);

  // 더보기: 화면에 온전히 보이는 카드 수만큼 부드럽게 넘긴다
  const scrollNext = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const { loop } = measure();
    const card = loop / count;
    const page = Math.max(1, Math.floor(el.clientWidth / card)) * card;
    if (el.scrollLeft >= loop) el.scrollLeft -= loop;
    resumeAt.current = performance.now() + RESUME_DELAY;
    el.scrollTo({ left: (Math.round(el.scrollLeft / card) * card) + page, behavior: 'smooth' });
  }, [count, measure]);

  return { ref, scrollNext };
}
