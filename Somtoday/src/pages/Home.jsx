import { useEffect } from 'react';
import { Box } from '@mui/material';
import { BOTTOM_BAR_HEIGHT } from '../theme.js';
import Header from '../components/layout/Header.jsx';
import MobileHeader from '../components/layout/MobileHeader.jsx';
import MobileBottomBar from '../components/layout/MobileBottomBar.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingMenu from '../components/layout/FloatingMenu.jsx';
import HeroSection from '../sections/HeroSection.jsx';
import AboutSection from '../sections/AboutSection.jsx';
import ConceptSection from '../sections/ConceptSection.jsx';
import ReviewSection from '../sections/ReviewSection.jsx';

export default function Home() {
  // 다른 페이지에서 #review 같은 주소로 들어오면, 화면이 그려진 뒤 해당 섹션으로 이동
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <Box sx={{ position: 'relative', overflowX: 'hidden', pb: { xs: BOTTOM_BAR_HEIGHT, tablet: 0 } }}>
      <Header />
      <MobileHeader />
      <Box component="main">
        <HeroSection />
        <AboutSection />
        <ConceptSection />
        <ReviewSection />
      </Box>
      <Footer />
      <FloatingMenu />
      <MobileBottomBar />
    </Box>
  );
}
