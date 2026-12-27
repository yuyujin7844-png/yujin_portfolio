import { Box, ButtonBase, Typography } from '@mui/material';
import Container from '../ui/Container.jsx';
import { COLORS, MARU } from '../../theme.js';
import { ADDRESS, DISCLAIMER, DOCTORS, PHONE, SNS } from '../../data/content.js';
import { asset } from '../../utils/asset.js';

const INFO = [`대표자 ${DOCTORS[0].name} | 사업자등록번호 000-00-00000`, ADDRESS, `T. ${PHONE} | F. 052-000-0001`];

// 웹 364 / 모바일 285 (아래 100px은 고정 메뉴 자리)
export default function Footer({ onNotice }) {
  return (
    <Box component="footer" sx={{ bgcolor: COLORS.footerBg, height: { xs: 285, md: 344, lg: 304, xl: 364 }, pt: { xs: '19px', md: '40px', lg: '60px', xl: '76px' } }}>
      <Container>
        <Box sx={{ position: 'relative', textAlign: { xs: 'center', md: 'left' } }}>
          <Typography
            sx={{ height: { xs: 69, md: 50, lg: 54, xl: 67 }, fontFamily: { xs: MARU.regular, md: MARU.bold }, fontSize: { xs: 16, md: 22, lg: 24, xl: 30 }, color: COLORS.cream, lineHeight: 'normal' }}
          >
            그린치과의원
          </Typography>

          <Box
            sx={{
              position: 'absolute',
              top: { xs: 28, md: 2, lg: 3, xl: 4 },
              right: { xs: '50%', md: 0 },
              transform: { xs: 'translateX(50%)', md: 'none' },
              display: 'flex',
              gap: { xs: '5.2px', md: '10px', xl: '13px' },
            }}
          >
            {SNS.map((sns) => (
              <ButtonBase
                key={sns.key}
                aria-label={sns.label}
                onClick={onNotice}
                sx={{
                  position: 'relative',
                  width: { xs: 18.4, md: 37, xl: 46 },
                  height: { xs: 18.4, md: 37, xl: 46 },
                  borderRadius: { xs: '4px', md: '8px', xl: '10px' },
                  bgcolor: 'rgba(250, 250, 247, 0.85)',
                  transition: 'background-color .2s',
                  '&:hover': { bgcolor: COLORS.cream },
                  '&::after': { content: '""', position: 'absolute', inset: '-10px -2.6px' },
                  '&.Mui-focusVisible': { outline: `2px solid ${COLORS.green}`, outlineOffset: 2 },
                }}
              >
                <Box component="img" src={asset(`ic/${sns.key}.svg`)} alt="" width={sns.w} height={sns.h} sx={{ width: `${(sns.w / 46) * 100}%`, height: 'auto' }} />
              </ButtonBase>
            ))}
          </Box>

          <Box sx={{ color: { xs: '#9C9C9C', md: COLORS.footerText }, fontSize: { xs: 11, md: 13, xl: 16 }, lineHeight: { xs: '16px', md: '22px', xl: '27px' } }}>
            {INFO.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </Box>
          <Typography
            sx={{ mt: { xs: '8px', md: '30px', lg: '36px', xl: '45px' }, fontSize: { xs: 10, md: 13, xl: 16 }, color: { xs: '#7F7A7A', md: COLORS.footerText }, lineHeight: 'normal' }}
          >
            © 2026 GREEN DENTAL CLINIC. All Rights Reserved.
          </Typography>
          <Typography sx={{ mt: { xs: '6px', md: '6px', xl: '8px' }, fontSize: { xs: 11, md: 13, xl: 16 }, color: { xs: '#9C9C9C', md: COLORS.footerText }, lineHeight: 'normal' }}>{DISCLAIMER}</Typography>
        </Box>
      </Container>
    </Box>
  );
}
