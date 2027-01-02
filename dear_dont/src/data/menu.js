export const MENU_TABS = ['Donuts', 'Drinks', 'Cake', 'Shop'];

// 시안에 값이 정해지지 않은 항목(000, 00/00)은 시안 표기 그대로 둔다
export const NUTRITION = [
  '1회 제공량 000g',
  '총 제공량 1회',
  '열량(Kcal) 000Kcal',
  '당류(g/%) 00/00',
  '단백질(g/%) 00/00',
  '포화지방(g/%) 00/00',
  '나트륨(g/%) 00/00',
];

// flip: 시안에서 좌우를 뒤집어 쓴 사진
// 상세 문구는 쿠키 앤 크림만 시안에 있고, 나머지는 같은 형식으로 임의로 작성함
export const DONUTS = {
  'pastel-pink': {
    name: '파스텔 핑크',
    en: 'Pastel Pink',
    img: 'img/pastel-pink.webp',
    desc: '달콤한 핑크 글레이즈를 도톰하게 입히고 알록달록한 스프링클을 가득 뿌려, 한입마다 기분까지 화사해지는 디어도넛의 대표 메뉴입니다.',
    allergy: '계란(Egg), 우유(Milk), 대두(Soy), 밀(Wheat) 함유',
    origin: '밀가루(밀: 미국, 캐나다산), 식물성유지(인도네시아산)',
  },
  'choco-crunch': {
    name: '초코 크런치',
    en: 'Choco Crunch',
    img: 'img/choco-crunch.webp',
    desc: '진한 초콜릿 글레이즈 위에 바삭한 초코 크런치를 아낌없이 올려, 깊은 카카오 풍미와 경쾌한 식감을 함께 즐길 수 있는 메뉴입니다.',
    allergy: '계란(Egg), 우유(Milk), 대두(Soy), 밀(Wheat) 함유',
    origin: '밀가루(밀: 미국, 캐나다산), 식물성유지(인도네시아산)',
  },
  'raspberry-jam-boom': {
    name: '라즈베리 잼 붐',
    en: 'Raspberry jam Boom',
    img: 'img/raspberry.webp',
    flip: true,
    desc: '폭신한 도넛 속에 새콤달콤한 라즈베리 잼을 가득 채우고, 상큼한 라즈베리 크림을 올려 마무리한 메뉴입니다.',
    allergy: '계란(Egg), 우유(Milk), 대두(Soy), 밀(Wheat) 함유',
    origin: '밀가루(밀: 미국, 캐나다산), 식물성유지(인도네시아산)',
  },
  'cookie-cream': {
    name: '쿠키 앤 크림',
    en: 'Cookie and Cream',
    detailEn: 'Cookie & Cream',
    img: 'img/cookie-cream.webp',
    flip: true,
    desc: '부드러운 화이트 글레이즈 위에 바삭하고 쌉싸름한 블랙 쿠키를 듬뿍 얹어, 입안 가득 진한 달콤함과 바삭한 식감을 동시에 즐길 수 있는 디어도넛의 인기 메뉴입니다.',
    allergy: '계란(Egg), 우유(Milk), 대두(Soy), 밀(Wheat), 돼지고기(Pork) 함유',
    origin: '밀가루(밀: 미국, 캐나다산), 식물성유지(인도네시아산), 쿠키분태(미국산), 가공유크림(스위스산)',
  },
  'milk-cream': {
    name: '우유크림',
    en: 'Milk Cream',
    img: 'img/milk-cream.webp',
    flip: true,
    desc: '눈처럼 고운 슈가파우더를 입힌 폭신한 도넛에 고소하고 부드러운 우유크림을 가득 채워, 담백한 달콤함이 오래 남는 메뉴입니다.',
    allergy: '계란(Egg), 우유(Milk), 대두(Soy), 밀(Wheat) 함유',
    origin: '밀가루(밀: 미국, 캐나다산), 식물성유지(인도네시아산), 가공유크림(스위스산)',
  },
};

// 시안의 카드 순서 (파스텔 핑크가 두 번 나옴)
export const DONUT_ORDER = ['pastel-pink', 'choco-crunch', 'raspberry-jam-boom', 'cookie-cream', 'milk-cream', 'pastel-pink'];
