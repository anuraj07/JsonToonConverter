import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { FONT_DISPLAY, getWorkbenchTokens } from '../theme';

interface ConversionStatsProps {
  jsonTokenCount: number;
  toonTokenCount: number;
}

const ConversionStats: React.FC<ConversionStatsProps> = ({ jsonTokenCount, toonTokenCount }) => {
  const theme = useTheme();
  const tokens = getWorkbenchTokens(theme);

  const tokensSaved = toonTokenCount > 0 ? Math.max(0, jsonTokenCount - toonTokenCount) : 0;
  const reductionPercentage =
    jsonTokenCount > 0 && toonTokenCount > 0
      ? ((tokensSaved / jsonTokenCount) * 100).toFixed(1)
      : '0.0';

  const stats = [
    {
      label: 'Token Reduction',
      value: `${reductionPercentage}%`,
      color: tokens.secondary,
    },
    {
      label: 'Tokens Saved',
      value: String(tokensSaved),
      color: tokens.primary,
    },
    {
      label: 'Final Tokens',
      value: String(toonTokenCount),
      color: tokens.onSurface,
    },
  ];

  return (
    <Box
      component="article"
      sx={{
        p: { xs: 2.5, sm: 3 },
        borderRadius: '8px',
        backgroundColor: tokens.surfaceContainerLow,
        border: `1px solid ${tokens.outlineVariant}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Box
        component="header"
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontFamily: FONT_DISPLAY,
            fontSize: '1.25rem',
            fontWeight: 600,
            lineHeight: '28px',
            letterSpacing: '-0.15px',
            color: tokens.onSurface,
          }}
        >
          Conversion Statistics
        </Typography>
        <Typography
          component="span"
          sx={{
            fontSize: '0.75rem',
            fontWeight: 500,
            lineHeight: '16px',
            letterSpacing: '0.25px',
            color: tokens.onSurfaceVariant,
          }}
        >
          Estimated LLM Tokenizer Impact
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: { xs: 2, md: 3 },
        }}
      >
        {stats.map((stat) => (
          <Box
            key={stat.label}
            sx={{
              p: 2,
              borderRadius: '6px',
              backgroundColor: tokens.surfaceContainer,
              border: `1px solid ${tokens.outlineVariant}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 0.5,
            }}
          >
            <Typography
              component="span"
              sx={{
                fontSize: '0.75rem',
                fontWeight: 500,
                lineHeight: '16px',
                letterSpacing: '0.25px',
                color: tokens.onSurfaceVariant,
              }}
            >
              {stat.label}
            </Typography>
            <Typography
              component="span"
              sx={{
                fontFamily: FONT_DISPLAY,
                fontSize: '2rem',
                fontWeight: 600,
                lineHeight: '40px',
                letterSpacing: '-0.4px',
                color: stat.color,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {stat.value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ConversionStats;
