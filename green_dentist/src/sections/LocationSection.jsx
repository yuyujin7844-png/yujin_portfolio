import { Box, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import { COLORS } from '../theme.js';
import { HOURS, PHONE, PHONE_HREF } from '../data/content.js';
import { asset } from '../utils/asset.js';

function InfoLabel({ children }) {
  return (
    <Box
      component="dt"
      sx={{
        position: 'relative',
        flexShrink: 0,
        width: { xs: 58, md: 100, lg: 113, xl: 141 },
        fontSize: { xs: 12, md: 18, lg: 19, xl: 24 },
        fontWeight: 500,
        color: COLORS.ink,
        lineHeight: { xs: '14px', md: '24px', xl: '29px' },
        // 라벨 오른쪽 세로선
        '&::after': { content: '""', position: 'absolute', left: { xs: 50, md: 84, lg: 83, xl: 103 }, top: { xs: 2, md: 3, xl: 4 }, width: '1px', height: { xs: 10, md: 18, xl: 22 }, bgcolor: 'rgba(85, 86, 78, 0.3)' },
      }}
    >
      {children}
    </Box>
  );
}

// 오시는 길 — 웹: 지도(832 × 648) 오른쪽에 안내 / 모바일·태블릿: 제목 → 지도 → 안내
export default function LocationSection() {
  return (
    <Box component="section" id="location" sx={{ bgcolor: COLORS.mapBg, pt: { xs: '44px', md: '80px', lg: '96px', xl: '148px' }, pb: { xs: '112px', md: '80px', lg: '115px', xl: '178px' } }}>
      <Container
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: '57.78% minmax(0, 1fr)' },
          gridTemplateAreas: { xs: '"head" "map" "info"', lg: '"map head" "map info"' },
          gridTemplateRows: { lg: 'auto 1fr' },
          columnGap: { lg: 'min(99px, 7.6vw)', xl: 'min(122px, 6.35vw)' },
        }}
      >
        <Box sx={{ gridArea: 'head', pt: { lg: '118px', xl: '177px' } }}>
          <Typography component="h2" sx={{ fontSize: { xs: 16, md: 32, lg: 34, xl: 42 }, fontWeight: 500, color: COLORS.ink }}>
            오시는 길
          </Typography>
          <Typography sx={{ mt: { xs: '4px', md: '10px', lg: '14px', xl: '18px' }, fontSize: { xs: 12, md: 16, xl: 20 }, color: COLORS.text }}>울산광역시 동구 전하로3335 그린센터 5층</Typography>
        </Box>

        <Box
          sx={{
            gridArea: 'map',
            position: 'relative',
            mx: { xs: '-20px', md: 0 },
            mt: { xs: '17px', md: '28px', lg: 0 },
            height: { xs: 287, md: 420, lg: 518, xl: 648 },
            boxSizing: 'border-box',
            border: '1px solid rgba(68, 71, 55, 0.17)',
            borderInlineWidth: { xs: 0, md: 1 },
          }}
        >
          <Box component="img" src={asset('img/map.webp')} alt="그린치과의원 주변 지도 — 전하로 인근" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <Box
            component="img"
            src={asset('ic/pin.svg')}
            alt=""
            width={56}
            height={82}
            // 핀 끝이 가리키는 지점(지도 중심 부근)을 기준으로 배치
            sx={{ position: 'absolute', left: '51%', top: { xs: '53%', md: '53.1%' }, transform: 'translate(-50%, -100%)', width: { xs: 24, md: 45, xl: 56 }, height: { xs: 35, md: 66, xl: 82 } }}
          />
        </Box>

        <Box
          component="dl"
          sx={{
            gridArea: 'info',
            m: 0,
            pt: { xs: '25px', md: '32px', lg: '52px', xl: '59px' },
            display: 'flex',
            flexDirection: { xs: 'row', lg: 'column' },
            gap: { xs: 0, lg: '40px', xl: '51px' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: { xs: 'flex-start', lg: 'center' }, width: { xs: '48.4%', md: '50%', lg: 'auto' } }}>
            <InfoLabel>대표전화</InfoLabel>
            <Box component="dd" sx={{ m: 0 }}>
              <Box component="a" href={PHONE_HREF} sx={{ display: 'block', fontSize: { xs: 14, md: 24, lg: 27, xl: 34 }, fontWeight: 500, color: COLORS.phone, textDecoration: 'none', whiteSpace: 'nowrap', lineHeight: { xs: '14px', md: '24px', lg: '32px', xl: '41px' }, '&:hover': { textDecoration: 'underline' } }}>
                {PHONE}
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex' }}>
            <InfoLabel>진료시간</InfoLabel>
            <Box component="dd" sx={{ m: 0, fontSize: { xs: 11, md: 16, xl: 20 }, color: COLORS.text, whiteSpace: 'nowrap' }}>
              {HOURS.map((row) => (
                <Box key={row.day} sx={{ display: 'flex', height: { xs: 17.3, md: 32, xl: 40.5 }, lineHeight: { xs: '14px', md: '24px' } }}>
                  {/* 글자 수가 달라도 요일 폭을 같게 맞춤 */}
                  <Box component="span" sx={{ width: { xs: 28, md: 48, lg: 47, xl: 59 }, mr: { xs: '8px', md: '22px', lg: '20px', xl: '28px' }, display: 'flex', justifyContent: 'space-between' }}>
                    {[...row.day].map((char) => (
                      <span key={char}>{char}</span>
                    ))}
                  </Box>
                  {row.time}
                </Box>
              ))}
              <Typography sx={{ mt: { xs: 0, md: '2px', xl: '-7px' }, fontSize: { xs: 10, md: 13, xl: 16 }, fontWeight: 500, color: COLORS.notice }}>일요일 · 공휴일 휴진</Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
