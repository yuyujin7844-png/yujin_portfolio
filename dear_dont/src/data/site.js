// 포트폴리오용 가상 브랜드 정보 (이메일은 공개 페이지라 예시 주소로 넣음)
export const COMPANY = [
  ['상호명: 디어도넛', '대표자: 김유진'],
  ['사업장 주소: 울산광역시 동구 전하로35 101동 305호'],
  ['연락처: 010-1234-5678'],
  ['통신판매업신고번호: 2026_울산_11111호'],
  ['대표자이메일: deardonut@example.com'],
];

export const SNS = [
  { label: '인스타그램', src: 'ic/insta.svg', size: 20 },
  { label: '트위터', src: 'ic/twit.svg', size: 22 },
  { label: '페이스북', src: 'ic/face.svg', size: 20 },
  { label: '유튜브', src: 'ic/youtube.svg', size: 30 },
];

// 하단 탭. left: 시안에서 아이콘 중심의 가로 위치, page가 없으면 아직 화면이 없는 메뉴
export const TABS = [
  { label: 'Home', src: 'ic/home.svg', page: '', left: '10%', iconCenter: 67, width: 36, height: 36 },
  { label: 'Coupon', src: 'ic/coupon.svg', left: '28.2%', iconCenter: 67, width: 29, height: 20 },
  { label: 'Order', src: 'img/nav-donut.webp', page: 'menu/', left: '50%', iconCenter: 47, width: 66, height: 66 },
  { label: 'Shopping', src: 'ic/bag.svg', left: '69.44%', iconCenter: 67, width: 26, height: 30 },
  { label: 'My page', src: 'ic/my.svg', left: '88.06%', iconCenter: 70, width: 24, height: 28 },
];
