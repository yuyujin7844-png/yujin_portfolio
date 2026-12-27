import PageLayout from './components/layout/PageLayout.jsx';
import HeroSection from './sections/HeroSection.jsx';
import TreatmentSection from './sections/TreatmentSection.jsx';
import PromiseSection from './sections/PromiseSection.jsx';
import EquipmentSection from './sections/EquipmentSection.jsx';
import DoctorSection from './sections/DoctorSection.jsx';
import LocationSection from './sections/LocationSection.jsx';
import useScrollToHash from './hooks/useScrollToHash.js';

export default function App() {
  useScrollToHash();

  return (
    <PageLayout>
      {(showNotice) => (
        <>
          <HeroSection onReserve={showNotice} />
          <TreatmentSection />
          <PromiseSection />
          <EquipmentSection />
          <DoctorSection />
          <LocationSection />
        </>
      )}
    </PageLayout>
  );
}
