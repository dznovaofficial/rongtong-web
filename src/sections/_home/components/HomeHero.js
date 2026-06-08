// @mui
import { alpha, styled } from '@mui/material/styles';
import { Container, Typography, Button, Box, Unstable_Grid2 as Grid } from '@mui/material';
// utils
import { bgGradient } from 'src/utils/cssStyles';
// hooks
import useResponsive from 'src/hooks/useResponsive';
// routes
import { paths } from 'src/routes/paths';
// components
import Image from 'src/components/image';

// ----------------------------------------------------------------------

const StyledRoot = styled('div')(({ theme }) => ({
  ...bgGradient({
    color: alpha(theme.palette.background.default, 0.9),
    imgUrl: '/assets/background/overlay_1.jpg',
  }),
  overflow: 'hidden',
}));

// ----------------------------------------------------------------------

export default function HomeHero() {
  const isMdUp = useResponsive('up', 'md');

  return (
    <StyledRoot>
      <Container
        sx={{
          py: 15,
          display: { md: 'flex' },
          alignItems: { md: 'center' },
          height: { md: `100vh` },
        }}
      >
        <Grid container columnSpacing={{ xs: 0, md: 10 }}>
          <Grid
            xs={12}
            md={6}
            lg={5}
            sx={{
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            <Typography variant="h1">
              Drive the
              <Box component="span" sx={{ color: 'primary.main' }}>
                {` Future`}
              </Box>
              <br /> From China
            </Typography>

            <Typography sx={{ color: 'text.secondary', my: 3 }}>
              RongTong Auto connects global buyers and dealers with China&apos;s most competitive
              vehicle manufacturers — handling sourcing, compliance, shipping, and delivery
              end-to-end.
            </Typography>

            <Button
              color="inherit"
              size="large"
              variant="contained"
              target="_blank"
              rel="noopener"
              href={paths.social.whatsapp}
            >
              Get a Quote
            </Button>
          </Grid>

          {isMdUp && (
            <Grid xs={12} md={6} lg={7}>
              <Image
                visibleByDefault
                disabledEffect
                alt="marketing market"
                src="/assets/images/home/home_hero.png"
              />
            </Grid>
          )}
        </Grid>
      </Container>
    </StyledRoot>
  );
}
