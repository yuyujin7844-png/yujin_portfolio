import { Box } from '@mui/material';
import CardRow from '../components/ui/CardRow.jsx';
import Container from '../components/ui/Container.jsx';
import ProductCard from '../components/ui/ProductCard.jsx';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import { PRODUCTS } from '../data/content.js';

// 네 가지 허브티 컬렉션
export default function CollectionSection({ onNotice }) {
  return (
    <Box component="section" id="collection" sx={{ pt: { xs: '173px', md: '120px', lg: '130px', xl: '200px' }, pb: { xs: '222px', md: '140px', lg: '156px', xl: '241px' } }}>
      <Container>
        <SectionTitle en="THE COLLECTION" ko="네 가지 허브티 컬렉션" />
        <CardRow label="허브티 컬렉션" columns={4} gap={{ md: '8px' }} sx={{ mt: { xs: '78px', md: '48px', lg: '60px', xl: '104px' } }}>
          {PRODUCTS.map((product) => (
            <ProductCard key={product.key} product={product} onNotice={onNotice} />
          ))}
        </CardRow>
      </Container>
    </Box>
  );
}
