// 제품 페이지(클리어 페퍼민트) 문구와 가격
export const PRODUCT = {
  label: '[ONLY Tin Case Set _ Peppermint tea]',
  en: 'Clear PEPPERMINT',
  ko: '클리어 페퍼민트',
  size: '2g * 30EA',
  rating: '4.9',
  reviews: 210,
  price: 35000,
  point: '350P 적립',
  shipping: '2,500원',
  shippingNote: '(30,000원 이상 무료 배송)',
};

export const won = (value) => `${value.toLocaleString('ko-KR')}원`;

// 제품 사진 — fit이 없으면 칸을 꽉 채운다. 첫 사진은 모바일에서 살짝 확대 (시안 382/360)
export const GALLERY = [
  { src: 'img/pd-clear-set.webp', alt: '클리어 페퍼민트 틴 케이스의 옆면과 앞면', zoom: 1.06 },
  { src: 'img/pd-tin.webp', alt: '티백이 담긴 틴 케이스와 페퍼민트 잎', position: '66% 50%' },
  { src: 'img/pd-leaf.webp', alt: '린넨 천 앞에 놓인 틴 케이스와 페퍼민트 잎' },
  { src: 'img/pd-teabag.webp', alt: 'ONLY, 태그가 달린 페퍼민트 티백' },
];

// values: [영문, 한글] 목록
export const INFO_ROWS = [
  {
    en: 'INGREDIENTS',
    ko: '제품 정보',
    values: [
      ['Peppermint leaves 100%', '페퍼민트 잎 100%'],
      ['Caffeine Zero', '무카페인'],
    ],
  },
  { en: 'NET WEIGHT', ko: '내용량', values: [['60g / 30 tea bags', '60g / 티백 30개입']] },
  { en: 'STORAGE', ko: '보관방법', values: [['Store in a cool, dry place.', '직사광선을 피해 서늘한 곳에 보관하세요.']] },
];
