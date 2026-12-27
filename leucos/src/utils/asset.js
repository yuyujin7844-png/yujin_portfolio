const BASE = import.meta.env.BASE_URL;

// publicDir(assets/) 파일 경로를 배포 base 경로와 합쳐준다
export const asset = (path) => `${BASE}${path}`;

// 다른 페이지로 이동할 때 쓰는 주소 — pageUrl()은 메인, pageUrl('detail/')은 세트 구매
export const pageUrl = (path = '') => `${BASE}${path}`;
