import { useEffect, useRef, useState } from 'react';
import { Box, ButtonBase, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import SubTitle from '../../components/ui/SubTitle.jsx';
import { COLORS, FONT } from '../../theme.js';
import { CARES } from '../../data/treatment.js';
import { asset } from '../../utils/asset.js';

const BOX_BG = '#E2E7C9';
const INACTIVE = '#A7A7A7';
const AUTO_DELAY = 2500; // 약속 하나가 머무는 시간(ms)

// 모바일: 사진 4장을 2열로 모두 표시
function CareGrid() {
  return (
    <Box component="ol" sx={{ display: { xs: 'grid', md: 'none' }, listStyle: 'none', m: 0, p: 0, mt: '81px', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: '7px', rowGap: '16px' }}>
      {CARES.map((care, i) => (
        <Box component="li" key={care.text} sx={{ position: 'relative' }}>
          <Box component="img" src={asset(`img/care-${i + 1}.webp`)} alt="" loading="lazy" sx={{ width: '100%', height: { xs: 192, sm: 260 }, objectFit: 'cover', borderRadius: '10px', filter: 'drop-shadow(0 0 2px rgba(138, 139, 128, 0.25))' }} />
          <Box component="span" aria-hidden sx={{ position: 'absolute', left: 7, top: 7, display: 'grid', placeItems: 'center', width: 32, height: 32, borderRadius: '50%', bgcolor: COLORS.olive, color: COLORS.cream, fontSize: 16, fontWeight: 500 }}>
            {i + 1}
          </Box>
          <Typography sx={{ mt: '6px', px: '6px', minHeight: 36, fontSize: 12, letterSpacing: '-0.02em', color: COLORS.ink, lineHeight: 1.5 }}>{care.mobile ?? care.text}</Typography>
        </Box>
      ))}
    </Box>
  );
}

// 웹~태블릿: 왼쪽 사진 + 오른쪽 목록. 1 → 4번이 자동으로 넘어가며 사진도 함께 바뀐다
// 항목이나 사진을 직접 눌러도 되고, 그때부터 시간을 다시 센다
function CareViewer() {
  const [active, setActive] = useState(0);
  const viewerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // 화면에 보일 때만 넘긴다 (모바일에서는 숨겨져 있어 동작하지 않는다)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(viewerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setActive((prev) => (prev + 1) % CARES.length), AUTO_DELAY);
    return () => clearTimeout(timer);
  }, [visible, active]);

  const next = () => setActive((prev) => (prev + 1) % CARES.length);

  return (
    <Box
      ref={viewerRef}
      sx={{
        // 항목 한 칸 높이 (웹: 54 + 간격 138)
        '--row': { md: '110px', lg: '150px', xl: '192px' },
        display: { xs: 'none', md: 'flex' },
        alignItems: 'center',
        mt: { md: '48px', lg: '64px', xl: '123px' },
        height: { md: 350, lg: 474, xl: 590 },
        pl: '4.03%',
        bgcolor: BOX_BG,
      }}
    >
      <ButtonBase aria-label="다음 약속 보기" onClick={next} disableRipple sx={{ flexShrink: 0, position: 'relative', display: 'block', width: '50.2%', height: { md: 260, lg: 352, xl: 438 }, borderRadius: '10px', overflow: 'hidden', bgcolor: COLORS.cream, '&.Mui-focusVisible': { outline: `2px solid ${COLORS.olive}`, outlineOffset: 3 } }}>
        {CARES.map((care, i) => (
          <Box
            component="img"
            key={care.text}
            src={asset(`img/care-${i + 1}.webp`)}
            alt=""
            sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: i === active ? 1 : 0, transition: 'opacity .5s' }}
          />
        ))}
      </ButtonBase>
      <Box sx={{ position: 'relative', flex: 1, alignSelf: 'stretch', my: { md: '16px', lg: '28px', xl: '35px' }, overflow: 'hidden' }}>
        <Box
          component="ol"
          sx={{ listStyle: 'none', m: 0, p: 0, position: 'absolute', left: { md: '32px', lg: 'min(95px, 6.6vw)', xl: '119px' }, right: { md: '16px', xl: '24px' }, top: 'calc(50% - var(--row) / 2)', transform: `translateY(calc(var(--row) * ${-active}))`, transition: 'transform .5s ease' }}
        >
          {CARES.map((care, i) => (
            <Box component="li" key={care.text} sx={{ height: 'var(--row)', display: 'flex', alignItems: 'center' }}>
              <ButtonBase
                disableRipple
                aria-current={i === active}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                sx={{ justifyContent: 'flex-start', gap: { md: '12px', xl: '17px' }, textAlign: 'left', fontFamily: FONT, fontSize: { md: 16, xl: 20 }, lineHeight: 1.5, color: i === active ? COLORS.ink : INACTIVE, transition: 'color .3s', '&:hover': { color: COLORS.ink }, '&.Mui-focusVisible': { textDecoration: 'underline' } }}
              >
                <Box component="span" aria-hidden sx={{ flexShrink: 0, display: 'grid', placeItems: 'center', width: { md: 36, lg: 44, xl: 54 }, height: { md: 36, lg: 44, xl: 54 }, borderRadius: '50%', bgcolor: i === active ? COLORS.olive : INACTIVE, color: COLORS.cream, fontSize: { md: 18, lg: 21, xl: 26 }, fontWeight: 500, transition: 'background-color .3s' }}>
                  {i + 1}
                </Box>
                {care.text}
              </ButtonBase>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default function CareSection() {
  return (
    <Box
      component="section"
      id="care"
      sx={{ mt: { xs: '81px', md: '90px', lg: '180px', xl: '281px' }, pt: { xs: '78px', md: 0 }, pb: { xs: '86px', md: 0 }, bgcolor: { xs: BOX_BG, md: 'transparent' } }}
    >
      <Container>
        <SubTitle>오래 쓰기 위한 약속</SubTitle>
        <Typography sx={{ mt: { xs: '30px', md: '24px', lg: '38px', xl: '63px' }, fontSize: { xs: 14, md: 16, lg: 18, xl: 22 }, letterSpacing: { xs: '-0.04em', md: 0 }, color: COLORS.text, textAlign: 'center', mx: { xs: '-8px', md: 0 }, lineHeight: 1.5 }}>
          임플란트는 충치는 생기지 않지만, 주변 잇몸 관리가 소홀하면 염증이 생길 수 있습니다.
        </Typography>
        <CareGrid />
        <CareViewer />
      </Container>
    </Box>
  );
}
