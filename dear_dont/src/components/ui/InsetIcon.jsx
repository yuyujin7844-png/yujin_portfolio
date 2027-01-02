import Box from '@mui/material/Box';
import { asset } from '../../utils/asset.js';

// 시안의 아이콘 틀(size) 안에 SVG 조각을 제자리에 놓는다
export default function InsetIcon({ width, height = width, parts, sx }) {
  return (
    <Box aria-hidden sx={{ position: 'relative', width, height, flexShrink: 0, ...sx }}>
      {parts.map(({ src, inset }) => (
        <Box key={src} sx={{ position: 'absolute', inset }}>
          <Box component="img" src={asset(src)} alt="" sx={{ width: '100%', height: '100%' }} />
        </Box>
      ))}
    </Box>
  );
}
