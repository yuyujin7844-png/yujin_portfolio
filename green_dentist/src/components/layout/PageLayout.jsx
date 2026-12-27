import { useState } from 'react';
import { Box, Snackbar } from '@mui/material';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import QuickMenu from './QuickMenu.jsx';

const DEFAULT_NOTICE = '포트폴리오용 가상 병원이라 실제로 연결되지 않아요.';

// 모든 페이지 공통 틀: 헤더 + 본문 + 푸터 + 퀵메뉴 + 안내 문구
// children은 함수로 받아 안내 문구를 띄우는 showNotice를 넘겨준다
export default function PageLayout({ current, children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(DEFAULT_NOTICE);

  // 예약·로그인·SNS처럼 연결할 페이지가 없는 버튼은 안내 문구를 띄운다
  const showNotice = (text) => {
    setMessage(typeof text === 'string' ? text : DEFAULT_NOTICE);
    setOpen(true);
  };

  return (
    <>
      <Header current={current} onNotice={showNotice} />
      <Box component="main">{children(showNotice)}</Box>
      <Footer onNotice={showNotice} />
      <QuickMenu onReserve={showNotice} />
      <Snackbar open={open} autoHideDuration={3000} onClose={() => setOpen(false)} message={message} sx={{ bottom: { xs: 116, lg: 24 } }} />
    </>
  );
}
