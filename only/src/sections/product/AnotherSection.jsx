import { Box, Typography } from '@mui/material';
import CardRow from '../../components/ui/CardRow.jsx';
import Container from '../../components/ui/Container.jsx';
import ProductCard from '../../components/ui/ProductCard.jsx';
import { COLORS, GARAMOND } from '../../theme.js';
import { PRODUCTS } from '../../data/content.js';

const OTHERS = PRODUCTS.filter((product) => product.key !== 'clear');

// 다른 허브티 세 가지
export default function AnotherSection({ onNotice }) {
  return (
    <Box component="section" sx={{ pt: { xs: '124px', md: '100px', lg: '160px', xl: '252px' }, pb: { xs: '74px', md: '80px', lg: '96px', xl: '143px' } }}>
      <Container>
        <Box sx={{ mx: { xs: '-20px', md: 0 }, px: { xs: '20px', md: 0 }, pb: { xs: '19px', md: '12px', xl: '14px' }, borderBottom: `1px solid ${COLORS.desc}` }}>
          <Typography component="h2" sx={{ fontFamily: GARAMOND, fontWeight: 400, fontSize: { xs: 18, md: 23, lg: 24, xl: 28 }, color: COLORS.ink, lineHeight: { xs: '22px', md: '28px', xl: '34px' } }}>
            ANOTHER PAUSE
          </Typography>
        </Box>
        <CardRow label="다른 허브티" columns={3} gap={{ md: '10px', lg: '12px', xl: '16px' }} sx={{ mt: { xs: '65px', md: '36px', lg: '44px', xl: '66px' } }}>
          {OTHERS.map((product) => (
            <ProductCard key={product.key} product={product} wide onNotice={onNotice} />
          ))}
        </CardRow>
      </Container>
    </Box>
  );
}
