import { Box, Button, Typography } from '@mui/material';
import CenterTitle from '../../components/ui/CenterTitle.jsx';
import Container from '../../components/ui/Container.jsx';
import { COLORS, GARAMOND, RIDI } from '../../theme.js';
import { GIFT_ITEMS } from '../../data/gift.js';
import { asset, pageUrl } from '../../utils/asset.js';

// 구성 카드 — 웹 710 × 356 (번호 표시) / 모바일 320 × 239 (버튼이 아래 가운데)
function GiftCard({ item, onNotice }) {
  const link = item.page ? { href: pageUrl(item.page) } : { onClick: () => onNotice('준비 중인 제품이에요.') };

  return (
    <Box component="li" sx={{ order: { xs: item.mobileOrder, md: 0 }, position: 'relative', overflow: 'hidden', bgcolor: '#F8F8F8', height: { xs: 239, md: 280, lg: 288, xl: 356 }, maxWidth: { xs: 420, md: 'none' }, width: '100%', mx: 'auto' }}>
      <Box component="img" src={asset(`img/can-${item.key}.webp`)} alt="" loading="lazy" sx={{ position: 'absolute', left: { xs: 0, lg: '2%' }, top: { xs: 4, md: '51%' }, transform: { md: 'translateY(-50%)' }, width: { xs: 'clamp(130px, 80vw - 126px, 162px)', sm: 162, md: '47%', lg: '49.6%' }, maxWidth: { md: 224, lg: 'none' }, height: 'auto', aspectRatio: '4 / 5' }} />
      {/* 글 묶음의 가운데가 카드 폭의 71% 자리에 오도록 */}
      <Box sx={{ position: 'absolute', left: '71.2%', top: { xs: 48, md: 28, lg: 28, xl: 39 }, transform: 'translateX(-50%)', textAlign: 'center', whiteSpace: 'nowrap', color: COLORS.desc }}>
        <Typography aria-hidden sx={{ display: { xs: 'none', md: 'block' }, fontFamily: GARAMOND, fontStyle: 'italic', fontWeight: 500, fontSize: { md: 28, lg: 32, xl: 40 }, lineHeight: { md: '34px', lg: '38px', xl: '48px' }, color: 'rgba(26, 26, 26, 0.58)' }}>
          {item.no}
        </Typography>
        <Typography component="h3" sx={{ mt: { md: '2px', xl: '4px' }, fontFamily: GARAMOND, fontWeight: 400, fontSize: { xs: 16, md: 17, lg: 18, xl: 20 }, lineHeight: { xs: '19px', md: '22px', xl: '24px' }, color: COLORS.ink }}>
          {item.en}
        </Typography>
        <Typography sx={{ mt: { xs: '8px', xl: '10px' }, fontFamily: RIDI, fontSize: { xs: 12, md: 13, lg: 14, xl: 15 }, lineHeight: { xs: '15px', md: '18px', xl: '19px' }, color: COLORS.ink }}>{item.ko}</Typography>
        <Box sx={{ width: '1px', height: { xs: 10, lg: 13, xl: 16 }, mx: 'auto', mt: { xs: '5px', xl: '7px' }, mb: { xs: '8px', md: '6px', xl: '9px' }, background: 'linear-gradient(#7D7F7E, #E2E5E4)' }} />
        <Typography sx={{ fontSize: { xs: 'clamp(10px, 3.33vw, 12px)', md: 'clamp(12px, 1.46vw, 14px)', lg: 'clamp(13px, 1.25vw, 16px)', xl: 16 }, letterSpacing: { md: '-0.03em', lg: 0 }, lineHeight: { xs: '14px', md: '19px' }, color: { xs: COLORS.muted, md: 'inherit' } }}>{item.desc}</Typography>
        <Typography sx={{ mt: { xs: '8px', md: '8px', xl: '10px' }, fontSize: { xs: 10, md: 12, xl: 13 }, letterSpacing: '0.03em', lineHeight: { xs: '13px', md: '18px', xl: '19.5px' }, color: { xs: COLORS.muted, md: 'inherit' } }}>
          30 tea bags · 60g
          <br />
          개별 포장 · 무표백 필터
        </Typography>
      </Box>
      <Button
        {...link}
        aria-label={`${item.ko} 자세히 보기`}
        sx={{ position: 'absolute', left: { xs: '50%', md: '71.2%' }, bottom: { xs: 14, md: 24, lg: 28, xl: 42 }, transform: 'translateX(-50%)', width: { xs: '80%', md: 150, lg: 170, xl: 200 }, height: { xs: 36, xl: 40 }, bgcolor: COLORS.ink, color: COLORS.ivory, fontSize: { xs: 12, md: 13, xl: 14 }, letterSpacing: '0.03em', '&:hover': { bgcolor: COLORS.step } }}
      >
        자세히 보기
      </Button>
    </Box>
  );
}

// 구성 — 네 가지 허브티
export default function InsideSection({ onNotice }) {
  return (
    <Box component="section" id="inside" sx={{ pt: { xs: '88px', md: '80px', lg: '104px', xl: '165px' } }}>
      <Container>
        <CenterTitle en="WHAT'S INSIDE" ko="구성" desc={['맑게, 편안하게, 따뜻하게, 부드럽게.', '네 가지 쉼을 한 상자에 담았습니다.']} koSx={{ mt: { xs: '5px', md: '8px', lg: '10px', xl: '12px' } }} />
        <Box component="img" src={asset('img/pd-four.webp')} alt="클리어, 캄, 소프트, 웜 네 가지 틴 케이스" loading="lazy" sx={{ mt: { xs: '61px', md: '44px', lg: '52px', xl: '80px' }, width: '100%', height: 'auto', aspectRatio: '1440 / 804', objectFit: 'cover' }} />
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: '38px', md: '80px', lg: '120px', xl: '269px' }, display: 'grid', gridTemplateColumns: { md: 'repeat(2, minmax(0, 1fr))' }, columnGap: { md: '12px', lg: '16px', xl: '20px' }, rowGap: { xs: '11px', md: '12px', xl: '14px' } }}>
          {GIFT_ITEMS.map((item) => (
            <GiftCard key={item.key} item={item} onNotice={onNotice} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
