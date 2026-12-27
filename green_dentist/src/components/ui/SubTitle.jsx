import { Typography } from '@mui/material';
import { COLORS } from '../../theme.js';

const SIZES = {
  large: { xs: 26, md: 34, lg: 38, xl: 48 },
  faq: { xs: 20, md: 34, lg: 38, xl: 48 },
  medium: { xs: 20, md: 28, lg: 30, xl: 36 },
};

// 진료과목 페이지의 가운데 정렬 올리브색 제목
export default function SubTitle({ size = 'medium', children }) {
  return (
    <Typography component="h2" sx={{ fontSize: SIZES[size], fontWeight: 500, color: COLORS.olive, textAlign: 'center' }}>
      {children}
    </Typography>
  );
}
