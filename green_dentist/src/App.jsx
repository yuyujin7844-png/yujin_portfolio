import { useState } from 'react';
import { Box, Snackbar } from '@mui/material';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import QuickMenu from './components/layout/QuickMenu.jsx';
import HeroSection from './sections/HeroSection.jsx';
import TreatmentSection from './sections/TreatmentSection.jsx';
import PromiseSection from './sections/PromiseSection.jsx';
import EquipmentSection from './sections/EquipmentSection.jsx';
import DoctorSection from './sections/DoctorSection.jsx';
import LocationSection from './sections/LocationSection.jsx';

export default function App() {
  const [notice, setNotice] = useState(false);
  // 예약·로그인·SNS처럼 연결할 페이지가 없는 버튼은 안내 문구를 띄운다
  const showNotice = () => setNotice(true);

  return (
    <>
      <Header onNotice={showNotice} />
      <Box component="main">
        <HeroSection onReserve={showNotice} />
        <TreatmentSection />
        <PromiseSection />
        <EquipmentSection />
        <DoctorSection />
        <LocationSection />
      </Box>
      <Footer onNotice={showNotice} />
      <QuickMenu onReserve={showNotice} />
      <Snackbar
        open={notice}
        autoHideDuration={3000}
        onClose={() => setNotice(false)}
        message="포트폴리오용 가상 병원이라 실제로 연결되지 않아요."
        sx={{ bottom: { xs: 116, lg: 24 } }}
      />
    </>
  );
}
