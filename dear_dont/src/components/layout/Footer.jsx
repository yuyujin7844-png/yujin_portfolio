import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Logo from '../ui/Logo.jsx';
import { COLORS } from '../../theme.js';
import { COMPANY, SNS } from '../../data/site.js';
import { asset } from '../../utils/asset.js';

export default function Footer() {
  return (
    // 아래 여백은 고정된 하단 탭에 가려지는 만큼
    <Box component="footer" sx={{ bgcolor: COLORS.cream, pt: '35px', pb: '116px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Logo width={101} height={48} />
      <Box sx={{ mt: '26px', display: 'grid', rowGap: '6px', px: 1 }}>
        {COMPANY.map((items) => (
          <Typography key={items[0]} sx={{ display: 'flex', justifyContent: 'center', columnGap: '14px', fontSize: 12, lineHeight: '14px', color: COLORS.brown, textAlign: 'center' }}>
            {items.map((text) => (
              <span key={text}>{text}</span>
            ))}
          </Typography>
        ))}
      </Box>
      {/* 가상 브랜드라 연결할 SNS 계정이 없어 아이콘만 표시 */}
      <Box sx={{ mt: '29px', display: 'flex', alignItems: 'center', gap: '17px' }}>
        {SNS.map(({ label, src, size }) => (
          <Box key={label} component="img" src={asset(src)} alt={label} sx={{ width: size, height: size }} />
        ))}
      </Box>
    </Box>
  );
}
