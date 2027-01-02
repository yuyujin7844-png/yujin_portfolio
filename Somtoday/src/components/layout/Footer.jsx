import { Box, Link, Typography } from '@mui/material';
import { COLORS, FONT_EN } from '../../theme.js';
import { asset } from '../../utils/asset.js';

const SOCIALS = [
  { label: '인스타그램', icon: 'ic/insta.svg', size: 32 },
  { label: '유튜브', icon: 'ic/youtube.svg', size: 38 },
  { label: '페이스북', icon: 'ic/facebook.svg', size: 32 },
  { label: '블로그', icon: 'ic/blog.svg', size: 32 },
];

const INFO = [
  '썸투데이 스튜디오',
  '울산광역시 동구 전하로35 101동 305호',
  'T. 052-123-456',
  'F. 052-984-654',
  'E.sometoday@gmail.com',
];

// 아이콘·로고 배율: 모바일 시안은 웹의 0.42배 / 0.496배
const textSx = { fontFamily: FONT_EN, fontSize: { xs: 12, tablet: 14, web: 16 }, lineHeight: { xs: '14px', tablet: '19px' } };
const copyrightSx = {
  fontFamily: FONT_EN,
  fontSize: { xs: 10, tablet: 14, web: 16 },
  lineHeight: { xs: '14px', tablet: '19px' },
  color: COLORS.copyright,
};

export default function Footer() {
  return (
    <Box component="footer" id="footer">
      <Box
        sx={{
          bgcolor: COLORS.footerBg,
          minHeight: { xs: 215, tablet: 0, web: 376 },
          pt: { xs: '51px', tablet: '80px', web: '118px' },
          pb: { xs: '52px', tablet: '64px', web: '94px' },
          px: '20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Box component="img" src={asset('ic/footer-logo.svg')} alt="SomeToday" sx={{ width: { xs: 106.93, tablet: 172, web: 215.477 }, aspectRatio: '215.477 / 40.4802' }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: '8.4px', tablet: '20px' }, mt: { xs: '8.7px', tablet: '17.5px' }, height: { xs: 15.96, tablet: 38 } }}>
          {SOCIALS.map((s) => (
            <Link
              key={s.label}
              href="#"
              aria-label={s.label}
              sx={{ display: 'block', transition: 'opacity .2s', '&:hover': { opacity: 0.6 } }}
            >
              <Box component="img" src={asset(s.icon)} alt="" sx={{ width: { xs: s.size * 0.42, tablet: s.size }, height: { xs: s.size * 0.42, tablet: s.size } }} />
            </Link>
          ))}
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            columnGap: { xs: '8px', tablet: '15px' },
            rowGap: { xs: '6px', tablet: '4px' },
            maxWidth: { xs: 330, tablet: 'none' },
            mt: { xs: '27px', tablet: '36px', web: '49px' },
          }}
        >
          {INFO.map((item) => (
            <Typography key={item} sx={{ ...textSx, color: COLORS.footerText }}>
              {item}
            </Typography>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          bgcolor: COLORS.ink,
          height: { xs: 42, tablet: 52 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography sx={copyrightSx}>COPYRIGHT(C) SomeToday All Rights Reserved.</Typography>
        {/* 모바일 시안에만 있는 안내 문구 */}
        <Typography sx={{ ...copyrightSx, display: { xs: 'block', tablet: 'none' } }}>
          본 사이트는 포트폴리오용으로 제작한 가상 브랜드입니다.
        </Typography>
      </Box>
    </Box>
  );
}
