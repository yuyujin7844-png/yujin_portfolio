import { useEffect, useRef } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { COLORS, FONT_PRETENDARD } from '../../theme.js';
import { CONCEPT_PRICE } from '../../data/reservation.js';
import useDragScroll from '../../hooks/useDragScroll.js';
import { asset } from '../../utils/asset.js';
import { won } from '../../utils/format.js';
import { findConcept } from '../../utils/price.js';
import ActionButton from './ActionButton.jsx';
import ConceptIncludes from './ConceptIncludes.jsx';

// 좌표는 웹 시안 px 그대로 쓰고 구간별 배율(--s)을 곱한다
const s = (px) => `calc(${px}px * var(--s))`;
const small = { xs: 14, web: 16 };

// 선택 카드 (672×294)
function SelectedCard({ concept, onRemove }) {
  return (
    <Box
      component="li"
      sx={{ position: 'relative', flex: 'none', width: s(672), height: s(294), bgcolor: COLORS.bg, borderRadius: '6px' }}
    >
      <Box
        component="img"
        src={asset(concept.image)}
        alt=""
        draggable={false}
        sx={{ position: 'absolute', left: s(16), top: s(31), width: s(309), height: s(231), objectFit: 'cover', borderRadius: '6px' }}
      />
      <Box sx={{ position: 'absolute', left: s(336), top: s(43) }}>
        <Typography sx={{ fontFamily: FONT_PRETENDARD, fontSize: small, lineHeight: s(19), color: COLORS.ink }}>
          concept {concept.no}
        </Typography>
        <Typography
          sx={{ fontFamily: FONT_PRETENDARD, fontWeight: 500, fontSize: { xs: 17, web: 20 }, lineHeight: s(24), color: COLORS.ink }}
        >
          {concept.title}
        </Typography>
      </Box>
      <ConceptIncludes
        sx={{
          position: 'absolute',
          left: s(335),
          top: s(131),
          fontFamily: FONT_PRETENDARD,
          fontSize: small,
          lineHeight: s(27),
          color: COLORS.body,
          whiteSpace: 'nowrap',
        }}
      />
      <Typography
        sx={{
          position: 'absolute',
          right: s(26),
          top: s(241),
          fontFamily: FONT_PRETENDARD,
          fontWeight: 500,
          fontSize: { xs: 16, web: 18 },
          lineHeight: s(22),
          color: COLORS.ink,
        }}
      >
        {won(CONCEPT_PRICE)}
      </Typography>
      <IconButton
        aria-label={`${concept.title} 선택 해제`}
        onClick={onRemove}
        sx={{ position: 'absolute', right: s(10), top: s(10), width: 36, height: 36, p: 0 }}
      >
        <img src={asset('ic/close.svg')} alt="" width={36} height={36} />
      </IconButton>
    </Box>
  );
}

// 웹·노트북·태블릿: 고른 컨셉과 합계를 보여주는 하늘색 영역 (1440×595)
export default function SelectedConceptTray({ value, total, onRemove, onNext, nextLabel }) {
  const scrollRef = useDragScroll();
  const prevCount = useRef(value.length);

  // 새로 고르면 방금 추가한 카드가 보이도록 끝으로 이동
  useEffect(() => {
    const el = scrollRef.current;
    if (value.length > prevCount.current) el?.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    prevCount.current = value.length;
  }, [value.length, scrollRef]);

  return (
    <Box
      component="section"
      aria-label="선택한 컨셉"
      sx={{
        '--s': { xs: '0.74', laptop: '0.8', web: '1' },
        display: { xs: 'none', tablet: 'block' },
        mt: { tablet: '140px', laptop: '200px', web: '323px' },
        pt: s(63),
        pb: s(39),
        bgcolor: COLORS.sky,
      }}
    >
      <Box
        ref={scrollRef}
        component="ul"
        sx={{
          display: 'flex',
          gap: s(10),
          minHeight: s(294),
          m: 0,
          ml: s(19),
          mr: s(26),
          p: 0,
          listStyle: 'none',
          overflowX: 'auto',
          cursor: 'grab',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {value.length > 0 ? (
          value.map((no) => <SelectedCard key={no} concept={findConcept(no)} onRemove={() => onRemove(no)} />)
        ) : (
          <Box component="li" sx={{ m: 'auto', fontFamily: FONT_PRETENDARD, fontSize: { xs: 16, web: 18 }, color: COLORS.ink }}>
            촬영할 컨셉을 선택해 주세요.
          </Box>
        )}
      </Box>

      <Box aria-live="polite" sx={{ mt: s(27), pr: s(34), textAlign: 'right', fontFamily: FONT_PRETENDARD, color: COLORS.body }}>
        <Box sx={{ fontSize: small, lineHeight: '19px' }}>TOTAL</Box>
        <Box sx={{ mt: '7px', fontWeight: 500, fontSize: { xs: 22, web: 26 }, lineHeight: '31px' }}>{won(total)}</Box>
      </Box>

      <ActionButton
        disabled={value.length === 0}
        onClick={onNext}
        sx={{
          display: 'flex',
          mx: 'auto',
          mt: s(45),
          width: { xs: 300, web: 370 },
          height: { xs: 56, web: 70 },
          fontFamily: FONT_PRETENDARD,
          fontSize: { xs: 17, web: 20 },
          // 배경이 하늘색이라 hover는 진한 청록으로
          '&:hover': { bgcolor: COLORS.deep },
        }}
      >
        {nextLabel}
      </ActionButton>
    </Box>
  );
}
