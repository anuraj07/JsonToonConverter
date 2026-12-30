import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import { useTheme } from '@mui/material/styles';
import { FAQ_ITEMS } from '../data/content';
import { FONT_DISPLAY, getWorkbenchTokens } from '../theme';

const FAQ: React.FC = () => {
  const theme = useTheme();
  const tokens = getWorkbenchTokens(theme);

  return (
    <Box
      component="section"
      id="faq"
      aria-labelledby="faq-heading"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        scrollMarginTop: 96,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Typography
          id="faq-heading"
          component="h2"
          sx={{
            fontFamily: FONT_DISPLAY,
            fontSize: { xs: '1.625rem', md: '2rem' },
            fontWeight: 600,
            lineHeight: { xs: '34px', md: '40px' },
            letterSpacing: '-0.4px',
            color: tokens.onSurface,
          }}
        >
          FAQ
        </Typography>
        <Typography
          sx={{
            fontSize: '0.875rem',
            lineHeight: '22px',
            color: tokens.onSurfaceVariant,
            maxWidth: '65ch',
          }}
        >
          Common questions about TOON syntax, token savings, and browser-only privacy.
        </Typography>
      </Box>

      <Box
        sx={{
          borderRadius: '8px',
          border: `1px solid ${tokens.outlineVariant}`,
          backgroundColor: tokens.surfaceContainerLow,
          overflow: 'hidden',
        }}
      >
        {FAQ_ITEMS.map((faq, index) => (
          <Accordion
            key={faq.question}
            defaultExpanded={index === 0}
            disableGutters
            elevation={0}
            square
            sx={{
              backgroundColor: 'transparent',
              color: tokens.onSurface,
              borderBottom:
                index < FAQ_ITEMS.length - 1 ? `1px solid ${tokens.outlineVariant}` : 'none',
              '&:before': {
                display: 'none',
              },
            }}
          >
            <AccordionSummary
              expandIcon={
                <ExpandMoreRoundedIcon sx={{ fontSize: 20, color: tokens.onSurfaceVariant }} />
              }
              sx={{
                px: 3,
                py: 0.75,
                minHeight: 56,
                transition: 'background-color 120ms ease-out',
                '&:hover': {
                  backgroundColor: tokens.surfaceContainer,
                },
                '&.Mui-focusVisible': {
                  backgroundColor: tokens.surfaceContainer,
                  outline: `2px solid ${tokens.primary}`,
                  outlineOffset: -2,
                },
              }}
            >
              <Typography
                component="h3"
                sx={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  lineHeight: '24px',
                  color: tokens.onSurface,
                }}
              >
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 3, pt: 0, pb: 2.5 }}>
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  lineHeight: '22px',
                  color: tokens.onSurfaceVariant,
                  maxWidth: '75ch',
                }}
              >
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
};

export default FAQ;
