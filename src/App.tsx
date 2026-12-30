import { useState, useMemo, useEffect } from 'react';
import { ThemeProvider, CssBaseline, Box, type PaletteMode } from '@mui/material';
import { Header, Converter, HowItWorks, JsonVsToon, FAQ, Footer } from './components';
import { ColorModeContext } from './context/ColorModeContext';
import { createAmberWorkbenchTheme } from './theme';
import './App.css';

const THEME_STORAGE_KEY = 'json-toon-color-mode';

function getInitialMode(): PaletteMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  return 'dark';
}

function App() {
  const [mode, setMode] = useState<PaletteMode>(getInitialMode);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
  }, [mode]);

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    [],
  );

  const theme = useMemo(() => createAmberWorkbenchTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box className="app-shell">
          <Header />
          <Box
            component="main"
            sx={{
              flex: 1,
              width: '100%',
              maxWidth: 1280,
              mx: 'auto',
              px: { xs: 2, sm: 3, md: 4 },
              py: { xs: 3, md: 4 },
              display: 'flex',
              flexDirection: 'column',
              gap: { xs: 6, md: 7 },
            }}
          >
            <Converter />
            <HowItWorks />
            <JsonVsToon />
            <FAQ />
          </Box>
          <Footer />
        </Box>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
