// 헤더 메뉴 — page는 다른 페이지, section은 메인 페이지의 섹션으로 이동, 둘 다 없으면 준비 중 안내
export const NAV_ITEMS = [
  { label: 'Products', page: 'products/' },
  { label: 'Gift', page: 'gift/' },
  { label: 'About', section: '#about' },
  { label: 'Tea ware' },
];

export const HERO = {
  title: ['오직,', '나를 위한 시간'],
  desc: ['하루 중 온전히 나에게만 속하는 시간을 위해.', '카페인 없이 향으로만 채우는 네 가지 쉼.'],
};

// 문단별 줄 목록
export const STORY = [
  ['쉼표는 끝이 아니라', '잠시 멈추는 자리입니다'],
  ['문장 속 쉼표처럼, 하루에도 잠시 멈추는 자리가 필요합니다.', 'ONLY,는 그 짧은 틈을 위해 만들어진 무카페인 허브티입니다.'],
  ['카페인 없이 향과 온기만으로 채우는 시간.', '오늘 필요한 쉼의 결을 따라 한 잔을 고르세요.'],
];

// color: 이름과 설명 사이 세로선
export const HERBS = [
  { key: 'peppermint', en: 'Clear · Peppermint', ko: '클리어 · 페퍼민트', desc: '머리를 맑게 정리하는 서늘한 끝맛', color: '#9CB981' },
  { key: 'chamomile', en: 'Calm · Chamomile', ko: '캄 · 캐모마일', desc: '하루의 긴장을 풀어주는 부드러운 온기', color: '#947F46' },
  { key: 'rooibos', en: 'Warm · Rooibos', ko: '웜 · 루이보스', desc: '깊고 둥근 맛으로 하루를 닫는 시간', color: '#CD785C' },
  { key: 'caramel', en: 'Soft · Cream Caramel', ko: '소프트 · 크림카라멜', desc: '은은한 단맛이 오래 남는 오후', color: '#9D7352' },
];

// tint: 글자 배경 그라데이션 (웹) / tintMobile: 모바일에서 사진 위에 덮는 색
export const STEPS = [
  { no: 1, ko: '95℃의 물 250ml를 티백 하나에 부어 주세요.', en: 'Pour 250ml of water at 95°C over one tea bag.', tint: ['rgba(250,248,245,0.12)', '#FAEBDC'], tintMobile: '#FAEBDC' },
  { no: 2, ko: '3~5분간 우린 뒤 티백을 건져내세요.', en: 'Steep for 3 to 5 minutes, then remove.', tint: ['rgba(250,248,245,0.74)', '#FFF4E1'], tintMobile: '#FFF4E1' },
  { no: 3, ko: '취향에 따라 시간을 조절해 주세요.', en: 'Adjust the time to your preference.', tint: ['rgba(250,248,245,0.76)', '#E9D6C7'], tintMobile: '#F1DED0' },
];

// page가 있는 제품만 제품 페이지로 이동하고, 나머지는 준비 중 안내
export const PRODUCTS = [
  { key: 'clear', en: 'Clear · Peppermint', ko: '클리어 · 페퍼민트', page: 'products/' },
  { key: 'calm', en: 'Calm · Chamomile', ko: '캄 · 캐모마일' },
  { key: 'soft', en: 'Soft · Cream Caramel', ko: '소프트 · 크림카라멜' },
  { key: 'warm', en: 'Warm · Rooibos', ko: '웜 · 루이보스' },
];

export const COMPANY = [
  ['대표', '김유진'],
  ['사업자등록번호', '000-00-00000'],
  ['주소', '울산광역시 동구 전하로 55'],
  ['TEL', '052 - 000 - 0000'],
  ['E-Mail', 'only@example.com'],
];

export const DISCLAIMER = '본 사이트는 포트폴리오용으로 제작한 가상 브랜드입니다.';
