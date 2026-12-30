import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import { useTheme } from '@mui/material/styles';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import SavingsOutlinedIcon from '@mui/icons-material/SavingsOutlined';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import CompressRoundedIcon from '@mui/icons-material/CompressRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import AutoFixHighRoundedIcon from '@mui/icons-material/AutoFixHighRounded';
import DatasetOutlinedIcon from '@mui/icons-material/DatasetOutlined';
import DeleteSweepOutlinedIcon from '@mui/icons-material/DeleteSweepOutlined';
import { encode } from '@toon-format/toon';
import { SAMPLE_JSON } from '../data/content';
import { FONT_DISPLAY, FONT_MONO, getWorkbenchTokens } from '../theme';
import ConversionStats from './ConversionStats';

const countTokens = (text: string): number => {
  if (!text || !text.trim()) return 0;
  const matches = text.match(/[\w]+|[^\s\w]/g);
  return matches ? matches.length : 0;
};

const Converter: React.FC = () => {
  const theme = useTheme();
  const tokens = getWorkbenchTokens(theme);

  const [jsonInput, setJsonInput] = useState('');
  const [toonOutput, setToonOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [jsonTokenCount, setJsonTokenCount] = useState(0);
  const [toonTokenCount, setToonTokenCount] = useState(0);

  const handleJsonInputChange = (text: string) => {
    setJsonInput(text);
    setJsonTokenCount(countTokens(text));
    if (error) {
      setError('');
    }
  };

  const handleConvert = () => {
    if (!jsonInput.trim()) {
      setError('JSON input is empty.');
      setToonOutput('');
      setToonTokenCount(0);
      return;
    }
    try {
      const json: unknown = JSON.parse(jsonInput);
      const toon = encode(json);
      setToonOutput(toon);
      setToonTokenCount(countTokens(toon));
      setError('');
    } catch {
      setError('Invalid JSON format.');
      setToonOutput('');
      setToonTokenCount(0);
    }
  };

  const handleCopy = () => {
    if (!toonOutput) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(toonOutput).catch(() => {
        // Ignore clipboard errors in restricted environments.
      });
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleSample = () => {
    const sampleString = JSON.stringify(SAMPLE_JSON, null, 2);
    handleJsonInputChange(sampleString);
    try {
      const toon = encode(SAMPLE_JSON);
      setToonOutput(toon);
      setToonTokenCount(countTokens(toon));
      setError('');
    } catch {
      // No-op for static sample.
    }
  };

  const handleClear = () => {
    handleJsonInputChange('');
    setToonOutput('');
    setError('');
    setToonTokenCount(0);
    setCopied(false);
  };

  const handleBeautify = () => {
    if (!jsonInput.trim()) {
      setError('JSON input is empty.');
      return;
    }
    try {
      const json: unknown = JSON.parse(jsonInput);
      const beautified = JSON.stringify(json, null, 2);
      handleJsonInputChange(beautified);
      setError('');
    } catch {
      setError('Invalid JSON format. Cannot beautify.');
    }
  };

  const handleEditorKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      handleConvert();
    }
  };

  const secondaryButtonSx = {
    px: 2,
    py: 1,
    gap: 0.75,
    fontSize: '0.875rem',
    fontWeight: 500,
    backgroundColor: tokens.surfaceContainerLow,
    border: `1px solid ${tokens.outlineVariant}`,
    color: tokens.onSurface,
    '&:hover': {
      backgroundColor: tokens.surfaceContainerHigh,
      borderColor: tokens.outline,
    },
  };

  return (
    <Box
      component="section"
      aria-labelledby="hero-heading"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      {/* Compact Hero Intro */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          alignItems: { xs: 'flex-start', lg: 'flex-end' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, maxWidth: 680 }}>
          <Typography
            id="hero-heading"
            component="h1"
            sx={{
              fontFamily: FONT_DISPLAY,
              fontSize: { xs: '2rem', md: '2.75rem' },
              fontWeight: 700,
              lineHeight: { xs: '38px', md: '50px' },
              letterSpacing: { xs: '-0.5px', md: '-0.75px' },
              color: tokens.onSurface,
              textWrap: 'balance',
            }}
          >
            Shrink JSON Payloads for LLM Prompts
          </Typography>
          <Typography
            sx={{
              fontSize: '1rem',
              lineHeight: '26px',
              color: tokens.onSurfaceVariant,
              textWrap: 'pretty',
            }}
          >
            Convert verbose JSON into compact, human-readable TOON format in milliseconds. Runs
            entirely in your browser with zero server uploads.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, flexShrink: 0 }}>
          <Box
            component="span"
            role="status"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              px: 1.25,
              py: 0.5,
              borderRadius: '9999px',
              backgroundColor: tokens.successContainer,
              color: tokens.onSuccessContainer,
              fontSize: '0.75rem',
              fontWeight: 500,
              lineHeight: '16px',
              letterSpacing: '0.25px',
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            Local Browser-Only Privacy
          </Box>

          <Box
            component="span"
            role="status"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              px: 1.25,
              py: 0.5,
              borderRadius: '9999px',
              backgroundColor: tokens.surfaceContainerHigh,
              border: `1px solid ${tokens.outlineVariant}`,
              color: tokens.onSurface,
              fontSize: '0.75rem',
              fontWeight: 500,
              lineHeight: '16px',
              letterSpacing: '0.25px',
            }}
          >
            <SavingsOutlinedIcon sx={{ fontSize: 15, color: tokens.primary }} aria-hidden="true" />
            30–60% LLM Token Savings
          </Box>
        </Box>
      </Box>

      {/* Side-by-Side Converter Workbench */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, minmax(0, 1fr))' },
          gap: 3,
          alignItems: 'stretch',
        }}
      >
        {/* JSON Input Pane */}
        <Box
          component="article"
          sx={{
            borderRadius: '8px',
            backgroundColor: tokens.surfaceContainerLow,
            border: `1px solid ${tokens.outlineVariant}`,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            '&:focus-within': {
              borderColor: tokens.primary,
            },
          }}
        >
          <Box
            component="header"
            sx={{
              px: 2,
              py: 1.25,
              borderBottom: `1px solid ${tokens.outlineVariant}`,
              backgroundColor: tokens.surfaceContainer,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CodeRoundedIcon sx={{ fontSize: 18, color: tokens.primary }} aria-hidden="true" />
              <Typography
                component="label"
                htmlFor="json-input"
                sx={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  lineHeight: '24px',
                  color: tokens.onSurface,
                  cursor: 'pointer',
                }}
              >
                JSON Input
              </Typography>
            </Box>

            <Box
              component="span"
              role="status"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                px: 1,
                py: 0.5,
                borderRadius: '4px',
                backgroundColor: tokens.surfaceContainerHighest,
                border: `1px solid ${tokens.outlineVariant}`,
                color: tokens.onSurface,
                fontFamily: FONT_MONO,
                fontSize: '0.75rem',
                fontWeight: 500,
                lineHeight: '18px',
                fontVariantNumeric: 'tabular-nums',
                whiteSpace: 'nowrap',
              }}
            >
              Token Count: {jsonTokenCount}
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              backgroundColor: tokens.surfaceContainerLowest,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="textarea"
              id="json-input"
              aria-label="JSON Input"
              spellCheck={false}
              value={jsonInput}
              onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) =>
                handleJsonInputChange(event.target.value)
              }
              onKeyDown={handleEditorKeyDown}
              placeholder='Paste JSON here or click Sample (e.g. {"name": "Alex", "role": "engineer"})'
              sx={{
                width: '100%',
                minHeight: { xs: 240, md: 320 },
                flex: 1,
                p: 2,
                border: 0,
                outline: 'none',
                resize: 'vertical',
                backgroundColor: 'transparent',
                color: tokens.onSurface,
                fontFamily: FONT_MONO,
                fontSize: '0.875rem',
                lineHeight: '22px',
                boxSizing: 'border-box',
                '&::placeholder': {
                  color: tokens.onSurfaceVariant,
                  opacity: 0.65,
                },
              }}
            />
          </Box>
        </Box>

        {/* TOON Output Pane */}
        <Box
          component="article"
          sx={{
            borderRadius: '8px',
            backgroundColor: tokens.surfaceContainerLow,
            border: `1px solid ${tokens.outlineVariant}`,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box
            component="header"
            sx={{
              px: 2,
              py: 1.25,
              borderBottom: `1px solid ${tokens.outlineVariant}`,
              backgroundColor: tokens.surfaceContainer,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CompressRoundedIcon
                sx={{ fontSize: 18, color: tokens.secondary }}
                aria-hidden="true"
              />
              <Typography
                component="label"
                htmlFor="toon-output"
                sx={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  lineHeight: '24px',
                  color: tokens.onSurface,
                  cursor: 'pointer',
                }}
              >
                TOON Output
              </Typography>
            </Box>

            <Box
              component="span"
              role="status"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                px: 1,
                py: 0.5,
                borderRadius: '4px',
                backgroundColor:
                  toonTokenCount > 0 ? tokens.successContainer : tokens.surfaceContainerHighest,
                border:
                  toonTokenCount > 0 ? '1px solid transparent' : `1px solid ${tokens.outlineVariant}`,
                color: toonTokenCount > 0 ? tokens.onSuccessContainer : tokens.onSurface,
                fontFamily: FONT_MONO,
                fontSize: '0.75rem',
                fontWeight: 500,
                lineHeight: '18px',
                fontVariantNumeric: 'tabular-nums',
                whiteSpace: 'nowrap',
              }}
            >
              Token Count: {toonTokenCount}
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              backgroundColor: tokens.surfaceContainerLowest,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="textarea"
              id="toon-output"
              aria-label="TOON Output"
              readOnly
              spellCheck={false}
              value={toonOutput}
              placeholder="Converted TOON output will appear here..."
              sx={{
                width: '100%',
                minHeight: { xs: 240, md: 320 },
                flex: 1,
                p: 2,
                border: 0,
                outline: 'none',
                resize: 'vertical',
                backgroundColor: 'transparent',
                color: tokens.onSurface,
                fontFamily: FONT_MONO,
                fontSize: '0.875rem',
                lineHeight: '22px',
                boxSizing: 'border-box',
                '&::placeholder': {
                  color: tokens.onSurfaceVariant,
                  opacity: 0.65,
                },
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* Action Toolbar */}
      <Box
        sx={{
          p: 2,
          borderRadius: '8px',
          backgroundColor: tokens.surfaceContainerLow,
          border: `1px solid ${tokens.outlineVariant}`,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
          <Button
            onClick={handleConvert}
            variant="contained"
            startIcon={<BoltRoundedIcon sx={{ fontSize: 18 }} />}
            sx={{
              px: 2.25,
              py: 1,
              fontSize: '0.875rem',
              fontWeight: 500,
              backgroundColor: tokens.primary,
              color: tokens.onPrimary,
              '&:hover': {
                backgroundColor: tokens.primary,
                opacity: 0.9,
              },
            }}
          >
            Convert
          </Button>

          <Button
            onClick={handleCopy}
            variant="outlined"
            startIcon={
              copied ? (
                <CheckRoundedIcon sx={{ fontSize: 18 }} />
              ) : (
                <ContentCopyRoundedIcon sx={{ fontSize: 18 }} />
              )
            }
            sx={secondaryButtonSx}
          >
            {copied ? 'Copied' : 'Copy'}
          </Button>

          <Button
            onClick={handleBeautify}
            variant="outlined"
            startIcon={<AutoFixHighRoundedIcon sx={{ fontSize: 18 }} />}
            sx={secondaryButtonSx}
          >
            Beautify
          </Button>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
          <Button
            onClick={handleSample}
            variant="outlined"
            startIcon={<DatasetOutlinedIcon sx={{ fontSize: 18 }} />}
            sx={secondaryButtonSx}
          >
            Sample
          </Button>

          <Button
            onClick={handleClear}
            variant="text"
            startIcon={<DeleteSweepOutlinedIcon sx={{ fontSize: 18 }} />}
            sx={{
              px: 2,
              py: 1,
              fontSize: '0.875rem',
              fontWeight: 500,
              color: tokens.onSurfaceVariant,
              '&:hover': {
                backgroundColor: tokens.surfaceContainerHigh,
                color: tokens.onSurface,
              },
            }}
          >
            Clear
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert
          severity="error"
          sx={{
            backgroundColor: tokens.errorContainer,
            color: tokens.onErrorContainer,
            border: `1px solid ${tokens.error}`,
            borderRadius: '6px',
            '& .MuiAlert-icon': {
              color: tokens.onErrorContainer,
            },
          }}
        >
          {error}
        </Alert>
      )}

      <ConversionStats jsonTokenCount={jsonTokenCount} toonTokenCount={toonTokenCount} />
    </Box>
  );
};

export default Converter;
