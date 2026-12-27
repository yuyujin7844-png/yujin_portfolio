import { Box, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import { COLORS, JOST } from '../theme.js';
import { HERBS } from '../data/content.js';
import { asset } from '../utils/asset.js';

// 네 가지 쉼 — 웹: 4칸 / 모바일: 2칸 × 2줄
export default function MomentsSection() {
  return (
    <Box component="section" id="moments" sx={{ bgcolor: COLORS.ivory, pt: { xs: '154px', md: '150px', lg: '180px', xl: '394px' }, pb: { xs: '111px', md: '64px', lg: '64px', xl: '79px' } }}>
      <Container>
        <SectionTitle en="FOUR MOMENTS" ko="네 가지 쉼" />
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            p: 0,
            m: 0,
            mt: { xs: '60px', md: '44px', lg: '48px', xl: '68px' },
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
            columnGap: { xs: '4px', md: '12px', lg: '16px', xl: '20px' },
            rowGap: '23px',
          }}
        >
          {HERBS.map((herb) => (
            <Box component="li" key={herb.key} sx={{ textAlign: 'center' }}>
              <Box component="img" src={asset(`img/herb-${herb.key}.webp`)} alt="" loading="lazy" sx={{ width: '100%', height: 'auto', aspectRatio: { xs: '158 / 192', md: '345 / 419' }, objectFit: 'cover' }} />
              <Typography component="h3" sx={{ mt: { xs: '5px', md: '18px', lg: '22px', xl: '28px' }, fontFamily: JOST, fontSize: { xs: 14, md: 15, lg: 16, xl: 17 }, color: COLORS.ink, lineHeight: { xs: '20px', md: '24px' } }}>
                {herb.en}
              </Typography>
              <Typography sx={{ mt: { xs: '4px', md: '5px', xl: '10px' }, fontSize: { xs: 12, md: 14, lg: 15, xl: 16 }, color: COLORS.ink, lineHeight: { xs: '15px', md: '19px' } }}>{herb.ko}</Typography>
              <Box sx={{ width: '1px', height: { xs: 10, md: 14, xl: 16 }, mx: 'auto', mt: { xs: '6px', md: '7px' }, mb: { xs: '6px', md: '8px', xl: '9px' }, bgcolor: herb.color, opacity: { xs: 0.6, md: 1 } }} />
              <Typography sx={{ fontSize: { xs: 'clamp(10px, 2.85vw, 12px)', md: 'clamp(12px, 1.42vw, 14px)', lg: 14 }, letterSpacing: { md: '-0.05em', lg: 0 }, color: COLORS.desc, lineHeight: { xs: '13px', md: '17px' }, whiteSpace: { md: 'nowrap' } }}>{herb.desc}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
