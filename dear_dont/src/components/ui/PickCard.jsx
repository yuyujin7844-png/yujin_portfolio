import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import { COLORS } from '../../theme.js';
import { asset, pageUrl } from '../../utils/asset.js';
import useNotice from '../../hooks/useNotice.js';

export default function PickCard({ lines, img, flip, donut }) {
  const notice = useNotice();
  const action = donut ? { component: 'a', href: pageUrl(`menu/#${donut}`) } : { onClick: notice };

  return (
    <ButtonBase
      {...action}
      sx={{
        width: 95,
        height: 127,
        flexShrink: 0,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        pt: '9px',
        borderRadius: '6px',
        bgcolor: '#FAFAFA',
        boxShadow: '1px 3px 7px 0 rgba(0, 0, 0, 0.2)',
        scrollSnapAlign: 'start',
      }}
    >
      <Box component="img" src={asset(img)} alt="" sx={{ width: 69, height: 69, objectFit: 'cover', transform: flip ? 'scaleX(-1)' : 'none' }} />
      {/* 이름이 한 줄이든 두 줄이든 아래쪽을 맞춘다 */}
      <Typography component="span" sx={{ mt: 'auto', mb: '9px', fontSize: 14, fontWeight: 500, lineHeight: '16px', color: COLORS.brown, textAlign: 'center' }}>
        {lines.map((line) => (
          <Box key={line} component="span" sx={{ display: 'block' }}>
            {line}
          </Box>
        ))}
      </Typography>
    </ButtonBase>
  );
}
