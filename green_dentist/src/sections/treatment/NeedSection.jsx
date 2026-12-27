import { Box, Typography } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import SubTitle from '../../components/ui/SubTitle.jsx';
import { COLORS } from '../../theme.js';
import { NEEDS } from '../../data/treatment.js';

// 이런 분께 필요해요 — 웹: 왼쪽 설명 + 오른쪽 목록 / 모바일: 제목 + 목록
export default function NeedSection() {
  return (
    <Box component="section" id="need" sx={{ pt: { xs: '56px', md: '80px', lg: '135px', xl: '208px' } }}>
      <Container>
        <Box
          sx={{
            mx: { xs: '-20px', md: 0 },
            px: { xs: '20px', md: '24px', lg: '40px', xl: '53px' },
            pr: { xl: '62px' },
            py: { xs: '59px', md: '70px', lg: '96px', xl: '121px' },
            boxSizing: 'border-box',
            minHeight: { xs: 468, md: 0 },
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 509fr) minmax(0, 728fr)' },
            columnGap: { lg: '60px', xl: '88px' },
            alignItems: 'center',
            alignContent: 'start',
            background: `linear-gradient(180deg, ${COLORS.cream} 0%, #E1E7C7 50%, ${COLORS.cream} 100%)`,
          }}
        >
          <Box>
            <SubTitle>이런 분께 필요해요</SubTitle>
            <Typography sx={{ display: { xs: 'none', md: 'block' }, mt: { md: '24px', lg: '48px', xl: '80px' }, px: { md: '60px', lg: 0 }, fontSize: { md: 16, lg: 18, xl: 22 }, color: COLORS.text, textAlign: 'center', lineHeight: 1.5, textWrap: { md: 'balance', xl: 'initial' } }}>
              임플란트는 자연치아와 유사한 기능과 형태를 재현함으로써, 치아 상실로 인한 불편함을 효과적으로 줄이고 건강한 일상으로의 회복을 돕습니다.
            </Typography>
          </Box>

          <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, mt: { xs: '66px', md: '44px', lg: 0 }, display: 'grid', gap: { xs: '10px', md: '14px', xl: '18px' } }}>
            {NEEDS.map((text, i) => (
              <Box
                component="li"
                key={text}
                sx={{ display: 'flex', alignItems: 'center', gap: { xs: '16px', md: '30px', lg: '36px', xl: '55px' }, height: { xs: 54, md: 76, lg: 82, xl: 104 }, pl: { xs: '16px', md: '30px', lg: '32px', xl: '51px' }, borderRadius: { xs: '4.2px', md: '8px', xl: '10px' }, bgcolor: COLORS.cream, boxShadow: { xs: '0 0 2px rgba(108, 116, 71, 0.32)', md: '0 0 4.7px rgba(108, 116, 71, 0.32)' } }}
              >
                <Box
                  component="span"
                  aria-hidden
                  sx={{ flexShrink: 0, display: 'grid', placeItems: 'center', width: { xs: 32, md: 52, lg: 58, xl: 76 }, height: { xs: 32, md: 52, lg: 58, xl: 76 }, borderRadius: '50%', bgcolor: COLORS.green, color: COLORS.cream, fontSize: { xs: 14, md: 19, lg: 21, xl: 26 }, fontWeight: 500 }}
                >
                  0{i + 1}
                </Box>
                <Typography sx={{ fontSize: { xs: 12, md: 16, xl: 20 }, color: COLORS.text }}>{text}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
