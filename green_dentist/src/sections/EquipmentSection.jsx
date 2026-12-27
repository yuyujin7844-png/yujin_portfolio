import { Box, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import SliderDots from '../components/ui/SliderDots.jsx';
import useSlider, { LOOP_COPIES } from '../hooks/useSlider.js';
import { COLORS, MARU } from '../theme.js';
import { MACHINES } from '../data/content.js';
import { asset } from '../utils/asset.js';

// 웹: 사진(529) + 설명 패널(898)이 한 장 / 모바일: 사진 위에 이름만 얹은 212 × 270 카드
function MachineCard({ item, copy }) {
  return (
    <Box
      component="li"
      aria-hidden={copy}
      sx={{ position: 'relative', flex: { xs: '0 0 212px', md: '0 0 100%' }, height: { xs: 270, md: 420, lg: 541, xl: 674 }, display: 'flex', gap: { md: '10px', xl: '13px' }, scrollSnapAlign: 'start' }}
    >
      <Box
        component="img"
        src={asset(`img/machine-${item.key}.webp`)}
        alt={item.title}
        draggable={false}
        sx={{ flexShrink: 0, width: { xs: '100%', md: '36.7%' }, height: '100%', objectFit: 'cover', borderRadius: { xs: '4px', md: '8px', xl: '10px' } }}
      />
      <Box sx={{ display: { md: 'none' }, position: 'absolute', insetInline: 0, bottom: 0, height: 59, borderRadius: '0 0 4px 4px', background: 'linear-gradient(180deg, rgba(175,136,93,0) 0%, #AF885D 100%)' }} />

      <Box
        sx={{
          // 모바일은 패널 없이 글자만 사진 위에 배치
          position: { xs: 'absolute', md: 'relative' },
          inset: { xs: 0, md: 'auto' },
          flex: 1,
          minWidth: 0,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: { md: 'flex-end' },
          pt: { xs: '220px', md: 0 },
          px: { xs: '8px', md: '24px', lg: '30px', xl: '37px' },
          pb: { md: '32px', lg: '45px', xl: '56px' },
          borderRadius: { md: '8px', xl: '10px' },
          bgcolor: { md: COLORS.machinePanel },
        }}
      >
        <Typography
          aria-hidden
          sx={{ position: 'absolute', top: { xs: 5, md: 24, lg: 33, xl: 41 }, right: { xs: 11, md: 28, lg: 40, xl: 50 }, fontFamily: MARU.semiBold, fontSize: { xs: 20, md: 34, lg: 40, xl: 50 }, color: { xs: '#58473D', md: COLORS.machineNumber }, lineHeight: 1.5 }}
        >
          {item.no}
        </Typography>
        <Typography component="h3" sx={{ fontSize: { xs: 16, md: 24, lg: 27, xl: 34 }, fontWeight: 500, color: { xs: COLORS.cream, md: COLORS.olive } }}>
          {item.title}
        </Typography>
        <Typography sx={{ mt: { xs: '4px', md: '8px', xl: '10px' }, fontSize: { xs: 12, md: 16, xl: 20 }, color: { xs: COLORS.cream, md: COLORS.sub } }}>{item.sub}</Typography>
        <Box sx={{ display: { xs: 'none', md: 'block' }, mt: { md: '24px', lg: '32px', xl: '42px' }, minHeight: '3em', fontSize: { md: 16, xl: 18 }, letterSpacing: { md: '-0.02em', xl: 0 }, color: COLORS.text, lineHeight: 1.5 }}>
          {item.desc.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default function EquipmentSection() {
  const { trackRef, index, goTo } = useSlider({ loop: MACHINES.length });

  return (
    <Box
      component="section"
      id="equipment"
      sx={{ pt: { xs: '132px', md: '100px', lg: '116px', xl: '178px' }, height: { xl: 1361 }, boxSizing: 'border-box', pb: { xs: '59px', md: '70px', lg: '80px', xl: 0 }, background: 'linear-gradient(0deg, rgba(225,231,196,0.42) 0%, rgba(181,196,114,0.42) 100%)' }}
    >
      <Container>
        <SectionTitle en="EQUIPMENT" title="정확하고 편안한 진료를 위한 장비" desc="보이지 않는 곳까지 정확하게 보고, 불편함은 줄였습니다." />
        <Box
          component="ul"
          ref={trackRef}
          tabIndex={0}
          aria-label="진료 장비"
          sx={{
            position: 'relative',
            listStyle: 'none',
            m: 0,
            mt: { xs: '143px', md: '70px', lg: '104px', xl: '163px' },
            mx: { xs: '-20px', md: 0 },
            p: 0,
            px: { xs: '20px', md: 0 },
            scrollPaddingInline: { xs: '20px', md: 0 },
            display: 'flex',
            gap: { xs: '8px', md: '10px' },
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
            MACHINES.map((item) => <MachineCard key={`${item.key}-${set}`} item={item} copy={set > 0} />)
          )}
        </Box>
        <SliderDots labels={MACHINES.map((item) => item.title)} index={index} onSelect={goTo} sx={{ display: { xs: 'none', md: 'flex' }, mt: { md: '30px', lg: '36px', xl: '57px' } }} />
      </Container>
    </Box>
  );
}
