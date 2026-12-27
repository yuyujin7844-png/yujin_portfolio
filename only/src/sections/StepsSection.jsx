import { Box } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import StepList from '../components/ui/StepList.jsx';

// 티를 즐기는 방법
export default function StepsSection() {
  return (
    <Box component="section" id="steps" sx={{ pt: { xs: '154px', md: '130px', lg: '150px', xl: '239px' } }}>
      <Container>
        <SectionTitle en="A CUP OF PAUSE" ko="티를 즐기는 방법" />
        <StepList sx={{ mt: { xs: '60px', md: '48px', lg: '60px', xl: '94px' } }} />
      </Container>
    </Box>
  );
}
