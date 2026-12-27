import { Box } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import CenterTitle from '../../components/ui/CenterTitle.jsx';
import { asset } from '../../utils/asset.js';

// 네 가지 허브티 한눈에 보기
export default function LineupSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '120px', md: '100px', lg: '156px', xl: '246px' } }}>
      <Container>
        <CenterTitle en="Only, Herbal Tea" desc={['맑게, 편안하게, 따뜻하게, 부드럽게.', '네 가지 쉼 중에서 오늘을 고르세요.']} lineHeight={1.5} />
        <Box sx={{ mt: { xs: '32px', md: '44px', lg: '52px', xl: '80px' }, mx: { xs: '-20px', md: 0 } }}>
          <Box component="img" src={asset('img/pd-four.webp')} alt="클리어, 캄, 소프트, 웜 네 가지 틴 케이스" loading="lazy" sx={{ width: '100%', height: 'auto', aspectRatio: '1440 / 804', objectFit: 'cover' }} />
        </Box>
      </Container>
    </Box>
  );
}
