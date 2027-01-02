import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import PageLayout from '../components/layout/PageLayout.jsx';
import MenuCard from '../components/ui/MenuCard.jsx';
import MenuDialog from '../components/ui/MenuDialog.jsx';
import { COLORS, HEADER_HEIGHT, PAGE_PX } from '../theme.js';
import { DONUTS, DONUT_ORDER, MENU_TABS } from '../data/menu.js';
import { asset } from '../utils/asset.js';
import useMenuHash from '../hooks/useMenuHash.js';

export default function MenuPage() {
  const [tab, setTab] = useState(MENU_TABS[0]);
  const { openId, open, close } = useMenuHash();
  // 닫히는 동안에도 내용이 보이도록 마지막으로 연 메뉴를 기억
  const [shownId, setShownId] = useState(openId);
  if (openId && openId !== shownId) setShownId(openId);

  return (
    <PageLayout hasBack>
      <Box sx={{ position: 'relative', mt: `${HEADER_HEIGHT}px`, aspectRatio: '360 / 223', overflow: 'hidden' }}>
        <Box
          component="img"
          src={asset('img/menu-hero.webp')}
          alt="디어도넛을 들고 있는 두 사람"
          sx={{ position: 'absolute', top: '-61.74%', left: '-1.88%', width: '103.79%' }}
        />
        <Box aria-hidden sx={{ position: 'absolute', insetInline: 0, bottom: 0, height: 63, background: 'linear-gradient(rgba(247, 237, 215, 0), rgba(247, 237, 215, 0.56) 50%, rgba(247, 237, 215, 0.8))' }} />
        <Typography component="h1" sx={{ position: 'absolute', insetInline: 0, bottom: 14, fontSize: 18, lineHeight: '21px', color: COLORS.brown, textAlign: 'center' }}>
          메뉴 소개
        </Typography>
      </Box>

      <Box role="group" aria-label="메뉴 종류" sx={{ mt: '35px', mx: PAGE_PX, p: '6.5px 7px', display: 'flex', justifyContent: 'space-between', borderRadius: '68px', bgcolor: COLORS.card }}>
        {MENU_TABS.map((name) => (
          <ButtonBase
            key={name}
            aria-pressed={tab === name}
            onClick={() => setTab(name)}
            sx={{
              flex: '0 1 76px',
              height: 30,
              borderRadius: '15px',
              border: '1px solid',
              borderColor: tab === name ? COLORS.yellow : 'transparent',
              fontSize: 15,
              fontWeight: 500,
              color: tab === name ? COLORS.brown : COLORS.tabOff,
              '&::after': { content: '""', position: 'absolute', inset: '-7px 0' },
            }}
          >
            {name}
          </ButtonBase>
        ))}
      </Box>

      {tab === 'Donuts' ? (
        <Box sx={{ mt: '50px', mb: '45px', mx: PAGE_PX, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25.5px 12px' }}>
          {DONUT_ORDER.map((id, index) => (
            <MenuCard key={`${id}-${index}`} {...DONUTS[id]} onClick={() => open(id)} />
          ))}
        </Box>
      ) : (
        <Typography sx={{ py: '140px', fontSize: 16, lineHeight: 1.6, color: COLORS.tabOff, textAlign: 'center' }}>
          {tab} 메뉴를 준비하고 있어요 🍩
        </Typography>
      )}

      <MenuDialog menu={DONUTS[shownId]} open={Boolean(openId)} onClose={close} />
    </PageLayout>
  );
}
