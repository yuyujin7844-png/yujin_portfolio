// [투명도, 위치%] — 완전 투명에서 시작해 조금씩 진해진다
const STEPS = [
  [0, 0],
  [0.03, 15],
  [0.12, 32],
  [0.28, 50],
  [0.5, 68],
  [0.76, 85],
  [0.94, 100],
];

// 사진 위 글자 뒤에 까는 그라데이션. 사진과 경계가 생기지 않는다 — textShade('59, 48, 39')
export const textShade = (rgb) =>
  `linear-gradient(180deg, ${STEPS.map(([alpha, stop]) => `rgba(${rgb}, ${alpha}) ${stop}%`).join(', ')})`;
