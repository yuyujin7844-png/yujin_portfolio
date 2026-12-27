import PageLayout from '../components/layout/PageLayout.jsx';
import BuyBar, { BUY_BAR_HEIGHT } from '../components/ui/BuyBar.jsx';
import GiftHeroSection from '../sections/gift/GiftHeroSection.jsx';
import GiftTabs from '../sections/gift/GiftTabs.jsx';
import InsideSection from '../sections/gift/InsideSection.jsx';
import OpeningSection from '../sections/gift/OpeningSection.jsx';
import WrappingSection from '../sections/gift/WrappingSection.jsx';

// 기프트 — 허브티 세트
export default function GiftPage() {
  return (
    <PageLayout current="Gift" bottomSpace={BUY_BAR_HEIGHT}>
      {(showNotice) => (
        <>
          <GiftHeroSection onNotice={showNotice} />
          <GiftTabs onNotice={showNotice} />
          <InsideSection onNotice={showNotice} />
          <OpeningSection />
          <WrappingSection />
          <BuyBar mobileOnly label="선물하기" onNotice={showNotice} />
        </>
      )}
    </PageLayout>
  );
}
