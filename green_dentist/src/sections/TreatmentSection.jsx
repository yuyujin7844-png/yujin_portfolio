import { Box, Typography } from '@mui/material';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import { COLORS, MARU } from '../theme.js';
import { TREATMENTS } from '../data/content.js';
import useMarquee from '../hooks/useMarquee.js';
import { asset, pageUrl } from '../utils/asset.js';
import { textShade } from '../utils/shade.js';

// 글자 뒤 그라데이션
const TEXT_SHADE = textShade('59, 48, 39');

// 진료 과목 — 웹은 화면 폭을 꽉 채운 5열 / 모바일·태블릿은 멈추지 않고 가로로 흐름
export default function TreatmentSection() {
  const trackRef = useMarquee(TREATMENTS.length);

  return (
    <Box
      component="section"
      id="treatment"
      sx={{ position: 'relative', pt: { xs: '128px', md: '120px', lg: '151px', xl: '232px' }, pb: { xs: 0, md: '90px', lg: '92px', xl: '142px' } }}
    >
      {/* 연두 그라데이션 + 나뭇잎 그림자 (모바일은 위쪽 443px까지만) */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          insetInline: 0,
          top: 0,
          height: { xs: 443, md: '100%' },
          overflow: 'hidden',
          isolation: 'isolate',
          background: 'linear-gradient(180deg, #DFE4C5 0%, #F3F4ED 100%)',
        }}
      >
        <Box
          component="img"
          src={asset('img/treat-bg.webp')}
          alt=""
          sx={{ position: 'absolute', top: 0, left: { xs: '50%', md: 0 }, transform: { xs: 'translateX(calc(-50% + 6px))', md: 'none' }, width: { xs: 'max(686px, calc(100% + 12px))', md: '100%' }, maxWidth: 'none', height: '100%', objectFit: 'cover', mixBlendMode: 'overlay', opacity: 0.86 }}
        />
      </Box>

      <Box sx={{ position: 'relative' }}>
        <SectionTitle
          en="TREATMENT"
          enFont={MARU.semiBold}
          title="온 가족의 치아를 함께 돌봅니다"
          desc="아이의 첫 치과부터 부모님의 임플란트까지, 그린치과의원과 함께 하세요."
          descSize={{ md: 16, xl: 18 }}
          descSx={{ display: { xs: 'none', md: 'block' } }}
        />
        <Box
          component="ul"
          ref={trackRef}
          aria-label="진료 과목"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            mt: { xs: '159px', md: '80px', lg: '136px', xl: '209px' },
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(10, 276px)', md: 'repeat(10, 300px)', lg: 'repeat(5, minmax(0, 1fr))' },
            overflowX: { xs: 'auto', lg: 'visible' },
            position: 'relative',
            userSelect: 'none',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {/* 뒤쪽 한 벌은 끊김 없이 이어 보이게 하는 복사본 (노트북·웹에서는 숨김) */}
          {[...TREATMENTS, ...TREATMENTS].map((item, i) => (
            <Box component="li" key={`${item.key}-${i}`} aria-hidden={i >= TREATMENTS.length} sx={{ display: { lg: i < TREATMENTS.length ? 'block' : 'none' }, position: 'relative', overflow: 'hidden', aspectRatio: { xs: '276 / 346.67', md: '384 / 481' } }}>
              <Box component="img" src={asset(`img/treat-${item.key}.webp`)} alt={`${item.title} 진료 모습`} draggable={false} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <Box sx={{ position: 'absolute', inset: '50% 0 0 0', background: TEXT_SHADE }} />
              <Box
                sx={{
                  position: 'absolute',
                  top: { xs: 'calc(100% - 68px)', md: 'calc(100% - 70px)', lg: 'calc(100% - 64px)', xl: 'calc(100% - 74px)' },
                  left: { xs: 10, md: 14 },
                  // 마지막 카드는 노트북에서 오른쪽 퀵메뉴가 글자를 가리지 않게 여백을 더 둔다
                  right: { xs: 10, md: 14, lg: i === TREATMENTS.length - 1 ? 'clamp(73px, calc(50vw - 588px), 108px)' : 14, xl: 14 },
                  color: COLORS.cream,
                }}
              >
                <Typography component="h3" sx={{ fontSize: { xs: 18.48, md: 20, lg: 17, xl: 20 }, fontWeight: 600 }}>
                  {item.page ? (
                    // ::after로 카드 전체를 누를 수 있게 넓힌다
                    <Box component="a" href={pageUrl(item.page)} tabIndex={i < TREATMENTS.length ? 0 : -1} draggable={false} sx={{ color: 'inherit', textDecoration: 'none', '&::after': { content: '""', position: 'absolute', inset: '-400px -100px -100px' } }}>
                      {item.title}
                    </Box>
                  ) : (
                    item.title
                  )}
                </Typography>
                <Typography sx={{ mt: '4px', fontSize: { xs: 12, md: 14, lg: 12, xl: 14 }, letterSpacing: { lg: '-0.02em', xl: 0 } }}>{item.desc}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
