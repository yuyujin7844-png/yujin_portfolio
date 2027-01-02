import { keyframes } from '@mui/material/styles';

// 왼쪽에서 오른쪽으로 부드럽게 번지듯 글자가 나타남
const wipeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); mask-position: 100% 0; -webkit-mask-position: 100% 0; }
  30% { opacity: 1; }
  to { opacity: 1; transform: none; mask-position: 0 0; -webkit-mask-position: 0 0; }
`;

const riseIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
`;

const WIPE_MASK = 'linear-gradient(to right, #000 45%, transparent 55%)';
const noMotion = { '@media (prefers-reduced-motion: reduce)': { animation: 'none', maskImage: 'none', WebkitMaskImage: 'none' } };

// 글자 한 줄 — active가 true가 될 때까지 숨긴 상태로 멈춰 있다 (delay·duration: 초)
export const lineRevealSx = ({ delay, duration = 1.1, active = true }) => ({
  maskImage: WIPE_MASK,
  WebkitMaskImage: WIPE_MASK,
  maskSize: '220% 100%',
  WebkitMaskSize: '220% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  animation: `${wipeIn} ${duration}s cubic-bezier(.45,.05,.35,1) ${delay}s both`,
  animationPlayState: active ? 'running' : 'paused',
  ...noMotion,
});

// 버튼 등 한 덩어리로 떠오르는 요소
export const riseInSx = ({ delay, duration = 0.8 }) => ({
  animation: `${riseIn} ${duration}s ease-out ${delay}s both`,
  ...noMotion,
});
