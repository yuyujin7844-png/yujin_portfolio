import { Box } from '@mui/material';
import { CONTENT_MAX_WIDTH, PAGE_PX } from '../../theme.js';

// 콘텐츠 폭 컨테이너 (웹 1440 / 노트북 1160)
export default function Container({ children, sx }) {
  return (
    <Box sx={{ boxSizing: 'content-box', maxWidth: CONTENT_MAX_WIDTH, mx: 'auto', px: PAGE_PX, ...sx }}>
      {children}
    </Box>
  );
}
