import PageLayout from '../components/layout/PageLayout.jsx';
import HeroSection from '../sections/HeroSection.jsx';
import MyPickSection from '../sections/MyPickSection.jsx';
import EventSection from '../sections/EventSection.jsx';

export default function HomePage() {
  return (
    <PageLayout>
      <HeroSection />
      <MyPickSection />
      <EventSection />
    </PageLayout>
  );
}
