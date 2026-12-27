import TabNav from '../../components/ui/TabNav.jsx';
import { FONT, JOST } from '../../theme.js';

const OTHERS = ['Single Gift', 'Tea & Ware Set', 'Seasonal Set'];

// 선물 종류 — 허브티 세트만 만들어져 있어 나머지는 안내 문구. 모바일은 옆으로 밀어 보기
export default function GiftTabs({ onNotice }) {
  const tabs = [
    { label: 'Herbal Tea Set', current: true, href: '#inside' },
    ...OTHERS.map((label) => ({ label, onClick: () => onNotice('준비 중인 선물 세트예요.') })),
  ];

  return (
    <TabNav
      label="선물 종류"
      tabs={tabs}
      sx={{ pt: { xs: '24px', md: '40px', lg: '56px', xl: '96px' } }}
      navSx={{ justifyContent: { xs: 'safe center', sm: 'center' }, gap: { xs: '24px', md: '40px', xl: '54px' }, px: { xs: '20px', md: 0 } }}
      tabSx={{ px: { md: '13px' }, pb: { xs: '10px', md: '16px', xl: '20px' }, fontSize: { xs: 14, md: 16, xl: 17 }, '&[aria-current]': { fontFamily: { xs: FONT, md: JOST } } }}
    />
  );
}
