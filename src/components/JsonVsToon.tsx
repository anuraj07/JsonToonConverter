import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { COMPARISON_ROWS } from '../data/content';
import { FONT_DISPLAY, getWorkbenchTokens } from '../theme';

const JsonVsToon: React.FC = () => {
  const theme = useTheme();
  const tokens = getWorkbenchTokens(theme);

  return (
    <Box
      component="section"
      id="json-vs-toon"
      aria-labelledby="comparison-heading"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        scrollMarginTop: 96,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Typography
          id="comparison-heading"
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
          JSON vs TOON
        </Typography>
        <Typography
          sx={{
            fontSize: '0.875rem',
            lineHeight: '22px',
            color: tokens.onSurfaceVariant,
            maxWidth: '65ch',
          }}
        >
          Why Token-Oriented Object Notation outperforms standard JSON for LLM context windows.
        </Typography>
      </Box>

      <Box
        sx={{
          borderRadius: '8px',
          border: `1px solid ${tokens.outlineVariant}`,
          backgroundColor: tokens.surfaceContainerLow,
          overflowX: 'auto',
        }}
      >
        <Box
          component="table"
          sx={{
            width: '100%',
            minWidth: 640,
            textAlign: 'left',
            borderCollapse: 'collapse',
          }}
        >
          <Box component="thead">
            <Box
              component="tr"
              sx={{
                backgroundColor: tokens.surfaceContainer,
                borderBottom: `1px solid ${tokens.outlineVariant}`,
              }}
            >
              <Box
                component="th"
                scope="col"
                sx={{
                  px: 3,
                  py: 2,
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.25px',
                  color: tokens.onSurfaceVariant,
                }}
              >
                Feature
              </Box>
              <Box
                component="th"
                scope="col"
                sx={{
                  px: 3,
                  py: 2,
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.25px',
                  color: tokens.onSurfaceVariant,
                }}
              >
                JSON
              </Box>
              <Box
                component="th"
                scope="col"
                sx={{
                  px: 3,
                  py: 2,
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.25px',
                  color: tokens.secondary,
                }}
              >
                TOON
              </Box>
            </Box>
          </Box>
          <Box component="tbody">
            {COMPARISON_ROWS.map((row, index) => (
              <Box
                component="tr"
                key={row.feature}
                sx={{
                  borderBottom:
                    index < COMPARISON_ROWS.length - 1
                      ? `1px solid ${tokens.outlineVariant}`
                      : 'none',
                  transition: 'background-color 120ms ease-out',
                  '&:hover': {
                    backgroundColor: tokens.surfaceContainer,
                  },
                }}
              >
                <Box
                  component="td"
                  sx={{
                    px: 3,
                    py: 2,
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: tokens.onSurface,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.feature}
                </Box>
                <Box
                  component="td"
                  sx={{
                    px: 3,
                    py: 2,
                    fontSize: '0.875rem',
                    lineHeight: '22px',
                    color: tokens.onSurfaceVariant,
                  }}
                >
                  {row.json}
                </Box>
                <Box
                  component="td"
                  sx={{
                    px: 3,
                    py: 2,
                    fontSize: '0.875rem',
                    lineHeight: '22px',
                    color: row.highlightToon ? tokens.secondary : tokens.onSurface,
                    fontWeight: row.highlightToon ? 500 : 400,
                    fontVariantNumeric: row.highlightToon ? 'tabular-nums' : 'normal',
                  }}
                >
                  {row.toon}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default JsonVsToon;
