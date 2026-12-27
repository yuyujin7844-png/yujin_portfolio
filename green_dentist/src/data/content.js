// 헤더 메뉴 — section: 메인 페이지의 섹션, page: 다른 페이지, 둘 다 없으면 안내 문구(예약 페이지 없음)
export const NAV_ITEMS = [
  { label: '병원소개', section: '#promise' },
  { label: '의료진', section: '#doctor' },
  { label: '진료과목', page: 'treatment/' },
  { label: '진료안내', section: '#location' },
  { label: '온라인 예약' },
];

export const PHONE = '052.123.1234';
export const PHONE_HREF = 'tel:052-123-1234';

export const TREATMENTS = [
  { key: 'kids', title: '소아치과', desc: '아이가 치과를 무서워하지 않도록, 눈높이에 맞춰 진료합니다.' },
  { key: 'conserve', title: '보존치료', desc: '충치, 신경치료처럼 내 치아를 지키는 치료입니다' },
  { key: 'ortho', title: '치아교정', desc: '고르지 않은 치열을 바르게, 투명교정도 가능합니다.' },
  { key: 'aesthetic', title: '심미치료', desc: '미백, 라미네이트로 더 밝고 고른 미소를 만듭니다' },
  { key: 'implant', title: '임플란트', desc: '빠진 치아를 자연치아처럼 단단하게 되살립니다.', page: 'treatment/' },
];

// tint: 사진 위에 얹는 연두색 막 (웹 / 모바일)
export const PROMISES = [
  { no: '01', title: '편안함', desc: '치료 중 불편하면 언제든 멈추고, 마취부터\n진료까지 한 단계씩 확인하며 진행합니다.', tint: ['rgba(245,252,214,0.18)', 'rgba(245,252,214,0.18)'] },
  { no: '02', title: '투명함', desc: '내 치아 상태와 치료 방법, 예상 비용까지\n이해하실 때까지 설명드린 뒤 시작합니다.', tint: ['transparent', 'transparent'] },
  { no: '03', title: '꼼꼼함', desc: '치료 후 정기 검진 일정을 안내해 드리고,\n다시 아프지 않도록 끝까지 관리합니다.', tint: ['rgba(245,252,214,0.26)', 'rgba(245,252,214,0.42)'] },
  { no: '04', title: '청결함', desc: '모든 진료 기구는 1인 1세트로 사용하고,\n사용 후에는 철저한 멸균 과정을 거칩니다.', tint: ['rgba(245,252,214,0.2)', 'rgba(245,252,214,0.2)'] },
];

export const MACHINES = [
  {
    key: 'ct',
    no: '01',
    title: '3D CT (콘빔 CT)',
    sub: '치아와 뼈를 입체로 정확하게',
    desc: ['일반 엑스레이로는 보기 어려운 치아 뿌리, 잇몸뼈, 신경의 위치까지 3차원으로 확인합니다.', '임플란트처럼 정밀함이 필요한 치료의 시작입니다.'],
  },
  {
    key: 'scanner',
    no: '02',
    title: '구강 스캐너',
    sub: '본뜨기 없이, 스캔 한 번으로',
    desc: ['입안 가득 재료를 물고 기다리던 본뜨기 대신, 작은 스캐너로 치아를 빠르게 촬영해 디지털로 본을 뜹니다.', '구역질이 심한 분이나 아이들도 편안합니다.'],
  },
  {
    key: 'anesthesia',
    no: '03',
    title: '디지털 마취기',
    sub: '마취도 천천히, 부드럽게',
    desc: ['컴퓨터가 마취액을 일정한 속도와 압력으로 천천히 주입해, 주사할 때의 따끔함과 부담을 줄여줍니다.'],
  },
];

export const DOCTORS = [
  {
    key: 'jung',
    image: 'img/doctor-1.webp',
    role: '대표원장',
    name: '정하준',
    quote: '"내 가족에게 하지 않을 치료는 권하지 않습니다."',
    intro: ['치료보다 먼저 이야기를 듣습니다. 아이부터 어르신까지,', '오래 믿고 다닐 수 있는 동네 치과가 되겠습니다.'],
    education: ['OO대학교 치과대학 졸업', 'OO대학교 치과병원 인턴 수료', 'OO대학교 치과병원 치과보철과 레지던트 수료', '보건복지부 인증 치과보철과 전문의'],
    career: ['전) OO대학교 치과병원 임상강사', '현) 그린치과의원 대표원장', '대한치과보철학회 정회원', '대한구강악안면임플란트학회 정회원'],
  },
  {
    key: 'han',
    image: 'img/doctor-2.webp',
    role: '교정과 원장',
    name: '한서윤',
    quote: '"웃는 얼굴이 자연스러워질 때까지 함께하겠습니다."',
    intro: ['교정은 짧게는 1년, 길게는 몇 년을 함께하는 진료입니다.', '처음 상담부터 마지막 유지 관리까지 같은 마음으로 곁에 있겠습니다.'],
    education: ['OO대학교 치과대학 졸업', 'OO대학교 치과병원 인턴 수료', 'OO대학교 치과병원 치과교정과 레지던트 수료', '보건복지부 인증 치과교정과 전문의'],
    career: ['전) OO대학교 치과병원 교정과 외래교수', '현) 그린치과의원 원장', '대한치과교정학회 정회원', '대한설측교정학회 정회원'],
  },
  {
    key: 'yoon',
    image: 'img/doctor-3.webp',
    imageMobile: 'img/m-doctor-3.webp',
    role: '소아치과 원장',
    name: '윤도현',
    quote: '"치과가 무섭지 않은 곳이라는 걸 아이에게 먼저 알려주고 싶습니다."',
    intro: ['아이의 첫 치과 기억이 평생의 치아 건강을 좌우합니다.', '서두르지 않고, 아이의 속도에 맞춰 천천히 진료하겠습니다.'],
    education: ['OO대학교 치과대학 졸업', 'OO대학교 치과병원 인턴 수료', 'OO대학교 치과병원 소아치과 레지던트 수료', '보건복지부 인증 소아치과 전문의'],
    career: ['전) OO대학교 치과병원 소아치과 임상강사', '현) 그린치과의원 원장', '대한소아치과학회 정회원', '대한장애인치과학회 정회원'],
  },
];

export const HOURS = [
  { day: '평일', time: '09:30 - 20:30' },
  { day: '토요일', time: '09:30 - 16:30' },
  { day: '점심', time: '13:00 - 14:00' },
];

export const SNS = [
  { key: 'insta', label: '인스타그램', w: 24, h: 24 },
  { key: 'youtube', label: '유튜브', w: 28, h: 28 },
  { key: 'facebook', label: '페이스북', w: 24, h: 24 },
  { key: 'blog', label: '블로그', w: 24, h: 24 },
];
