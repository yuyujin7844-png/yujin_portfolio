import { Box } from '@mui/material';
import CenterTitle from '../../components/ui/CenterTitle.jsx';
import Container from '../../components/ui/Container.jsx';
import { asset } from '../../utils/asset.js';

// 열어보는 순간 — 설명은 웹에서 한 줄, 모바일에서 두 줄
export default function OpeningSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '85px', md: '110px', lg: '180px', xl: '332px' } }}>
      <Container>
        <CenterTitle
          en="THE OPENING"
          ko="열어보는 순간"
          desc={['천천히 열리도록 만들었습니다.', '서랍 안쪽에서 쉼표가 드러납니다.']}
          koSx={{ mt: { xs: '5px', md: '8px', lg: '10px', xl: '14px' }, fontSize: { xs: 18, md: 20, lg: 22, xl: 26 }, lineHeight: { xs: '23px', md: '26px', lg: '28px', xl: '33px' } }}
          sx={{ '& p:last-of-type > span': { display: { md: 'inline' } }, '& p:last-of-type > span + span': { ml: { md: '0.5em' } } }}
        />
        <Box sx={{ mt: { xs: '64px', md: '24px', lg: '40px', xl: '129px' }, mx: { xs: '-20px', md: 0 } }}>
          <Box component="img" src={asset('img/gf-box-1.webp')} alt="서랍처럼 열리는 ONLY, 선물 상자 두 개" loading="lazy" sx={{ width: '100%', height: 'auto', aspectRatio: '1' }} />
        </Box>
      </Container>
    </Box>
  );
}
