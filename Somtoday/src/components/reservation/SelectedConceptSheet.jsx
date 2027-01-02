import { useEffect, useRef, useState } from 'react';
import { Box, ButtonBase, IconButton, Typography } from '@mui/material';
import { COLORS, FONT_PRETENDARD } from '../../theme.js';
import { asset } from '../../utils/asset.js';
import { won } from '../../utils/format.js';
import { findConcept } from '../../utils/price.js';
import ActionButton from './ActionButton.jsx';
import ConceptIncludes from './ConceptIncludes.jsx';

const textSx = { fontFamily: FONT_PRETENDARD, lineHeight: 1.2, whiteSpace: 'nowrap' };

// 모바일: 화면 아래 고정된 선택 내역 시트 (360×307)
// 위쪽 손잡이를 누르면 선택 내역을 접어 카드가 더 넓게 보인다
export default function SelectedConceptSheet({ value, total, onRemove, onNext, nextLabel }) {
  // 화면이 짧으면 시트가 컨셉 카드를 다 가리므로 접은 상태로 시작
  const [open, setOpen] = useState(() => window.innerHeight >= 740);
  const listRef = useRef(null);
  const prevCount = useRef(value.length);
  const many = value.length > 1;

  // 새로 고르면 방금 추가한 항목이 보이도록 끝으로 이동
  useEffect(() => {
    const el = listRef.current;
    if (value.length > prevCount.current) el?.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    prevCount.current = value.length;
  }, [value.length]);

  return (
    <Box
      component="section"
      aria-label="선택한 컨셉"
      sx={{
        display: { xs: 'block', tablet: 'none' },
        boxSizing: 'border-box', // Container의 content-box가 상속되지 않게
        position: 'fixed',
        zIndex: 20,
        left: 0,
        right: 0,
        bottom: 0,
        px: '20px',
        pb: 'calc(16px + env(safe-area-inset-bottom))',
        bgcolor: '#FFFFFF',
        borderRadius: '10px 10px 0 0',
        boxShadow: '0 -2px 4px rgba(212, 212, 212, 0.2)',
      }}
    >
      <ButtonBase
        aria-label={open ? '선택 내역 접기' : '선택 내역 펼치기'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        sx={{ display: 'flex', width: '100%', height: 31 }}
      >
        <Box sx={{ width: 32, height: 3, borderRadius: '2px', bgcolor: COLORS.handle }} />
      </ButtonBase>

      <Box
        ref={listRef}
        component="ul"
        sx={{
          display: open ? 'flex' : 'none',
          gap: '8px',
          height: 130,
          mx: many ? '-20px' : 0,
          my: 0,
          px: many ? '20px' : 0,
          scrollPaddingInline: '20px',
          listStyle: 'none',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {value.map((no) => {
          const concept = findConcept(no);
          return (
            <Box
              component="li"
              key={no}
              sx={{
                position: 'relative',
                flex: 'none',
                // 여러 개면 다음 항목이 살짝 보이게 해서 옆으로 넘길 수 있음을 알림
                width: many ? 'calc(100% - 28px)' : '100%',
                maxWidth: many ? 420 : 'none',
                scrollSnapAlign: 'start',
                bgcolor: COLORS.sheetCard,
                borderRadius: '4px',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', height: 48, pt: '10px', pl: '13px', borderBottom: `1px solid ${COLORS.sheetLine}` }}>
                <Typography sx={{ ...textSx, fontSize: 14, color: '#000' }}>concept {no}</Typography>
                <Typography sx={{ ...textSx, fontSize: 16, fontWeight: 500, color: '#000' }}>{concept.title}</Typography>
              </Box>
              <IconButton
                aria-label={`${concept.title} 선택 해제`}
                onClick={() => onRemove(no)}
                sx={{ position: 'absolute', right: 0, top: 0, width: 40, height: 36, p: 0, borderRadius: '4px' }}
              >
                <img src={asset('ic/close.svg')} alt="" width={20} height={20} />
              </IconButton>
              <ConceptIncludes
                sx={{ mt: '8px', pr: '10px', textAlign: 'right', fontFamily: FONT_PRETENDARD, fontSize: 12, lineHeight: '16px', color: COLORS.body }}
              />
            </Box>
          );
        })}
        {value.length === 0 && (
          <Box
            component="li"
            sx={{ display: 'grid', placeItems: 'center', width: '100%', bgcolor: COLORS.sheetCard, borderRadius: '4px', fontFamily: FONT_PRETENDARD, fontSize: 14, color: COLORS.body }}
          >
            촬영할 컨셉을 선택해 주세요.
          </Box>
        )}
      </Box>

      <Box
        aria-live="polite"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: open ? 85 : 45, pt: open ? '11px' : 0, px: '2px', color: COLORS.body }}
      >
        <Typography component="span" sx={{ ...textSx, fontSize: 16 }}>TOTAL</Typography>
        <Typography component="span" sx={{ ...textSx, fontSize: 20, fontWeight: 500 }}>{won(total)}</Typography>
      </Box>

      <ActionButton
        disabled={value.length === 0}
        onClick={onNext}
        sx={{ width: '100%', height: 45, borderRadius: '2px', fontFamily: FONT_PRETENDARD, fontSize: 16 }}
      >
        {nextLabel}
      </ActionButton>
    </Box>
  );
}
