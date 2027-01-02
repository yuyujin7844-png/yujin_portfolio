import { Box, Typography } from '@mui/material';
import { FONT_EN, MAIN_CONTAINER_SX } from '../theme.js';
import { CONCEPTS } from '../data/concepts.js';
import { asset } from '../utils/asset.js';
import useAutoScroll from '../hooks/useAutoScroll.js';
import AutoScrollRow from '../components/ui/AutoScrollRow.jsx';
import Container from '../components/ui/Container.jsx';
import ConceptCard from '../components/ui/ConceptCard.jsx';

export default function ConceptSection() {
  const { ref } = useAutoScroll({ count: CONCEPTS.length });

  return (
    <Box
      component="section"
      id="concept"
      sx={{
        scrollMarginTop: { xs: '56px', tablet: 0 },
        pt: { xs: '118px', tablet: '5px' },
        pb: { xs: '176px', tablet: '220px', laptop: '280px', web: '427px' },
      }}
    >
      {/* flow-root: 카드 줄의 위쪽 여백이 컨테이너 밖으로 빠져나가지 않게 */}
      <Container sx={{ ...MAIN_CONTAINER_SX, display: 'flow-root' }}>
        {/* 좌측 세로 라인 + 세로 타이틀 */}
        <Box
          component="img"
          src={asset('ic/line-concept.svg')}
          alt=""
          sx={{
            display: { xs: 'none', tablet: 'block' },
            position: 'absolute',
            left: { tablet: 72, web: 40 },
            top: 0,
            width: { tablet: 225, laptop: 257, web: 321.014 },
            height: '1px',
            maxWidth: 'none',
            // 가로 선을 왼쪽 위 기준으로 세움
            transformOrigin: '0 0',
            transform: 'translateX(1px) rotate(90deg)',
          }}
        />
        <Typography
          component="h2"
          sx={{
            position: 'absolute',
            left: { xs: 20, tablet: 76, web: 45 },
            top: { xs: -24, tablet: 48, laptop: 58, web: 73 },
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            fontFamily: FONT_EN,
            fontWeight: 500,
            fontSize: { xs: 20, tablet: 26, laptop: 29, web: 36 },
            lineHeight: { xs: '23px', tablet: '30px', laptop: '34px', web: '42px' },
            color: 'rgba(39, 47, 50, 0.51)',
            whiteSpace: 'nowrap',
          }}
        >
          Studio Concept
        </Typography>

        {/* 웹·모바일은 시안처럼 화면 오른쪽 끝까지, 태블릿·노트북은 떠 있는 메뉴와 겹치지 않게 콘텐츠 폭까지 */}
        <AutoScrollRow
          scrollRef={ref}
          items={CONCEPTS}
          label="스튜디오 컨셉 카드 목록"
          renderItem={(c, isClone) => <ConceptCard concept={c} isClone={isClone} />}
          sx={{
            gap: { xs: '7.68px', tablet: '12px', laptop: '13px', web: '16px' },
            mt: { xs: 0, tablet: '120px', laptop: '145px', web: '181px' },
            ml: { xs: '38px', tablet: '52px', laptop: '66px', web: '82px' },
            mr: { xs: '-19px', tablet: 0, web: 'calc(50% - 50vw)' },
            pl: { xs: '52px', tablet: 0 },
          }}
        />
      </Container>
    </Box>
  );
}
