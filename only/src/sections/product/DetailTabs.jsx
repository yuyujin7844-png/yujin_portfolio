import TabNav from '../../components/ui/TabNav.jsx';

// 상품 상세만 만들어져 있어 후기는 안내 문구, 정보고시는 아래 제품 정보로 이동한다
export default function DetailTabs({ onNotice }) {
  const tabs = [
    { label: '상품 상세', current: true, href: '#detail' },
    { label: '상품 후기', onClick: () => onNotice('상품 후기는 준비 중이에요.') },
    { label: '상품 정보고시', href: '#info' },
  ];

  return (
    <TabNav
      label="상품 안내"
      tabs={tabs}
      sx={{ pt: { xs: '18px', md: '56px', lg: '72px', xl: '165px' } }}
      navSx={{ gap: { xs: '24px', md: '28px' } }}
      tabSx={{ px: { xs: '10px', md: '26px' } }}
    />
  );
}
