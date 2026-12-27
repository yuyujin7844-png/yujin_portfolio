import PageLayout from '../components/layout/PageLayout.jsx';
import { BUY_BAR_HEIGHT } from '../components/ui/BuyBar.jsx';
import SummarySection from '../sections/product/SummarySection.jsx';
import DetailTabs from '../sections/product/DetailTabs.jsx';
import TinCaseSection from '../sections/product/TinCaseSection.jsx';
import LeafSection from '../sections/product/LeafSection.jsx';
import InfoSection from '../sections/product/InfoSection.jsx';
import TeaBagSection from '../sections/product/TeaBagSection.jsx';
import LineupSection from '../sections/product/LineupSection.jsx';
import BrewSection from '../sections/product/BrewSection.jsx';
import AnotherSection from '../sections/product/AnotherSection.jsx';

// 제품 상세 — 클리어 페퍼민트
export default function ProductPage() {
  return (
    <PageLayout current="Products" bottomSpace={BUY_BAR_HEIGHT}>
      {(showNotice) => (
        <>
          <SummarySection onNotice={showNotice} />
          <DetailTabs onNotice={showNotice} />
          <TinCaseSection />
          <LeafSection />
          <InfoSection />
          <TeaBagSection />
          <LineupSection />
          <BrewSection />
          <AnotherSection onNotice={showNotice} />
        </>
      )}
    </PageLayout>
  );
}
