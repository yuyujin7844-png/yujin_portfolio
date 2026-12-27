const BASE = import.meta.env.BASE_URL;

// publicDir(assets/) 파일 경로를 배포 base 경로와 합쳐준다
export const asset = (path) => `${BASE}${path}`;

// 다른 페이지로 이동할 때 쓰는 주소 — pageUrl('treatment/')는 진료과목
export const pageUrl = (path = '') => `${BASE}${path}`;

// 메인 페이지의 섹션 주소 — 메인에서는 그 자리에서 스크롤, 다른 페이지에서는 메인으로 이동
export const sectionUrl = (hash) => {
  if (window.location.pathname === BASE) return hash;
  return hash === '#top' ? BASE : `${BASE}${hash}`;
};
