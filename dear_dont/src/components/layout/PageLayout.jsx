import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import Snackbar from '@mui/material/Snackbar';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import TabBar from './TabBar.jsx';
import { NoticeContext } from '../../hooks/useNotice.js';
import { COLORS, FRAME_MAX, TAB_BAR_HEIGHT } from '../../theme.js';

// 공통 틀: 휴대폰 폭의 화면을 가운데에 두고 헤더·푸터·하단 탭을 붙인다
export default function PageLayout({ hasBack, children }) {
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);
  const showNotice = useCallback(() => setIsNoticeOpen(true), []);

  return (
    <NoticeContext.Provider value={showNotice}>
      <Box
        sx={{
          position: 'relative',
          maxWidth: FRAME_MAX,
          minHeight: '100vh',
          mx: 'auto',
          overflowX: 'clip',
          bgcolor: COLORS.page,
          boxShadow: '0 0 40px rgba(69, 40, 16, 0.08)',
        }}
      >
        <Header hasBack={hasBack} />
        {/* flow-root: 첫 섹션의 위쪽 여백이 바깥으로 새어 나가지 않게 */}
        <Box component="main" sx={{ display: 'flow-root' }}>
          {children}
        </Box>
        <Footer />
        <TabBar />
      </Box>
      <Snackbar
        open={isNoticeOpen}
        onClose={(_, reason) => reason !== 'clickaway' && setIsNoticeOpen(false)}
        autoHideDuration={2500}
        message="준비 중인 화면이에요 🍩"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ bottom: { xs: TAB_BAR_HEIGHT + 8 }, left: { xs: '50%' }, right: { xs: 'auto' }, transform: 'translateX(-50%)' }}
        slotProps={{ content: { sx: { minWidth: 0, flexGrow: 0, whiteSpace: 'nowrap', bgcolor: COLORS.brown, borderRadius: '24px' } } }}
      />
    </NoticeContext.Provider>
  );
}
