// 세트 구매 페이지 데이터 (피그마 LEUCOS_sub / 레우코스 모바일_sub)
export const DETAIL_PRODUCT = {
  name: '레우코스 티트리 기초 3종 세트',
  composition: '티트리 수딩 토너 + 티트리 수딩 세럼 + 티트리 수딩 크림',
  rating: '5.0',
  reviewCount: 18994,
  discount: 30,
  shipping: '3,000원 (20,000원 이상 구매 시 무료)',
  point: '469P (1%)',
};

// 갤러리 805 × 658 — crop이 없으면 가운데 기준으로 꽉 채움
export const GALLERY = [
  { src: 'img/all-product.webp', alt: '티트리 기초 3종 세트', crop: { left: -190, top: 0, width: 1208, height: 674 } },
  { src: 'img/detail-tea-tree-toner.webp', alt: '티트리 수딩 토너' },
  { src: 'img/detail-tea-tree-serum.webp', alt: '티트리 수딩 세럼' },
  { src: 'img/detail-cream-jar.webp', alt: '티트리 수딩 크림' },
];

export const TABS = [
  { key: 'info', label: '상세정보' },
  { key: 'review', label: '구매후기' },
  { key: 'qna', label: '상품문의' },
];

// 아치형 이미지 307 × 376 기준 crop
export const CARE_PRODUCTS = [
  {
    key: 'toner',
    name: 'SOOTHING TONER',
    type: '수딩 토너 · 200ml',
    desc: '세안 후 남은 잔여물을 정돈하고\n피부에 수분을 더해줍니다.',
    tags: ['#맑은제형', '#피부정돈', '#수분충전'],
    image: 'img/detail-arch-toner.webp',
    crop: { left: 0, top: -19.69, width: 307.19, height: 411.46 },
  },
  {
    key: 'serum',
    name: 'SOOTHING SERUM',
    type: '수딩 세럼 · 50ml',
    desc: '예민해진 피부를 편안하게 가라\n앉히고 가볍게 스며듭니다.',
    tags: ['#산뜻한흡수', '#예민피부진정', '#수분충전'],
    image: 'img/serum.webp',
    crop: { left: -11.64, top: -8.55, width: 320.25, height: 428.96 },
  },
  {
    key: 'cream',
    name: 'SOOTHING CREAM',
    type: '수딩 크림 · 50ml',
    desc: '앞 단계의 수분을 붙잡아 두고\n피부 장벽을 보호합니다.',
    tags: ['#부드러운 보습', '#장벽케어', '#수분잠금'],
    image: 'img/cream.webp',
    crop: { left: -22.93, top: 0, width: 352, height: 471 },
  },
];

// 원(270 × 270) 안의 제품 위치
export const ROUTINE_STEPS = [
  {
    key: 'toner',
    image: 'img/detail-step-toner.webp',
    alt: '수딩 토너',
    box: { left: 108.27, top: 28.07, width: 53.2, height: 216.27 },
    desc: '화장솜에 덜어 피부결을 따라\n부드럽게 닦아주세요.',
  },
  {
    key: 'serum',
    image: 'img/detail-step-serum.webp',
    alt: '수딩 세럼',
    box: { left: 108.35, top: 48.12, width: 54.71, height: 175.39 },
    desc: '토너 후 2~3방울을 손바닥에 덜어\n얼굴 전체에 펴 발라주세요.',
  },
  {
    key: 'cream',
    image: 'img/detail-step-cream.webp',
    alt: '수딩 크림',
    box: { left: 69.5, top: 65.5, width: 132.33, height: 139.01 },
    desc: '적당량을 덜어 피부결을 따라 펴\n바른 뒤 가볍게 감싸주세요.',
  },
];

// crop: 웹 467 × 600 / cropMobile: 모바일 120 × 180 기준
export const INGREDIENTS = [
  {
    key: 'oil',
    name: '티트리 잎 오일',
    desc: '호주에서 온 티트리 잎에서 얻은 오일로, 라인 전체의 중심이 됩니다.',
    image: 'img/detail-tea-tree-oil.webp',
    crop: { left: -16.73, top: -37.4, width: 563.56, height: 754.86 },
    cropMobile: { left: -10.13, top: -2.78, width: 156.46, height: 209.57 },
  },
  {
    key: 'panthenol',
    name: '판테놀',
    desc: '건조하고 예민해진 피부에 촉촉함을 더합니다.',
    image: 'img/detail-panthenol.webp',
    crop: { left: -27, top: -35, width: 513, height: 688 },
    cropMobile: { left: -12.33, top: -2.81, width: 142.52, height: 190.89 },
    flip: true,
  },
  {
    key: 'allantoin',
    name: '알란토인',
    desc: '거칠어진 피부를 부드럽게 가꿉니다.',
    image: 'img/detail-allantoin.webp',
    crop: { left: -188.9, top: -244.94, width: 656.63, height: 879.51 },
    cropMobile: { left: -55.25, top: -63.64, width: 182.3, height: 244.18 },
  },
];
