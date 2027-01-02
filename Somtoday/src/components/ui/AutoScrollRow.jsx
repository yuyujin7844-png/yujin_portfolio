import { Box } from '@mui/material';

// 자동으로 흐르는 카드 줄. 끊김 없이 이어지도록 같은 목록을 copies벌 렌더링한다.
// 두 번째 벌부터는 화면 낭독기와 Tab 이동에서 제외 (renderItem의 isClone)
export default function AutoScrollRow({ scrollRef, items, renderItem, copies = 2, label, sx }) {
  return (
    <Box
      ref={scrollRef}
      role="group"
      aria-label={label}
      sx={{
        position: 'relative',
        display: 'flex',
        boxSizing: 'border-box', // Container의 content-box가 카드까지 상속되지 않게
        overflowX: 'auto',
        overflowY: 'hidden',
        cursor: 'grab',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
        ...sx,
      }}
    >
      {Array.from({ length: copies }, (_, copy) =>
        items.map((item, i) => (
          <Box key={`${copy}-${i}`} aria-hidden={copy > 0 || undefined} sx={{ flex: 'none', display: 'flex' }}>
            {renderItem(item, copy > 0)}
          </Box>
        ))
      )}
    </Box>
  );
}
