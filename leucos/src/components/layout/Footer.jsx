import { Box, Link, Typography } from '@mui/material';
import Container from '../ui/Container.jsx';
import { COLORS } from '../../theme.js';
import { SNS } from '../../data/content.js';
import { asset } from '../../utils/asset.js';

// 푸터 로고 (웹 215 × 63 / 노트북 172 × 50.4 / 모바일 129 × 37.8) — LEUCOS 워드마크 + TEA TREE SKINCARE 두 조각
function FooterLogo() {
  return (
    <Box role="img" aria-label="LEUCOS TEA TREE SKINCARE" sx={{ position: 'relative', width: { xs: 129, md: 215, lg: 172, xl: 215 }, height: { xs: 37.8, md: 63, lg: 50.4, xl: 63 }, flexShrink: 0 }}>
      <Box
        component="img"
        src={asset('ic/footer-logo-top.svg')}
        alt=""
        width={164.213}
        height={27.775}
        sx={{ position: 'absolute', left: 0, top: 0, width: '98.33%', height: '56.68%' }}
      />
      <Box
        component="img"
        src={asset('ic/footer-logo-bottom.svg')}
        alt=""
        width={164}
        height={11.6786}
        sx={{ position: 'absolute', left: 0, top: '76.21%', width: '98.2%', height: '23.83%' }}
      />
    </Box>
  );
}

export default function Footer() {
  return (
    <Box component="footer" id="footer" sx={{ mt: { xs: 0, md: '140px', lg: '137px', xl: '196px' }, bgcolor: COLORS.footerBg }}>
      <Container
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'center', md: 'stretch' },
          justifyContent: 'space-between',
          gap: { xs: '34px', md: '24px' },
          pt: { xs: '92px', md: '56px', lg: '62px', xl: '78px' },
          pb: { xs: '64px', md: '48px', lg: '47px', xl: '59px' },
        }}
      >
        <Box
          sx={{
            pt: { md: '17px', lg: '14px', xl: '17px' },
            display: 'flex',
            flexDirection: 'column',
            alignItems: { xs: 'center', md: 'flex-start' },
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          <FooterLogo />
          <Box sx={{ mt: { xs: '19px', md: '28px', lg: '37px', xl: '46px' }, fontSize: { xs: 12, md: 16, lg: 13, xl: 16 }, color: COLORS.footerText, lineHeight: 'normal' }}>
            <Typography sx={{ font: 'inherit' }}>(주)레우코스 | 서울특별시 ○○구 ○○로 00</Typography>
            <Typography sx={{ font: 'inherit', mt: { xs: '9px', md: '4px' } }}>소비자상담실 1588-0000 | www.leucos.kr</Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-end' }, lineHeight: 'normal' }}>
          <Typography sx={{ fontSize: { xs: 13, md: 16, lg: 13, xl: 16 }, fontWeight: 500, color: COLORS.forest, lineHeight: 'normal' }}>
            CONTACT US
          </Typography>
          <Link
            href="tel:1588-0000"
            underline="none"
            sx={{ mt: { xs: '4px', md: '7px', lg: '6px', xl: '7px' }, fontSize: { xs: 16, md: 28, lg: 26, xl: 32 }, fontWeight: 600, color: COLORS.forest, lineHeight: 'normal' }}
          >
            1588 - 0000
          </Link>
          <Box sx={{ mt: { xs: '11px', md: '15px', lg: '12px', xl: '15px' }, display: 'flex', gap: '10px', fontSize: { xs: 12, md: 14, lg: 12, xl: 14 }, color: COLORS.body }}>
            <span>평일 10:00 ~ 17:00</span>
            <span>토, 일 공휴일 휴무</span>
          </Box>
          <Box sx={{ mt: { xs: '10px', md: '29px', lg: '23px', xl: '29px' }, display: 'flex', gap: { xs: '6.6px', md: '11px', lg: '9px', xl: '11px' } }}>
            {SNS.map((sns) => (
              <Link
                key={sns.key}
                href="#"
                aria-label={sns.label}
                sx={{ display: 'block', transition: 'opacity .2s', '&:hover': { opacity: 0.7 } }}
              >
                <Box component="img" src={asset(sns.icon)} alt="" width={44} height={44} sx={{ width: { xs: 26.4, md: 44, lg: 35, xl: 44 }, height: { xs: 26.4, md: 44, lg: 35, xl: 44 } }} />
              </Link>
            ))}
          </Box>
        </Box>
      </Container>

      {/* 카피라이트 바 — 웹 47px 한 줄 / 모바일 54px 두 줄 */}
      <Box
        sx={{
          bgcolor: COLORS.footerBar,
          boxSizing: 'border-box',
          minHeight: { xs: 54, md: 47, lg: 38, xl: 47 },
          px: '20px',
          py: { xs: '12px', md: '15px', lg: '11px', xl: '15px' },
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          flexWrap: { md: 'wrap' },
          alignItems: 'center',
          justifyContent: 'center',
          columnGap: '10px',
          rowGap: '2px',
          fontSize: { xs: 10, md: 14, lg: 12, xl: 14 },
          lineHeight: 'normal',
          textAlign: 'center',
        }}
      >
        <Box component="span" sx={{ color: COLORS.copyright }}>© 2026 LEUCOS. All rights reserved.</Box>
        <Box component="span" sx={{ color: COLORS.notice }}>본 사이트는 포트폴리오용으로 제작한 가상 브랜드입니다.</Box>
      </Box>
    </Box>
  );
}
