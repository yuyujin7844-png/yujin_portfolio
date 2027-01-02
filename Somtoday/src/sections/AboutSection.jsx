import { Box, Typography } from '@mui/material';
import { COLORS, FONT_EN, FONT_KO } from '../theme.js';
import { asset } from '../utils/asset.js';
import useInView from '../hooks/useInView.js';
import RevealLines from '../components/ui/RevealLines.jsx';

const WIDE = { letterSpacing: '0.025em' };

const KO = [
  '아이는 매일 조금씩 달라집니다. Sometoday는 특별한 하루가 아니라, 다시 오지 않을 오늘을',
  { text: '남기는 스튜디오입니다. 하루를 온전히 보내실 수 있도록, 우리 아이의 오늘을 기록합니다.', sx: WIDE },
];
const KO_MOBILE = [
  '아이는 매일 조금씩 달라집니다. Sometoday는',
  '특별한 하루가 아니라, 다시 오지 않을 오늘을',
  { text: '남기는 스튜디오입니다. 하루를 온전히 보내실', sx: WIDE },
  { text: '수 있도록, 우리 아이의 오늘을 기록합니다.', sx: WIDE },
];
const EN = [
  "Children change a little every day. Sometoday is not about the special day. It's about the ordinary one",
  "you won't get back. So that you can be fully present on that day, we tell you everything you need",
  'to know beforehand.',
];
const EN_MOBILE = [
  'Children change a little every day.',
  'Sometoday is not about the special day.',
  "It's about the ordinary one",
  "you won't get back. So that you can be",
  'fully present on that day,',
  'we tell you everything you need',
  'to know beforehand.',
];

const DESKTOP_ONLY = { xs: 'none', tablet: 'block' };
const MOBILE_ONLY = { xs: 'block', tablet: 'none' };

export default function AboutSection() {
  // 섹션이 화면에 들어오면 위에서부터 한 줄씩 나타난다
  const [ref, active] = useInView();
  const reveal = { active, stagger: 0.35, duration: 1 };

  return (
    <Box
      component="section"
      id="about"
      sx={{
        position: 'relative',
        scrollMarginTop: { xs: '56px', tablet: 0 },
        minHeight: { xs: 661, tablet: 0, web: 848 },
        pt: { xs: '107px', tablet: '120px', laptop: '135px', web: '207px' },
        pb: { xs: '118px', tablet: '130px', laptop: '145px', web: '221px' },
        px: '20px',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 배경: 종이 질감(multiply 8%) + 하늘색 그라데이션 */}
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <Box
          component="img"
          src={asset('img/about-texture.webp')}
          alt=""
          sx={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.08 }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(253,255,255,0) 0%, rgba(218,234,239,0.5) 100%)',
          }}
        />
      </Box>

      <Box ref={ref} sx={{ position: 'relative', '& span': { mx: 'auto' } }}>
        <Typography
          sx={{
            fontFamily: FONT_EN,
            fontSize: { xs: 14, tablet: 22, laptop: 26, web: 32 },
            lineHeight: { xs: '16px', tablet: '30px', web: '38px' },
            color: '#000',
          }}
        >
          <RevealLines lines={['About']} {...reveal} />
        </Typography>
        <Typography
          component="h2"
          sx={{
            mt: { xs: '8px', tablet: '12px', web: '16px' },
            fontFamily: FONT_EN,
            fontWeight: 500,
            fontSize: { xs: 26, tablet: 50, laptop: 60, web: 76 },
            lineHeight: { xs: '30px', tablet: '60px', laptop: '71px', web: '89px' },
            color: COLORS.ink,
          }}
        >
          <RevealLines lines={['Sometoday']} from={1} {...reveal} />
        </Typography>
        <Typography
          component="div"
          sx={{
            mt: { xs: '104px', tablet: '52px', laptop: '62px', web: '93px' },
            fontFamily: FONT_KO,
            fontSize: { xs: 14, tablet: 15, laptop: 16, web: 20 },
            lineHeight: 1.5,
            color: COLORS.text,
          }}
        >
          <RevealLines lines={KO} from={2} {...reveal} display={DESKTOP_ONLY} />
          <RevealLines lines={KO_MOBILE} from={2} {...reveal} display={MOBILE_ONLY} />
        </Typography>
        <Typography
          component="div"
          lang="en"
          sx={{
            mt: { xs: '46px', tablet: '26px', laptop: '30px', web: '43px' },
            fontFamily: FONT_EN,
            fontSize: { xs: 14, laptop: 16, web: 18 },
            lineHeight: 1.5,
            color: COLORS.textEn,
          }}
        >
          <RevealLines lines={EN} from={2 + KO.length} {...reveal} display={DESKTOP_ONLY} />
          <RevealLines lines={EN_MOBILE} from={2 + KO_MOBILE.length} {...reveal} display={MOBILE_ONLY} />
        </Typography>
      </Box>
    </Box>
  );
}
