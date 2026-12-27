import { keyframes } from '@emotion/react';

export const lineUp = keyframes({ from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'none' } });
export const fadeIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

// 등장 효과 스타일 — play: true가 되면 시작 / time: 걸리는 시간(초) / delay: 기다리는 시간(초)
// '동작 줄이기'를 켠 사용자에게는 효과 없이 바로 보여준다
export const reveal = (play, name, time, delay = 0) => ({
  opacity: 0,
  animation: play ? `${name} ${time}s cubic-bezier(0.33, 0, 0.2, 1) ${delay}s forwards` : 'none',
  '@media (prefers-reduced-motion: reduce)': { opacity: 1, animation: 'none' },
});
