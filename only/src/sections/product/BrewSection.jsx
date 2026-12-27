import { Box } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import StepList from '../../components/ui/StepList.jsx';
import CenterTitle from '../../components/ui/CenterTitle.jsx';

// 티를 즐기는 방법 — 웹: 가운데 큰 제목 / 모바일: 왼쪽 제목 + 구분선
export default function BrewSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '124px', md: '96px', lg: '112px', xl: '172px' } }}>
      <Container>
        <Box sx={{ display: { md: 'none' } }}>
          <SectionTitle en="A CUP OF PAUSE" ko="티를 즐기는 방법" weight={400} />
        </Box>
        <CenterTitle en="A Cup Of Pause" ko="티를 즐기는 방법" sx={{ display: { xs: 'none', md: 'block' } }} />
        <StepList sx={{ mt: { xs: '60px', md: '56px', lg: '100px', xl: '298px' } }} />
      </Container>
    </Box>
  );
}
