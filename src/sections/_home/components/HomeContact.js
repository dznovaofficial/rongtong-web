// @mui
import {
  Box,
  Stack,
  Container,
  Typography,
  Link,
  Divider,
  IconButton,
  Unstable_Grid2 as Grid,
} from '@mui/material';
// _mock
import { _socials } from 'src/_mock';
// components
import Iconify from 'src/components/iconify';
import Image from 'src/components/image';

// ----------------------------------------------------------------------

export default function HomeContact() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        overflow: 'hidden',
        bgcolor: 'primary.lighter',
      }}
    >
      <Container>
        <Grid
          container
          spacing={{ xs: 5, md: 3 }}
          alignItems={{ md: 'center' }}
          justifyContent={{ md: 'space-between' }}
          direction={{ xs: 'column-reverse', md: 'row' }}
        >
          <Grid xs={12} md={5} sx={{ color: 'grey.800' }}>
            <Typography
              variant="h2"
              sx={{
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              Get In Touch
            </Typography>

            <Stack sx={{ mt: 5, mb: 5 }} spacing={3}>
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle1' }}>
                  <Iconify icon="carbon:email" width={24} sx={{ mr: 1 }} /> Email
                </Stack>

                <Link color="inherit" variant="body1" href="mailto:rongtongauto@outlook.com">
                  rongtongauto@outlook.com
                </Link>
              </Stack>

              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle1' }}>
                  <Iconify icon="carbon:mobile" width={24} sx={{ mr: 1 }} /> Phone
                </Stack>

                <Link color="inherit" variant="body1" href="tel:+86-15723056173">
                  (+86) 157-2305-6173
                </Link>
              </Stack>

              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle1' }}>
                  <Iconify icon="carbon:location" width={24} sx={{ mr: 1 }} /> Address
                </Stack>

                <Link
                  color="inherit"
                  variant="body1"
                  target="_blank"
                  rel="noopener"
                  href="https://maps.app.goo.gl/Sn4Lt8zR8yc2wS9Q9"
                >
                  Room 001, 16th Floor, Wing Kin Square, Yuexiu District, Guangzhou, Guangdong,
                  China
                </Link>
              </Stack>

              <Divider sx={{ borderStyle: 'dashed', width: 1 }} />

              <Stack spacing={1} alignItems={{ xs: 'center', md: 'flex-start' }}>
                <Typography variant="subtitle1">Follow Us</Typography>
                <Stack direction="row">
                  {_socials.map((social) => (
                    <IconButton
                      key={social.value}
                      color="inherit"
                      target="_blank"
                      rel="noopener"
                      href={social.link}
                    >
                      <Iconify icon={social.icon} />
                    </IconButton>
                  ))}
                </Stack>
              </Stack>
            </Stack>
          </Grid>

          <Grid xs={12} md={5}>
            <Image
              alt="newsletter"
              src="/assets/illustrations/illustration_marketing_contact.svg"
              sx={{ maxWidth: 366, mx: 'auto' }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
