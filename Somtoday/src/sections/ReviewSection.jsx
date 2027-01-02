import { Box, Link, Typography } from '@mui/material';
import { COLORS, FONT_EN, FONT_KO, MAIN_CONTAINER_SX } from '../theme.js';
import { REVIEWS } from '../data/reviews.js';
import { asset } from '../utils/asset.js';
import useAutoScroll from '../hooks/useAutoScroll.js';
import AutoScrollRow from '../components/ui/AutoScrollRow.jsx';
import Container from '../components/ui/Container.jsx';
import ReviewCard from '../components/ui/ReviewCard.jsx';

export default function ReviewSection() {
  const { ref, scrollNext } = useAutoScroll({ count: REVIEWS.length });

  return (
    <Box
      component="section"
      id="review"
      sx={{
        scrollMarginTop: { xs: '56px', tablet: 0 },
        bgcolor: COLORS.sky,
        pt: { xs: '37px', tablet: '80px', laptop: '95px', web: '142px' },
        pb: { xs: '82px', tablet: '140px', laptop: '172px', web: '264px' },
      }}
    >
      <Container sx={MAIN_CONTAINER_SX}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Typography
            component="h2"
            sx={{
              ml: { xs: 0, web: '-2px' },
              fontFamily: FONT_EN,
              fontWeight: 500,
              fontSize: { xs: 20, tablet: 28, laptop: 30, web: 36 },
              lineHeight: { xs: '23px', tablet: '34px', web: '42px' },
              color: '#FFFFFA',
            }}
          >
            Review
          </Typography>
          {/* 모바일 시안에는 없는 버튼 */}
          <Link
            component="button"
            type="button"
            onClick={scrollNext}
            underline="hover"
            sx={{
              display: { xs: 'none', tablet: 'block' },
              fontFamily: FONT_KO,
              fontWeight: 700,
              fontSize: 16,
              lineHeight: '23px',
              color: COLORS.bg,
            }}
          >
            더보기
          </Link>
        </Box>

        <Box
          component="img"
          src={asset('ic/line-review.svg')}
          alt=""
          sx={{
            height: '1px',
            mt: { xs: '4px', tablet: '12px', web: '14px' },
            mx: { xs: '-19px', tablet: 0 },
            width: { xs: 'calc(100% + 38px)', tablet: '100%' },
            maxWidth: 'none',
          }}
        />

        <AutoScrollRow
          scrollRef={ref}
          items={REVIEWS}
          copies={3}
          label="리뷰 카드 목록"
          renderItem={(r) => <ReviewCard review={r} />}
          sx={{
            gap: { xs: '5.94px', tablet: '8px', web: '10px' },
            mt: { xs: '36px', tablet: '36px', laptop: '40px', web: '54px' },
            mr: { xs: '-19px', tablet: 0 },
          }}
        />
      </Container>
    </Box>
  );
}
