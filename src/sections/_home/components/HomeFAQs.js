import { m } from 'framer-motion';
import { useState } from 'react';
// @mui
import { alpha } from '@mui/material/styles';
import {
  Box,
  Button,
  Accordion,
  Container,
  Typography,
  AccordionDetails,
  AccordionSummary,
  Unstable_Grid2 as Grid,
} from '@mui/material';
// hooks
import useResponsive from 'src/hooks/useResponsive';
// routes
import { paths } from 'src/routes/paths';
// assets
import { Pattern01 } from 'src/assets/illustrations/pattern';
// components
import Iconify from 'src/components/iconify';
import { MotionViewport, varFade } from 'src/components/animate';

// ----------------------------------------------------------------------

const CONTENTS = [
  {
    question: `What types of vehicles do you export?`,
    answer: `We export a wide range of vehicles, including new and used cars, SUVs, trucks, and commercial vehicles. All cars meet international standards and undergo thorough inspection before shipment.`,
  },
  {
    question: 'Which countries do you ship to?',
    answer: `We export vehicles worldwide. Popular destinations include Europe, North America, the Middle East, Africa, and Southeast Asia. Shipping options and regulations vary by country, so please contact us for specific destinations.`,
  },
  {
    question: 'How do I place an order?',
    answer: `You can place an order by contacting us via our website, email, or phone. Once you provide the vehicle specifications and destination, we’ll provide a quotation and guide you through the purchase and export process.`,
  },
  {
    question: 'Are your vehicles inspected?',
    answer: `Yes. Each vehicle undergoes a rigorous quality check, including engine performance, body condition, mileage verification, and compliance with international safety standards.`,
  },
  {
    question: 'Can you handle all shipping and documentation?',
    answer: `Absolutely. We handle all shipping arrangements, including container booking, customs clearance, export documentation, and delivery to your port of choice.`,
  },
  {
    question: 'How long does it take for a vehicle to arrive?',
    answer: `Delivery times vary by destination. Generally, shipping takes between 15 to 60 days, depending on the port, customs procedures, and shipping method chosen.`,
  },
  {
    question: 'Can I order a car that is not listed on your website?',
    answer: `Yes. If you have a specific make, model, or configuration in mind, contact us. We can source vehicles according to your specifications.`,
  },
  {
    question: 'What payment methods do you accept?',
    answer: `We accept bank transfers (T/T). Details will be provided in your quotation.`,
  },
  {
    question: 'Are there any restrictions on exporting cars from China?',
    answer: `Some vehicles may have restrictions due to emissions standards, age, or local regulations in the destination country. We provide guidance to ensure compliance with international import laws.`,
  },
  {
    question: 'How do I track my shipment?',
    answer: `Once your vehicle is shipped, we provide tracking details so you can monitor its progress until it arrives at the port.`,
  },
  {
    question: 'What makes your service different from other exporters?',
    answer: `We specialize in reliable sourcing, strict quality checks, and full logistics support, ensuring a smooth, transparent, and safe export process for our clients worldwide.`,
  },
];

// ----------------------------------------------------------------------

export default function HomeFAQs() {
  const isSmUp = useResponsive('up', 'sm');

  const [expanded, setExpanded] = useState(false);

  const handleChangeExpanded = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Container
      component={MotionViewport}
      sx={{
        position: 'relative',
        py: { xs: 5, md: 10 },
      }}
    >
      <Grid container spacing={{ md: 3 }} justifyContent="center">
        <Grid xs={12} md={8}>
          <m.div variants={varFade().in}>
            <Typography variant="h2" sx={{ textAlign: 'center' }}>
              Frequently Asked Questions
            </Typography>
          </m.div>

          <Box
            sx={{
              my: { xs: 8, md: 10 },
            }}
          >
            {CONTENTS.map((faq) => (
              <m.div key={faq.question} variants={varFade().in}>
                <Accordion
                  expanded={expanded === faq.question}
                  onChange={handleChangeExpanded(faq.question)}
                >
                  <AccordionSummary>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                      {faq.question}
                    </Typography>

                    <Iconify
                      width={24}
                      icon={expanded === faq.question ? 'carbon:subtract' : 'carbon:add'}
                    />
                  </AccordionSummary>

                  <AccordionDetails>
                    <Typography>{faq.answer}</Typography>
                  </AccordionDetails>
                </Accordion>
              </m.div>
            ))}
          </Box>

          <Box
            sx={{
              borderWidth: 1,
              borderRadius: 3,
              textAlign: 'center',
              borderStyle: 'dashed',
              borderColor: (theme) => alpha(theme.palette.grey[500], 0.32),
              px: { xs: 3, md: 8 },
              py: { xs: 6, md: 8 },
            }}
          >
            <m.div variants={varFade().inUp}>
              <Typography variant="h3">Still Have Questions?</Typography>
            </m.div>

            <m.div variants={varFade().inUp}>
              <Typography sx={{ mt: 3, mb: 5, color: 'text.secondary' }}>
                Please describe your case to receive the most accurate advice.
              </Typography>
            </m.div>

            <m.div variants={varFade().inUp}>
              <Button
                size="large"
                color="inherit"
                variant="contained"
                endIcon={<Iconify icon="carbon:launch" />}
                target="_blank"
                rel="noopener"
                href={paths.social.whatsapp}
              >
                Contact us
              </Button>
            </m.div>
          </Box>
        </Grid>
      </Grid>

      {isSmUp && (
        <Pattern01
          sx={{
            top: 80,
            left: 0,
            right: 0,
            zIndex: -1,
            mx: 'auto',
            maxWidth: 600,
            maxHeight: 600,
          }}
        />
      )}
    </Container>
  );
}
