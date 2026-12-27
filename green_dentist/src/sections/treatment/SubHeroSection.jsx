import { Box, ButtonBase, Typography } from '@mui/material';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import { COLORS, FONT, MARU } from '../../theme.js';
import { CURRENT_TAB, TABS } from '../../data/treatment.js';
import { asset } from '../../utils/asset.js';

// 원 크기: 모바일 59 / 태블릿 92 / 노트북 100 / 웹 124.8 — 아이콘도 같은 비율로 줄인다
const TAB_SIZE = { xs: 59.3, md: 92, lg: 100, xl: 124.8 };
const byTab = (value) => Object.fromEntries(Object.entries(TAB_SIZE).map(([key, size]) => [key, `${(value * size) / 124.8}px`]));

function TreatmentTab({ tab, onNotice }) {
  const active = tab.key === CURRENT_TAB;
  return (
    <ButtonBase
      disableRipple
      aria-current={active ? 'page' : undefined}
      onClick={active ? undefined : () => onNotice(`${tab.label} 페이지는 준비 중이에요.`)}
      sx={{
        flexShrink: 0,
        position: 'relative',
        width: TAB_SIZE,
        height: TAB_SIZE,
        borderRadius: '50%',
        fontFamily: FONT,
        fontSize: { xs: 10, md: 13, lg: 14, xl: active ? 17.6 : 16 },
        fontWeight: active ? 500 : 400,
        color: active ? COLORS.cream : COLORS.text,
        bgcolor: active ? COLORS.olive : 'rgba(250, 250, 247, 0.3)',
        boxShadow: active ? '0 3.2px 3.2px rgba(65, 69, 46, 0.25)' : '0 0 3.2px rgba(65, 69, 46, 0.2)',
        cursor: active ? 'default' : 'pointer',
        transition: 'background-color .25s',
        '&:hover': { bgcolor: active ? COLORS.olive : 'rgba(250, 250, 247, 0.75)' },
        '&.Mui-focusVisible': { outline: `2px solid ${COLORS.olive}`, outlineOffset: 3 },
      }}
    >
      {/* 아이콘 아래쪽을 맞춰 높이가 달라도 글자와의 간격이 같다 */}
      <Box component="img" src={asset(`ic/tab-${tab.key}.svg`)} alt="" width={tab.w} height={tab.h} sx={{ position: 'absolute', bottom: byTab(tab.key === 'aesthetic' ? 56 : 51), width: byTab(tab.w), height: byTab(tab.h) }} />
      <Box component="span" sx={{ position: 'absolute', top: byTab(84), whiteSpace: 'nowrap', lineHeight: 1.2 }}>
        {tab.label}
      </Box>
    </ButtonBase>
  );
}

// 진료과목 첫 화면 — 웹 1920 × 792 / 모바일 360 × 471
export default function SubHeroSection({ onNotice }) {
  return (
    <Box
      component="section"
      id="top"
      sx={{ position: 'relative', boxSizing: 'border-box', height: { xs: 471, md: 560, lg: 580, xl: 792 }, pt: { xs: '129px', md: '150px', lg: '172px', xl: '261px' }, background: 'linear-gradient(180deg, #D5DDB7 0%, #F3F5EC 100%)', isolation: 'isolate' }}
    >
      <Box component="img" src={asset('img/sub-bg.webp')} alt="" sx={{ position: 'absolute', inset: 0, zIndex: -1, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.2 }} />
      <SectionTitle as="h1" en="IMPLANT" enFont={MARU.semiBold} title="빠진 자리에, 다시 단단한 치아를" />
      <Typography sx={{ mt: { xs: '64px', md: '30px', lg: '34px', xl: '45px' }, fontSize: { xs: 14, md: 16, xl: 18 }, color: COLORS.body, textAlign: 'center' }}>
        정밀한 진단부터 치료 후 관리까지,
        <br />내 치아처럼 편안하게 쓸 수 있도록 함께합니다.
      </Typography>
      <Box
        component="nav"
        aria-label="진료과목"
        sx={{ position: 'absolute', insetInline: 0, top: { xs: 339, md: 378, lg: 400, xl: 570 }, display: 'flex', justifyContent: 'center', gap: { xs: 'min(7px, 1.9vw)', sm: '14px', md: '16px', xl: '20px' } }}
      >
        {TABS.map((tab) => (
          <TreatmentTab key={tab.key} tab={tab} onNotice={onNotice} />
        ))}
      </Box>
    </Box>
  );
}
