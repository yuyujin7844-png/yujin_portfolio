import { Box } from '@mui/material';
import Container from '../../components/ui/Container.jsx';
import CenterTitle from '../../components/ui/CenterTitle.jsx';
import { asset } from '../../utils/asset.js';

// 클리어 페퍼민트 소개
export default function LeafSection() {
  return (
    <Box component="section" sx={{ pt: { xs: '105px', md: '96px', lg: '112px', xl: '172px' } }}>
      <Container>
        <CenterTitle en="Clear Peppermint Tea" ko="클리어 페퍼민트" desc={['잎을 천천히 말려 향을 가둡니다.', '서늘한 끝맛이 흐트러진 하루를 정리합니다.']} />
        <Box component="img" src={asset('img/pd-leaf.webp')} alt="린넨 천 앞에 놓인 틴 케이스와 페퍼민트 잎" loading="lazy" sx={{ mt: { xs: '37px', md: '44px', lg: '52px', xl: '80px' }, width: '100%', height: 'auto', aspectRatio: '1440 / 1433' }} />
      </Container>
    </Box>
  );
}
