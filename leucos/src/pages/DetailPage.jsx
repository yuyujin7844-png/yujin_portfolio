import { useState } from 'react';
import { Box, Snackbar, Typography } from '@mui/material';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import MobilePurchaseBar from '../components/layout/MobilePurchaseBar.jsx';
import ScrollTopButton from '../components/layout/ScrollTopButton.jsx';
import PurchaseSection from '../sections/detail/PurchaseSection.jsx';
import DetailTabs from '../sections/detail/DetailTabs.jsx';
import IntroSection from '../sections/detail/IntroSection.jsx';
import CareSection from '../sections/detail/CareSection.jsx';
import RoutineSection from '../sections/detail/RoutineSection.jsx';
import TransparencySection from '../sections/detail/TransparencySection.jsx';
import { COLORS } from '../theme.js';
import { TABS } from '../data/detail.js';

// 세트 구매 페이지 — 수량은 구매 영역(웹)과 하단 시트(모바일)가 함께 쓴다
export default function DetailPage() {
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('info');
  const [notice, setNotice] = useState(false);
  const purchase = { quantity, onQuantityChange: setQuantity, onOrder: () => setNotice(true) };

  return (
    <>
      <Header variant="sub" />
      {/* 모바일: 하단 고정 바(93px)에 내용이 가려지지 않도록 여백 */}
      <Box component="main" sx={{ pb: { xs: '153px', md: 0 } }}>
        <PurchaseSection {...purchase} />
        <DetailTabs value={tab} onChange={setTab} />
        <Box id="detail-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {tab === 'info' ? (
            <>
              <IntroSection />
              <CareSection />
              <RoutineSection />
              <TransparencySection />
            </>
          ) : (
            <Typography sx={{ py: { xs: '100px', md: '160px', lg: '112px', xl: '160px' }, textAlign: 'center', fontSize: { xs: 14, md: 18, lg: 16, xl: 18 }, color: COLORS.body }}>
              {TABS.find((item) => item.key === tab).label}는 준비 중입니다.
            </Typography>
          )}
        </Box>
      </Box>
      <Box sx={{ display: { xs: 'none', md: 'block' } }}>
        <Footer />
      </Box>
      <ScrollTopButton />
      <MobilePurchaseBar {...purchase} />
      <Snackbar
        open={notice}
        autoHideDuration={3000}
        onClose={() => setNotice(false)}
        message="포트폴리오용 가상 브랜드라 실제 구매는 진행되지 않아요."
        sx={{ bottom: { xs: 105, md: 24 } }}
      />
    </>
  );
}
