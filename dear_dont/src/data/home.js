// 아이콘 조각의 inset은 시안에서 아이콘 틀(size) 안에 놓인 위치
export const ORDER_TYPES = [
  { label: '픽업 주문', size: 48, parts: [{ src: 'ic/pickup.svg', inset: '11.46% 14.06% 14.11% 11.46%' }] },
  { label: '배달 주문', size: 47, parts: [{ src: 'ic/delivery.svg', inset: '15.58% 11.44% 16.33% 11.44%' }] },
  {
    label: '대량 주문',
    size: 60,
    parts: [
      { src: 'ic/bulk-1.svg', inset: '32.73% 10.1% 21.04% 43.25%' },
      { src: 'ic/bulk-2.svg', inset: '17.17% 46.83% 36.59% 7.89%' },
    ],
  },
];

export const USER_NAME = '김유진';

export const MY_STATUS = [
  { label: '스탬프', value: '1', total: '10', size: 40, center: 26, parts: [{ src: 'ic/stamp.svg', inset: '0 7.03%' }] },
  { label: '쿠폰', value: '2', isNew: true, size: 45, center: 28.5, parts: [{ src: 'ic/voucher.svg', inset: '18.7% 4.14%' }] },
  { label: '알림', value: '4', isNew: true, size: 34, center: 29, parts: [{ src: 'ic/bell.svg', inset: '0 4.16%' }] },
];

// donut: 누르면 메뉴 소개 페이지에서 해당 메뉴 설명이 열린다
export const MY_PICKS = [
  { id: 'milk', lines: ['우유크림'], img: 'img/milk-cream.webp', flip: true, donut: 'milk-cream' },
  { id: 'pink', lines: ['파스텔 핑크'], img: 'img/pastel-pink.webp', donut: 'pastel-pink' },
  { id: 'americano-1', lines: ['아이스', '아메리카노'], img: 'img/americano.webp' },
  { id: 'americano-2', lines: ['아이스', '아메리카노'], img: 'img/americano.webp' },
];

// 문구 조각: [글자, 강조 여부] / 그림 위치: 카드 오른쪽·위쪽 기준 (시안 값)
export const EVENTS = [
  {
    id: 'pickup',
    bg: 'eventYellow',
    accent: 'brown',
    px: '7px',
    top: '25px',
    fontSize: 18,
    lines: [
      [['첫 픽업', true], [' 주문 시']],
      [['도넛 4개 팩 '], ['20% 할인!', true]],
    ],
    note: '디어도넛 모바일 픽업 첫 이용 고객 한정',
    date: '기간: 08.01 - 상시 진행',
    dateBottom: 16,
    circle: { src: 'ic/circle-yellow.svg', top: 13, height: 107 },
    images: [{ src: 'img/donut-stack.webp', right: 40, top: 9, width: 60, height: 124 }],
  },
  {
    id: 'stamp',
    bg: 'eventPink',
    accent: 'wine',
    px: '9px',
    top: '26px',
    fontSize: 15,
    lines: [[['스탬프 12개', true], [' 모아서']], [['신상 텀블러 '], ['5천원 할인쿠폰', true]], [['받아가세요!']]],
    date: '08.01 - 제품 소진 시 이벤트 종료',
    dateBottom: 22,
    circle: { src: 'ic/circle-pink.svg', top: 14, height: 105 },
    images: [{ src: 'img/tumbler.webp', right: 14, top: 13, width: 146, height: 104 }],
  },
  {
    id: 'drink',
    bg: 'eventBlue',
    accent: 'blue',
    px: '12px',
    top: '25px',
    fontSize: 15,
    lines: [[['오후 2시부터 6시', true]], [['올 여름 신상 음료를']], [['30% 할인', true], ['으로 만나보세요!']]],
    date: '08.03 - 08.31',
    dateBottom: 23,
    circle: { src: 'ic/circle-blue.svg', top: 14, height: 105 },
    images: [
      { src: 'img/ade-blue.webp', right: 59, top: 11, width: 107, height: 102 },
      { src: 'img/ade-yellow.webp', right: -20, top: 18, width: 94, height: 94 },
      { src: 'img/ade-green.webp', right: 27, top: 11, width: 85, height: 108 },
    ],
  },
];
