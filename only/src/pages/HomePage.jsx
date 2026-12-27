import PageLayout from '../components/layout/PageLayout.jsx';
import HeroSection from '../sections/HeroSection.jsx';
import AboutSection from '../sections/AboutSection.jsx';
import MomentsSection from '../sections/MomentsSection.jsx';
import StepsSection from '../sections/StepsSection.jsx';
import CollectionSection from '../sections/CollectionSection.jsx';
import useScrollToHash from '../hooks/useScrollToHash.js';

export default function HomePage() {
  useScrollToHash();

  return (
    <PageLayout>
      {(showNotice) => (
        <>
          <HeroSection />
          <AboutSection onNotice={showNotice} />
          <MomentsSection />
          <StepsSection />
          <CollectionSection onNotice={showNotice} />
        </>
      )}
    </PageLayout>
  );
}
