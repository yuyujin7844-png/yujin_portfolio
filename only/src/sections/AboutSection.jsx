import { Box, Button, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import useInView from '../hooks/useInView.js';
import { COLORS, CORMORANT, JOST } from '../theme.js';
import { STORY } from '../data/content.js';
import { asset } from '../utils/asset.js';
import { lineUp, reveal } from '../utils/reveal.js';

// 제목부터 한 줄씩 겹치며 떠오르고, 마지막 줄이 다 나온 뒤 버튼이 나타난다
const LINE_GAP = 0.5;
const LINE_TIME = 1.1;
const LINE_COUNT = 1 + STORY.flat().length;
const BUTTON_DELAY = (LINE_COUNT - 1) * LINE_GAP + LINE_TIME;

// 브랜드 스토리 — 글이 화면에 들어오면 한 줄씩 나타난다
export default function AboutSection({ onNotice }) {
  const [ref, inView] = useInView();
  const line = (index) => reveal(inView, lineUp, LINE_TIME, index * LINE_GAP);

  return (
    <Box component="section" id="about" sx={{ position: 'relative', bgcolor: COLORS.paper, pt: { xs: '147px', md: '110px', lg: '116px', xl: '170px' }, pb: { xs: '137px', md: '96px', lg: '100px', xl: '147px' } }}>
      {/* 종이 질감 */}
      <Box component="img" src={asset('img/paper.webp')} alt="" loading="lazy" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.23, transform: 'rotate(180deg)', mixBlendMode: 'multiply' }} />
      <Container sx={{ position: 'relative', textAlign: 'center' }}>
        <Box ref={ref}>
          <Typography component="h2" sx={{ ...line(0), fontFamily: CORMORANT, fontWeight: 600, fontSize: { xs: 26, md: 36, lg: 40, xl: 48 }, color: COLORS.ink, lineHeight: { xs: '32px', md: '44px', lg: '48px', xl: '58px' } }}>
            ABOUT ONLY,
          </Typography>
          <Box sx={{ mt: { xs: '66px', md: '52px', lg: '56px', xl: '79px' }, fontSize: { xs: 14, md: 16 }, color: { xs: COLORS.ink, md: COLORS.body }, lineHeight: { xs: '27.5px', md: '27px' } }}>
            {STORY.map((lines, i) => (
              <Box component="p" key={lines[0]} sx={{ mb: 0, letterSpacing: { xs: i === 1 ? '-0.03em' : 0, md: 0 }, mt: i === 0 ? 0 : { xs: '36px', md: '28px', xl: '32px' } }}>
                {lines.map((text) => (
                  <Box component="span" key={text} sx={{ display: 'block', ...line(1 + STORY.flat().indexOf(text)) }}>
                    {text}
                  </Box>
                ))}
              </Box>
            ))}
          </Box>
        </Box>
        <Button
          onClick={() => onNotice('브랜드 스토리 페이지는 준비 중이에요.')}
          sx={{
            ...reveal(inView, lineUp, LINE_TIME, BUTTON_DELAY),
            mt: { xs: '117px', md: '96px', lg: '110px', xl: '196px' },
            width: { xs: 215, md: 215, xl: 269 },
            height: { xs: 44, md: 46, xl: 55 },
            bgcolor: COLORS.ink,
            fontFamily: JOST,
            fontSize: { xs: 17.6, md: 18, xl: 22 },
            color: COLORS.buttonText,
            '&:hover': { bgcolor: COLORS.step },
          }}
        >
          Brand Story
        </Button>
      </Container>
    </Box>
  );
}
