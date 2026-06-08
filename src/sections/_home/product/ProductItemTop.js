import PropTypes from 'prop-types';
// next
import NextLink from 'next/link';
// @mui
import { Stack, Box, Paper, Button } from '@mui/material';
// hooks
import useResponsive from 'src/hooks/useResponsive';
// routes
import { paths } from 'src/routes/paths';
// components
import Iconify from 'src/components/iconify';
import Image from 'src/components/image';
import TextMaxLine from 'src/components/text-max-line';
//
import { ProductPrice } from '../../_e-commerce/components';

// ----------------------------------------------------------------------

export default function ProductItemTop({ product, variant = 'small', sx }) {
  const isMdUp = useResponsive('up', 'md');

  const isLarge = isMdUp && variant === 'large';

  const coverImg = <Image src={product.coverImg} />;

  const nameText = (
    <TextMaxLine variant="h5" line={1}>
      {product.name}
    </TextMaxLine>
  );

  const priceText = (
    <ProductPrice price={product.price} sx={{ typography: 'h5', color: 'text.disabled' }} />
  );

  const moreBtn = (
    <Button
      component={NextLink}
      color="inherit"
      sx={{ flexShrink: 0 }}
      endIcon={<Iconify icon="carbon:chevron-right" />}
      target="_blank"
      rel="noopener"
      href={paths.social.whatsapp}
    >
      More Details
    </Button>
  );

  const renderLargeItem = (
    <Stack spacing={5}>
      {coverImg}

      <Stack spacing={5} direction="row" alignItems="center">
        <Stack spacing={1} flexGrow={1}>
          {nameText}
          {priceText}
        </Stack>

        {moreBtn}
      </Stack>
    </Stack>
  );

  const renderSmallItem = (
    <Box
      gap={3}
      display="grid"
      gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}
      sx={{ height: 1 }}
    >
      <Box
        sx={{
          order: { sm: 2 },
        }}
      >
        {coverImg}
      </Box>

      <Stack spacing={1}>
        {nameText}
        {priceText}

        <Stack
          flexGrow={1}
          alignItems={{ xs: 'flex-end', sm: 'flex-start' }}
          justifyContent="flex-end"
          sx={{ pt: 5 }}
        >
          {moreBtn}
        </Stack>
      </Stack>
    </Box>
  );

  return (
    <Paper
      sx={{
        p: 5,
        borderRadius: 2,
        bgcolor: 'background.neutral',
        ...sx,
      }}
    >
      {isLarge ? renderLargeItem : renderSmallItem}
    </Paper>
  );
}

ProductItemTop.propTypes = {
  product: PropTypes.shape({
    coverImg: PropTypes.string,
    name: PropTypes.string,
    price: PropTypes.string,
  }),
  sx: PropTypes.object,
  variant: PropTypes.string,
};
