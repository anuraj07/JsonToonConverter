import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import ContentPasteOutlinedIcon from '@mui/icons-material/ContentPasteOutlined';
import MemoryOutlinedIcon from '@mui/icons-material/MemoryOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { HOW_IT_WORKS_STEPS, type StepItem } from '../data/content';
import { FONT_DISPLAY, getWorkbenchTokens } from '../theme';

const HowItWorks: React.FC = () => {
  const theme = useTheme();
  const tokens = getWorkbenchTokens(theme);

  const renderIcon = (icon: StepItem['icon']) => {
    switch (icon) {
      case 'paste':
        return <ContentPasteOutlinedIcon sx={{ fontSize: 20, color: tokens.primary }} aria-hidden="true" />;
      case 'convert':
        return <MemoryOutlinedIcon sx={{ fontSize: 20, color: tokens.primary }} aria-hidden="true" />;
      case 'copy':
        return (
          <CheckCircleOutlineRoundedIcon
            sx={{ fontSize: 20, color: tokens.secondary }}
            aria-hidden="true"
          />
        );
    }
  };

  return (
    <Box
      component="section"
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        scrollMarginTop: 96,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Typography
          id="how-it-works-heading"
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
          How It Works
        </Typography>
        <Typography
          sx={{
            fontSize: '0.875rem',
            lineHeight: '22px',
            color: tokens.onSurfaceVariant,
            maxWidth: '65ch',
          }}
        >
          Three fast steps to strip redundant JSON punctuation before sending context to any LLM.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: 3,
          alignItems: 'stretch',
        }}
      >
        {HOW_IT_WORKS_STEPS.map((step) => (
          <Box
            key={step.title}
            component="article"
            sx={{
              p: 3,
              borderRadius: '8px',
              backgroundColor: tokens.surfaceContainerLow,
              border: `1px solid ${tokens.outlineVariant}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 1.25,
            }}
          >
            <Box
              component="header"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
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
                {step.title}
              </Typography>
              {renderIcon(step.icon)}
            </Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                lineHeight: '22px',
                color: tokens.onSurfaceVariant,
                textWrap: 'pretty',
              }}
            >
              {step.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default HowItWorks;
