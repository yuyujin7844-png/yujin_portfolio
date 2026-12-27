import { Tab, Tabs } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import { COLORS } from '../../theme.js';
import { TABS } from '../../data/detail.js';

// 상세정보 / 구매후기 / 상품문의 탭
export default function DetailTabs({ value, onChange }) {
  return (
    <Container sx={{ mt: { xs: '79px', md: '100px', lg: '111px', xl: '158px' } }}>
      <Tabs
        value={value}
        onChange={(_, next) => onChange(next)}
        centered
        aria-label="상품 정보"
        sx={{
          mx: { xs: '-20px', md: 0 },
          minHeight: 0,
          borderBottom: '1px solid rgba(98, 98, 98, 0.27)',
          '& .MuiTabs-indicator': {
            height: '1px',
            bgcolor: 'transparent',
            display: 'flex',
            justifyContent: 'center',
            // 모바일은 탭(1/3 폭)보다 짧은 80px 밑줄
            '&::after': { content: '""', width: '100%', maxWidth: { xs: 80, md: 183, lg: 146, xl: 183 }, bgcolor: '#303F0F' },
          },
        }}
      >
        {TABS.map((tab) => (
          <Tab
            key={tab.key}
            value={tab.key}
            label={tab.label}
            id={`tab-${tab.key}`}
            aria-controls="detail-panel"
            sx={{
              flex: { xs: 1, md: '0 0 194px', lg: '0 0 155px', xl: '0 0 194px' },
              minHeight: 0,
              p: { xs: '12px 0', lg: '10px 0', xl: '12px 0' },
              fontSize: { xs: 14, md: 20, lg: 16, xl: 20 },
              fontWeight: 400,
              lineHeight: 'normal',
              color: COLORS.ink333,
              '&.Mui-selected': { fontWeight: 500, color: '#1E1B1B' },
              '&.Mui-focusVisible': { outline: `2px solid ${COLORS.green}`, outlineOffset: -2 },
            }}
          />
        ))}
      </Tabs>
    </Container>
  );
}
