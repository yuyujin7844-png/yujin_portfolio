import PageLayout from '../components/layout/PageLayout.jsx';
import SubHeroSection from '../sections/treatment/SubHeroSection.jsx';
import IntroSection from '../sections/treatment/IntroSection.jsx';
import NeedSection from '../sections/treatment/NeedSection.jsx';
import ProcessSection from '../sections/treatment/ProcessSection.jsx';
import CareSection from '../sections/treatment/CareSection.jsx';
import FaqSection from '../sections/treatment/FaqSection.jsx';

// 진료과목 페이지 (/treatment/) — 임플란트
export default function TreatmentPage() {
  return (
    <PageLayout current="진료과목">
      {(showNotice) => (
        <>
          <SubHeroSection onNotice={showNotice} />
          <IntroSection />
          <NeedSection />
          <ProcessSection />
          <CareSection />
          <FaqSection />
        </>
      )}
    </PageLayout>
  );
}
