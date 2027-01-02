import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { COLORS } from '../../theme.js';
import { asset } from '../../utils/asset.js';

// 360px보다 좁은 화면에서는 글과 그림이 겹치지 않게 줄인다
const NARROW = '@media (max-width: 359px)';

export default function EventCard({ bg, accent, px, top, fontSize, lines, note, date, dateBottom, circle, images }) {
  return (
    <Box
      component="article"
      sx={{ position: 'relative', height: 133, borderRadius: '6px', bgcolor: COLORS[bg], pt: top, px }}
    >
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, transformOrigin: 'right center', [NARROW]: { transform: 'scale(0.8)' } }}>
        <Box
          component="img"
          src={asset(circle.src)}
          alt=""
          sx={{ position: 'absolute', right: 22, top: circle.top, width: 105, height: circle.height }}
        />
        {images.map(({ src, ...position }) => (
          <Box
            key={src}
            component="img"
            src={asset(src)}
            alt=""
            loading="lazy"
            sx={{ position: 'absolute', objectFit: 'cover', filter: 'drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25))', ...position }}
          />
        ))}
      </Box>
      <Box sx={{ position: 'relative' }}>
        <Typography component="h3" sx={{ fontSize, lineHeight: fontSize === 18 ? '21px' : '20px', color: COLORS.ink, [NARROW]: { fontSize: fontSize - 2 } }}>
          {lines.map((line) => (
            <Box key={line[0][0]} component="span" sx={{ display: 'block', whiteSpace: 'nowrap' }}>
              {line.map(([text, strong]) => (
                <Box key={text} component="span" sx={strong ? { fontWeight: 700, color: COLORS[accent] } : undefined}>
                  {text}
                </Box>
              ))}
            </Box>
          ))}
        </Typography>
        {note && (
          <Typography sx={{ mt: '9px', fontSize: 12, lineHeight: '14px', letterSpacing: '-0.02em', color: COLORS.brown, [NARROW]: { maxWidth: 130, mt: '2px' } }}>
            {note}
          </Typography>
        )}
      </Box>
      <Typography sx={{ position: 'absolute', left: px, bottom: dateBottom, fontSize: 12, lineHeight: '14px', color: COLORS.date }}>{date}</Typography>
    </Box>
  );
}
