import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import { COLORS, PRATA } from '../../theme.js';
import { asset } from '../../utils/asset.js';

export default function MenuCard({ name, en, img, flip, onClick }) {
  return (
    <ButtonBase
      onClick={onClick}
      aria-haspopup="dialog"
      sx={{ display: 'block', width: '100%', borderRadius: '6px', textAlign: 'center' }}
    >
      <Box sx={{ position: 'relative', aspectRatio: '154 / 154.5', borderRadius: '6px', bgcolor: COLORS.pink }}>
        <Box
          component="img"
          src={asset(img)}
          alt=""
          sx={{ position: 'absolute', top: '18.1%', left: '18.83%', width: '62.67%', transform: flip ? 'scaleX(-1)' : 'none' }}
        />
      </Box>
      <Typography component="span" sx={{ display: 'block', mt: '8px', fontSize: 16, fontWeight: 500, lineHeight: '19px', color: COLORS.brown }}>
        {name}
      </Typography>
      <Typography component="span" lang="en" sx={{ display: 'block', mt: '4px', fontFamily: PRATA, fontSize: 11, lineHeight: '15px', color: COLORS.brownLight }}>
        {en}
      </Typography>
    </ButtonBase>
  );
}
