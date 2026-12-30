import React, { useContext, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';
import DataObjectRoundedIcon from '@mui/icons-material/DataObjectRounded';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { useTheme } from '@mui/material/styles';
import { ColorModeContext } from '../context/ColorModeContext';
import { NAV_LINKS } from '../data/content';
import { FONT_DISPLAY, getWorkbenchTokens } from '../theme';

const Header: React.FC = () => {
  const theme = useTheme();
  const tokens = getWorkbenchTokens(theme);
  const colorMode = useContext(ColorModeContext);
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);

  const isMenuOpen = Boolean(menuAnchorEl);
  const isDark = theme.palette.mode === 'dark';

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMenuAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setMenuAnchorEl(null);
  };

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        top: 0,
        zIndex: (t) => t.zIndex.appBar,
        backgroundColor: tokens.surface,
        borderBottom: `1px solid ${tokens.outlineVariant}`,
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          width: '100%',
          maxWidth: 1280,
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          minHeight: { xs: 64, sm: 64 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 3,
        }}
      >
        <Link
          href="#"
          underline="none"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.25,
            borderRadius: '6px',
            '&:focus-visible': {
              outline: `2px solid ${tokens.primary}`,
              outlineOffset: 3,
            },
          }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              borderRadius: '6px',
              backgroundColor: tokens.primary,
              color: tokens.onPrimary,
              flexShrink: 0,
            }}
          >
            <DataObjectRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
          <Typography
            component="span"
            sx={{
              fontFamily: FONT_DISPLAY,
              fontSize: { xs: '1.05rem', sm: '1.25rem' },
              fontWeight: 600,
              lineHeight: 1.4,
              letterSpacing: '-0.15px',
              color: tokens.onSurface,
              whiteSpace: 'nowrap',
            }}
          >
            JSON to TOON Converter
          </Typography>
        </Link>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 3 } }}>
          <Box
            component="nav"
            aria-label="Primary Navigation"
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 3,
            }}
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                underline="none"
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  lineHeight: '20px',
                  letterSpacing: '0.1px',
                  color: tokens.onSurfaceVariant,
                  borderRadius: '4px',
                  transition: 'color 120ms ease-out',
                  '&:hover': {
                    color: tokens.onSurface,
                  },
                  '&:focus-visible': {
                    outline: `2px solid ${tokens.primary}`,
                    outlineOffset: 3,
                  },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>

          <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
            <IconButton
              onClick={colorMode.toggleColorMode}
              aria-label="Toggle color theme"
              sx={{
                width: 36,
                height: 36,
                backgroundColor: tokens.surfaceContainerLow,
                border: `1px solid ${tokens.outlineVariant}`,
                color: tokens.onSurface,
                '&:hover': {
                  backgroundColor: tokens.surfaceContainerHigh,
                },
              }}
            >
              {isDark ? (
                <LightModeOutlinedIcon sx={{ fontSize: 19 }} />
              ) : (
                <DarkModeOutlinedIcon sx={{ fontSize: 19 }} />
              )}
            </IconButton>
          </Tooltip>

          <Box sx={{ display: { xs: 'inline-flex', md: 'none' } }}>
            <IconButton
              aria-label="Open navigation menu"
              aria-controls={isMenuOpen ? 'mobile-nav-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={isMenuOpen ? 'true' : undefined}
              onClick={handleOpenMenu}
              sx={{
                width: 36,
                height: 36,
                backgroundColor: tokens.surfaceContainerLow,
                border: `1px solid ${tokens.outlineVariant}`,
                color: tokens.onSurface,
                '&:hover': {
                  backgroundColor: tokens.surfaceContainerHigh,
                },
              }}
            >
              <MenuRoundedIcon sx={{ fontSize: 20 }} />
            </IconButton>
            <Menu
              id="mobile-nav-menu"
              anchorEl={menuAnchorEl}
              open={isMenuOpen}
              onClose={handleCloseMenu}
              slotProps={{
                paper: {
                  sx: {
                    mt: 1,
                    minWidth: 180,
                    backgroundColor: tokens.surfaceContainerLow,
                    border: `1px solid ${tokens.outlineVariant}`,
                    color: tokens.onSurface,
                    boxShadow: 'none',
                  },
                },
              }}
            >
              {NAV_LINKS.map((item) => (
                <MenuItem
                  key={item.href}
                  component="a"
                  href={item.href}
                  onClick={handleCloseMenu}
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: tokens.onSurface,
                    '&:hover': {
                      backgroundColor: tokens.surfaceContainerHigh,
                    },
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
