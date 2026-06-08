// @mui
import { Box, Typography, Container } from '@mui/material';
// _mock
import { _products } from 'src/_mock';
//
import { ProductItemHot, ProductItemTop } from '../product';

// ----------------------------------------------------------------------

export default function HomeFeaturedProducts() {
  return (
    <Container
      sx={{
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography
        variant="h3"
        sx={{
          mb: 8,
          textAlign: { xs: 'center', md: 'unset' },
        }}
      >
        Top Vehicules
      </Typography>

      <Box
        gap={3}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          md: 'repeat(2, 1fr)',
        }}
        sx={{ mb: { xs: 3, md: 8 } }}
      >
        <ProductItemTop variant="large" product={_products[0]} />

        <Box
          gap={3}
          display="grid"
          gridTemplateRows={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <ProductItemTop product={_products[1]} />
          <ProductItemTop product={_products[2]} />
        </Box>
      </Box>

      <Box
        gap={3}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)',
        }}
      >
        {_products.slice(3, 7).map((product) => (
          <ProductItemHot key={product.id} product={product} />
        ))}
      </Box>
    </Container>
  );
}
