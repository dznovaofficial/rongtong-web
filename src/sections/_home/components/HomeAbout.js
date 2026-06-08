// @mui
import {
  Stack,
  Container,
  Typography,
  Button,
  Divider,
  Box,
  Unstable_Grid2 as Grid,
} from '@mui/material';
// utils
import { fShortenNumber } from 'src/utils/formatNumber';
// routes
import { paths } from 'src/routes/paths';
// components
import Image from 'src/components/image';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

const ROWS = [
  {
    label: 'Countries Served',
    total: 50,
    content:
      "From Southeast Asia to Europe and Latin America — we've delivered across every major market.",
  },
  {
    label: 'Vehicles Exported',
    total: 3000,
    content: 'EVs, SUVs, sedans, and commercial vehicles — shipped and delivered without a hitch.',
  },
  {
    label: 'Years in the Industry',
    total: 10,
    content:
      'A decade of manufacturer relationships, trade expertise, and hard-won logistics know-how.',
  },
];

// ----------------------------------------------------------------------

export default function HomeAbout() {
  return (
    <Container
      sx={{
        py: { xs: 5, md: 10 },
      }}
    >
      <Image
        alt="landing about"
        src="/assets/images/home/home_about.png"
        ratio="16/9"
        sx={{
          borderRadius: 1.5,
          mb: { xs: 5, md: 10 },
        }}
      />

      <Grid
        container
        columnSpacing={{ xs: 0, md: 3 }}
        rowSpacing={{ xs: 5, md: 0 }}
        justifyContent="space-between"
      >
        <Grid
          xs={12}
          md={5}
          sx={{
            textAlign: { xs: 'center', md: 'right' },
          }}
        >
          <Typography component="div" variant="overline" sx={{ color: 'text.disabled' }}>
            Who We Are
          </Typography>

          <Typography variant="h2" sx={{ my: 3 }}>
            China Insiders. Global Thinkers.
          </Typography>

          <Typography sx={{ color: 'text.secondary' }}>
            RongTong Auto was founded in Guangzhou in 2014 by a team of automotive professionals who
            saw one thing clearly: China was building some of the world&apos;s most competitive
            vehicles, and the world didn&apos;t know it yet.
            <br />A decade later, we&apos;ve helped dealers, fleet operators, and private buyers
            across 50+ countries access Chinese vehicles at factory-direct prices — navigating the
            language barriers, regulatory complexities, and logistics so our clients don&apos;t have
            to. We&apos;re not a marketplace.
            <br />
            We&apos;re a dedicated partner — with boots on the ground in China and a network built
            on real manufacturer relationships, not middlemen.
          </Typography>

          <Button
            size="large"
            color="inherit"
            endIcon={<Iconify icon="carbon:chevron-right" />}
            sx={{ my: 5 }}
            target="_blank"
            rel="noopener"
            href={paths.social.facebook}
          >
            Learn more
          </Button>
        </Grid>

        <Grid xs={12} md={6}>
          <Stack spacing={5}>
            {ROWS.map((row) => (
              <Stack
                key={row.label}
                direction="row"
                alignItems="center"
                divider={
                  <Divider
                    flexItem
                    orientation="vertical"
                    sx={{ ml: 3, mr: 5, borderStyle: 'dashed' }}
                  />
                }
              >
                <Stack spacing={1} sx={{ width: 1, maxWidth: 100 }}>
                  <Stack direction="row">
                    <Typography variant="h2">{fShortenNumber(row.total)}</Typography>
                    <Box component="span" sx={{ color: 'primary.main', typography: 'h4' }}>
                      +
                    </Box>
                  </Stack>

                  <Typography variant="overline" sx={{ color: 'text.disabled' }}>
                    {row.label}
                  </Typography>
                </Stack>

                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {row.content}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
