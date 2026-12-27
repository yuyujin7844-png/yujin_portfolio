import { useState } from 'react';
import { Box, Snackbar } from '@mui/material';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import ScrollTopButton from './ScrollTopButton.jsx';

const DEFAULT_NOTICE = '준비 중인 메뉴예요.';

// 모든 페이지 공통 틀: 헤더 + 본문 + 푸터 + 맨 위로 버튼 + 안내 문구
// children은 함수로 받아 안내 문구를 띄우는 showNotice를 넘겨준다
// bottomSpace: 모바일에서 화면 아래에 고정된 구매 바가 푸터를 가리지 않게 비워 둘 높이
export default function PageLayout({ current, bottomSpace = 0, children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(DEFAULT_NOTICE);

  // 연결할 페이지가 없는 버튼은 안내 문구를 띄운다
  const showNotice = (text = DEFAULT_NOTICE) => {
    setMessage(text);
    setOpen(true);
  };

  // 바깥을 눌러도 닫지 않는다 (다른 버튼을 눌러 새로 띄운 문구까지 닫히는 것을 막기 위해)
  const close = (_, reason) => reason !== 'clickaway' && setOpen(false);

  return (
    <>
      <Header current={current} onNotice={showNotice} />
      <Box component="main">{children(showNotice)}</Box>
      <Footer />
      <Box sx={{ height: { xs: bottomSpace, md: 0 } }} />
      <ScrollTopButton />
      <Snackbar key={message} open={open} autoHideDuration={3000} onClose={close} message={message} sx={{ bottom: { xs: bottomSpace + 12, md: 24 } }} />
    </>
  );
}
