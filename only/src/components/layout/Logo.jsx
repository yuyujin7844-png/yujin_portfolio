import { Box } from '@mui/material';
import { asset, sectionUrl } from '../../utils/asset.js';

// 헤더 로고 (시안 308 × 33 비율 그대로 크기만 바뀐다) — white: 어두운 헤더용
export default function Logo({ white = false, sx }) {
  const suffix = white ? '-white' : '';

  return (
    <Box component="a" href={sectionUrl('#top')} aria-label="ONLY, HERBAL TEA 처음으로" sx={{ display: 'block', position: 'relative', aspectRatio: '308 / 33', ...sx }}>
      <Box component="img" src={asset(`ic/logo-only${suffix}.svg`)} alt="" sx={{ position: 'absolute', left: 0, top: 0, width: '38.7%', height: '100%' }} />
      <Box component="img" src={asset(`ic/logo-text${suffix}.svg`)} alt="" sx={{ position: 'absolute', left: '44.25%', top: '23.56%', width: '55.75%', height: '52.86%' }} />
    </Box>
  );
}
