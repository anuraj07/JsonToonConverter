import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { getWorkbenchTokens } from '../theme';

const Footer: React.FC = () => {
  const theme = useTheme();
  const tokens = getWorkbenchTokens(theme);

  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        mt: 'auto',
        borderTop: `1px solid ${tokens.outlineVariant}`,
        backgroundColor: tokens.surfaceContainerLow,
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1280,
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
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
          Client-Side JSON → TOON Utility
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
