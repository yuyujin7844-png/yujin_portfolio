import { Box, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import { COLORS, MARU } from '../theme.js';
import { PROMISES } from '../data/content.js';
import { asset } from '../utils/asset.js';

// 웹·노트북: 마우스를 올리면 어두운 배경 + 설명 / 모바일·태블릿: 설명을 항상 표시
function PromiseCard({ item }) {
  return (
    <Box
      component="li"
      tabIndex={0}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        height: { xs: 145.5, md: 220, lg: 351, xl: 436 },
        borderRadius: { xs: '4.38px', md: '8px', xl: '10px' },
        outline: 'none',
        '&:focus-visible': { outline: `2px solid ${COLORS.green}`, outlineOffset: 2 },
        '&:hover .promise-hover, &:focus .promise-hover': { opacity: 1 },
        '&:hover .promise-label, &:focus .promise-label': { opacity: { lg: 0 } },
      }}
    >
      <Box component="img" src={asset(`img/promise-${item.no}.webp`)} alt="" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <Box sx={{ position: 'absolute', inset: 0, bgcolor: { xs: item.tint[1], lg: item.tint[0] } }} />

      <Box className="promise-label" sx={{ transition: 'opacity .25s', position: 'absolute', top: { xs: 49, md: 84, lg: 18, xl: 22 }, left: { xs: 10, md: 20, lg: 16, xl: 20 } }}>
        <Typography sx={{ fontSize: { xs: 12, md: 14, lg: 12, xl: 14 }, color: { xs: '#272827', lg: COLORS.promiseLabel }, lineHeight: 1 }}>약속 {item.no}</Typography>
        <Typography component="h3" sx={{ mt: { xs: '1px', xl: 0 }, fontFamily: MARU.semiBold, fontSize: { xs: 16, md: 20, lg: 17, xl: 20 }, color: { xs: '#493C3C', lg: COLORS.promiseTitle }, lineHeight: 'normal' }}>
          {item.title}
        </Typography>
        <Typography sx={{ display: { lg: 'none' }, mt: { xs: '15px', md: '14px' }, fontSize: { xs: 12, md: 15 }, color: '#4A4646', lineHeight: 1.5, whiteSpace: 'pre-line' }}>{item.desc}</Typography>
      </Box>

      <Box
        className="promise-hover"
        sx={{
          display: { xs: 'none', lg: 'block' },
          position: 'absolute',
          inset: 0,
          pt: { lg: '127px', xl: '158px' },
          textAlign: 'center',
          bgcolor: COLORS.promiseHover,
          opacity: 0,
          transition: 'opacity .25s',
        }}
      >
        <Typography sx={{ fontFamily: MARU.bold, fontSize: { lg: 30, xl: 38 }, color: COLORS.cream, lineHeight: 'normal' }}>{item.title}</Typography>
        {/* 카드가 좁은 노트북에서는 줄바꿈을 화면 폭에 맡긴다 */}
        <Typography sx={{ mt: { lg: '12px', xl: '15px' }, px: { lg: '16px', xl: '8px' }, fontSize: { lg: 16, xl: 'min(18px, 0.9375vw)' }, letterSpacing: { lg: '-0.02em', xl: 0 }, color: '#E6E6E6', lineHeight: 1.5, whiteSpace: { lg: 'normal', xl: 'pre' } }}>
          {item.desc}
        </Typography>
      </Box>
    </Box>
  );
}

export default function PromiseSection() {
  return (
    <Box component="section" id="promise" sx={{ pt: { xs: '110px', md: '120px', lg: '158px', xl: '243px' }, pb: { xs: '130px', md: '130px', lg: '200px', xl: '331px' } }}>
      <Container>
        <SectionTitle en="OUR PROMISE" title="그린치과가 지키는 네 가지 약속" desc="치과가 낯설고 걱정되는 마음, 저희가 먼저 헤아리겠습니다." />
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            mt: { xs: '74px', md: '70px', lg: '108px', xl: '167px' },
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' },
            gap: { xs: '6px', md: '10px', lg: '7px', xl: '9px' },
          }}
        >
          {PROMISES.map((item) => (
            <PromiseCard key={item.no} item={item} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
