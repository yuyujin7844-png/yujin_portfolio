import { Box, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import SliderDots from '../components/ui/SliderDots.jsx';
import useSlider, { LOOP_COPIES } from '../hooks/useSlider.js';
import { COLORS, MARU } from '../theme.js';
import { DOCTORS } from '../data/content.js';
import { asset } from '../utils/asset.js';

function CareerList({ title, items }) {
  return (
    <Box sx={{ pl: { md: '9px', xl: '11px' }, borderLeft: `0.6px solid ${COLORS.green}`, minHeight: { lg: 133, xl: 166 } }}>
      <Typography component="h4" sx={{ fontSize: { md: 15, xl: 18 }, fontWeight: 500, color: COLORS.careerTitle }}>
        {title}
      </Typography>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mt: { md: '20px', lg: '28px', xl: '40px' }, fontSize: { md: 13, xl: 16 }, color: COLORS.body, lineHeight: { md: '20px', lg: '21px', xl: '27px' } }}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </Box>
    </Box>
  );
}

// 웹: 사진(569) + 소개 + 이력 상자 / 태블릿: 이력 상자는 사진 아래 / 모바일: 251px 카드(이력 생략)
function DoctorCard({ doctor, copy }) {
  return (
    <Box
      component="li"
      aria-hidden={copy}
      sx={{
        flex: { xs: '0 0 255px', md: '0 0 100%' },
        scrollSnapAlign: 'start',
        display: { xs: 'block', md: 'grid' },
        gridTemplateColumns: { md: '39.5% minmax(0, 1fr)' },
        gridTemplateRows: { md: 'auto auto', lg: '1fr auto' },
        columnGap: { md: '26px', lg: '34px', xl: '43px' },
        rowGap: { md: '20px', lg: 0 },
      }}
    >
      <Box component="picture" sx={{ gridRow: { md: '1', lg: '1 / 3' }, display: 'block', height: { xs: 301, md: 360, lg: 559, xl: 699 }, width: { xs: 251, md: 'auto' } }}>
        {doctor.imageMobile && <source media="(max-width: 768.95px)" srcSet={asset(doctor.imageMobile)} />}
        <Box component="img" src={asset(doctor.image)} alt={`${doctor.name} ${doctor.role}`} draggable={false} sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
      </Box>

      <Box sx={{ pt: { xs: '8px', md: '10px', lg: '18px', xl: '23px' }, pl: { xs: '5px', md: 0 } }}>
        <Typography sx={{ pl: { md: '3px' }, fontSize: { xs: 12, md: 16, xl: 20 }, fontWeight: 500, color: { xs: '#3B3838', md: COLORS.doctorRole } }}>{doctor.role}</Typography>
        <Typography component="h3" sx={{ mt: { xs: '2px', md: '4px', xl: 0 }, fontSize: { xs: 18, md: 34, lg: 38, xl: 48 }, fontWeight: 500, letterSpacing: '0.04em', color: { xs: '#2F3804', md: COLORS.olive } }}>
          {doctor.name}
        </Typography>
        <Typography sx={{ display: { xs: 'none', md: 'block' }, mt: { md: '20px', lg: '28px', xl: '36px' }, fontFamily: MARU.semiBold, fontSize: { md: 17, lg: 19, xl: 24 }, color: COLORS.doctorQuote, lineHeight: 'normal' }}>
          {doctor.quote}
        </Typography>
        <Box sx={{ mt: { xs: '11px', md: '36px', lg: 'min(90px, 7vw)', xl: '119px' }, fontSize: { xs: 12, md: 16, xl: 20 }, letterSpacing: { xs: '-0.05em', md: '-0.02em', xl: 0 }, color: COLORS.body, lineHeight: { xs: 1.3, md: 1.45, xl: 1.2 } }}>
          {doctor.intro.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          display: { xs: 'none', md: 'grid' },
          gridColumn: { md: '1 / 3', lg: '2' },
          gridTemplateColumns: { md: 'minmax(0, 1fr) minmax(0, 1fr)', xl: '345px minmax(0, 1fr)' },
          gap: { md: '16px', xl: 0 },
          boxSizing: 'border-box',
          minHeight: { lg: 206, xl: 258 },
          p: { md: '24px', lg: '33px 24px 28px 28px', xl: '41px 35px 0' },
          alignItems: 'start',
          borderRadius: { md: '10px', xl: '12px' },
          bgcolor: COLORS.careerBox,
        }}
      >
        <CareerList title="학력 · 수련" items={doctor.education} />
        <CareerList title="경력 · 활동" items={doctor.career} />
      </Box>
    </Box>
  );
}

export default function DoctorSection() {
  const { trackRef, index, goTo } = useSlider({ loop: DOCTORS.length });

  return (
    <Box component="section" id="doctor" sx={{ pt: { xs: '174px', md: '130px', lg: '215px', xl: '330px' }, pb: { xs: '142px', md: '130px', lg: '300px', xl: '500px' } }}>
      <Container>
        <SectionTitle en="DOCTOR" title="의료진 소개" />
        <Box
          component="ul"
          ref={trackRef}
          tabIndex={0}
          aria-label="의료진"
          sx={{
            position: 'relative',
            listStyle: 'none',
            m: 0,
            p: 0,
            mt: { xs: '114px', md: '70px', lg: '98px', xl: '149px' },
            // 모바일: 시안처럼 화면 왼쪽 끝에서 시작
            mx: { xs: '-20px', md: 0 },
            display: 'flex',
            gap: { xs: '14px', md: '10px' },
            // 모바일 소개 글이 3줄이어도 섹션 높이가 시안과 같게
            minHeight: { xs: 427, md: 0 },
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
            cursor: { md: 'grab' },
            '&:active': { cursor: { md: 'grabbing' } },
            userSelect: 'none',
            '&:focus-visible': { outline: `2px solid ${COLORS.green}`, outlineOffset: 4 },
          }}
        >
          {/* 1 → 2 → 3 → 1로 이어 보이도록 같은 카드를 여러 벌 그린다 */}
          {Array.from({ length: LOOP_COPIES }, (_, set) =>
            DOCTORS.map((doctor) => <DoctorCard key={`${doctor.key}-${set}`} doctor={doctor} copy={set > 0} />)
          )}
        </Box>
        <SliderDots labels={DOCTORS.map((doctor) => doctor.name)} index={index} onSelect={goTo} sx={{ display: { xs: 'none', md: 'flex' }, mt: { md: '32px', lg: '40px', xl: '51px' } }} />
      </Container>
    </Box>
  );
}
