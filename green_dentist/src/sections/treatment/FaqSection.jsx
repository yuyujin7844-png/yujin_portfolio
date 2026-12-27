import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import SubTitle from '../../components/ui/SubTitle.jsx';
import useSlider from '../../hooks/useSlider.js';
import { COLORS } from '../../theme.js';
import { FAQS } from '../../data/treatment.js';
import { asset } from '../../utils/asset.js';
import { textShade } from '../../utils/shade.js';

// 펼친 카드 : 접힌 카드 = 542 : 289 (시안)
const OPEN_GROW = 542 / 289;
const OPEN_RATIO = 542 / (542 + 289 * 3);
// 펼쳤을 때의 글 폭으로 미리 고정해, 카드가 넓어지는 동안 줄바꿈이 바뀌지 않게 한다
const ANSWER_WIDTH = {
  lg: `calc((min(1160px, 100vw - 144px) - 24px) * ${OPEN_RATIO} - 32px)`,
  xl: `calc((min(1440px, 100vw - 200px) - 30px) * ${OPEN_RATIO} - 46px)`,
};

function FaqCard({ item, image }) {
  return (
    <Box
      component="li"
      tabIndex={0}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        flex: { xs: '0 0 314px', lg: '1 1 0' },
        minWidth: 0,
        height: { xs: 377, lg: 310, xl: 377 },
        color: COLORS.cream,
        scrollSnapAlign: 'start',
        transition: 'flex-grow .45s ease',
        outline: 'none',
        '&:focus-visible': { outline: `2px solid ${COLORS.green}`, outlineOffset: -2 },
        '&:hover, &:focus': {
          flexGrow: { lg: OPEN_GROW },
          '& .faq-dim': { opacity: 1 },
          '& .faq-answer': { gridTemplateRows: '1fr', opacity: 1, transitionDelay: '0s, .15s' },
        },
      }}
    >
      <Box component="img" src={asset(`img/${image}.webp`)} alt="" loading="lazy" draggable={false} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <Box sx={{ position: 'absolute', inset: { xs: '35% 0 0 0', lg: '45% 0 0 0' }, background: { xs: textShade('59, 47, 39'), lg: textShade('99, 77, 63') } }} />
      <Box className="faq-dim" sx={{ display: { xs: 'none', lg: 'block' }, position: 'absolute', inset: 0, bgcolor: 'rgba(59, 47, 39, 0.7)', opacity: 0, transition: 'opacity .35s' }} />
      <Box sx={{ position: 'absolute', left: { xs: 14, lg: 16, xl: 23 }, right: { xs: 14, lg: 12, xl: 10 }, top: { xs: 287, lg: 'auto' }, bottom: { lg: 20, xl: 24 } }}>
        <Typography component="h3" sx={{ fontSize: { xs: 16, lg: 17, xl: 20 }, letterSpacing: { lg: '-0.02em', xl: 0 }, fontWeight: 500 }}>
          {item.q}
        </Typography>
        <Box className="faq-answer" sx={{ display: 'grid', gridTemplateRows: { xs: '1fr', lg: '0fr' }, opacity: { xs: 1, lg: 0 }, transition: 'grid-template-rows .35s, opacity .3s' }}>
          <Box sx={{ overflow: 'hidden', width: { xs: 'auto', ...ANSWER_WIDTH } }}>
            <Box sx={{ pt: { xs: '11px', xl: '8px' }, fontSize: { xs: 12, lg: 13, xl: 14 }, letterSpacing: { xs: '-0.02em', xl: 0 }, lineHeight: 1.5 }}>
              {/* 모바일은 폭이 좁아 문장을 이어서 흐르게 한다 */}
              {item.a.map((line) => (
                <Box component="span" key={line} sx={{ display: { xs: 'inline', lg: 'block' } }}>
                  {line}{' '}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

// 자주 묻는 질문 — 웹·노트북: 마우스를 올리면 카드가 넓어지며 답변 표시 / 모바일·태블릿: 가로 스크롤 + 답변 항상 표시
export default function FaqSection() {
  const { trackRef } = useSlider();

  return (
    <Box component="section" id="faq" sx={{ pt: { xs: '112px', md: '110px', lg: '140px', xl: '218px' }, pb: { xs: '83px', md: '110px', lg: '220px', xl: '345px' } }}>
      <Container>
        <SubTitle size="faq">자주 묻는 질문</SubTitle>
        <Box
          component="ul"
          ref={trackRef}
          aria-label="자주 묻는 질문"
          sx={{
            listStyle: 'none',
            m: 0,
            mt: { xs: '50px', md: '56px', lg: '78px', xl: '121px' },
            mx: { xs: '-20px', md: '-40px', lg: 0 },
            p: 0,
            px: { xs: '20px', md: '40px', lg: 0 },
            scrollPaddingInline: { xs: '20px', md: '40px', lg: 0 },
            display: 'flex',
            gap: { xs: '8px', xl: '10px' },
            overflowX: { xs: 'auto', lg: 'visible' },
            scrollSnapType: { xs: 'x mandatory', lg: 'none' },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {FAQS.map((item, i) => (
            <FaqCard key={item.q} item={item} image={`faq-${i + 1}`} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
