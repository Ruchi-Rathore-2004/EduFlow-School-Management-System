import { createTheme, alpha } from '@mui/material/styles';

export const getCustomTheme = (mode = 'light') => {
  const isDark = mode === 'dark';

  const primaryMain = '#4f46e5'; // Indigo-Lavender primary
  const primaryLight = '#818cf8'; // Soft Lavender
  const primaryDark = '#3730a3';
  const blueAccent = '#3b82f6';
  const navyBg = '#0b1120';
  const navySurface = '#111827';
  const lightCanvas = '#f8fafc';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#6366f1' : primaryMain,
        light: primaryLight,
        dark: primaryDark,
        contrastText: '#ffffff',
      },
      secondary: {
        main: isDark ? '#1e293b' : '#0f172a',
        light: '#334155',
        dark: '#020617',
        contrastText: '#ffffff',
      },
      background: {
        default: isDark ? navyBg : lightCanvas,
        paper: isDark ? navySurface : '#ffffff',
      },
      text: {
        primary: isDark ? '#f8fafc' : '#0f172a',
        secondary: isDark ? '#94a3b8' : '#64748b',
        disabled: '#64748b',
      },
      success: {
        main: '#10b981',
        light: isDark ? 'rgba(16, 185, 129, 0.16)' : '#ecfdf5',
        dark: '#047857',
      },
      info: {
        main: blueAccent,
        light: isDark ? 'rgba(59, 130, 246, 0.16)' : '#eff6ff',
        dark: '#1d4ed8',
      },
      warning: {
        main: '#f59e0b',
        light: isDark ? 'rgba(245, 158, 11, 0.16)' : '#fffbeb',
        dark: '#b45309',
      },
      error: {
        main: '#ef4444',
        light: isDark ? 'rgba(239, 68, 68, 0.16)' : '#fef2f2',
        dark: '#b91c1c',
      },
      divider: isDark ? 'rgba(148, 163, 184, 0.14)' : '#e2e8f0',
    },
    typography: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      h1: { fontWeight: 800, letterSpacing: '-0.03em' },
      h2: { fontWeight: 700, letterSpacing: '-0.025em' },
      h3: { fontWeight: 700, letterSpacing: '-0.02em' },
      h4: { fontWeight: 700, letterSpacing: '-0.02em' },
      h5: { fontWeight: 700, letterSpacing: '-0.015em' },
      h6: { fontWeight: 600, letterSpacing: '-0.01em' },
      subtitle1: { fontWeight: 600 },
      subtitle2: { fontWeight: 600, fontSize: '0.875rem' },
      body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
      body2: { fontSize: '0.875rem', lineHeight: 1.55 },
      caption: { fontSize: '0.75rem', lineHeight: 1.4 },
      button: { textTransform: 'none', fontWeight: 600, letterSpacing: '0.005em' },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: isDark ? navyBg : lightCanvas,
            color: isDark ? '#f8fafc' : '#0f172a',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '10px',
            padding: '8px 18px',
            fontSize: '0.875rem',
            fontWeight: 600,
            boxShadow: 'none',
            transition: 'all 0.18s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              boxShadow: 'none',
            },
          },
          containedPrimary: {
            backgroundColor: primaryMain,
            '&:hover': {
              backgroundColor: '#4338ca',
              boxShadow: '0 4px 12px rgba(79, 70, 229, 0.28)',
            },
          },
          outlined: {
            borderColor: isDark ? 'rgba(148, 163, 184, 0.24)' : '#e2e8f0',
            '&:hover': {
              borderColor: primaryMain,
              backgroundColor: alpha(primaryMain, 0.05),
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            backgroundImage: 'none',
            boxShadow: isDark
              ? '0 1px 3px rgba(0, 0, 0, 0.35)'
              : '0 1px 3px rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.03)',
            border: isDark ? '1px solid rgba(148, 163, 184, 0.14)' : '1px solid #e2e8f0',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
          rounded: {
            borderRadius: 16,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            backgroundColor: isDark ? '#0f172a' : '#f8fafc',
            color: isDark ? '#94a3b8' : '#475569',
            fontWeight: 600,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            borderBottom: isDark ? '1px solid rgba(148, 163, 184, 0.14)' : '1px solid #e2e8f0',
            paddingTop: '14px',
            paddingBottom: '14px',
          },
          body: {
            fontSize: '0.875rem',
            color: isDark ? '#e2e8f0' : '#1e293b',
            borderBottom: isDark ? '1px solid rgba(148, 163, 184, 0.1)' : '1px solid #f1f5f9',
            paddingTop: '14px',
            paddingBottom: '14px',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
              backgroundColor: isDark ? 'rgba(15, 23, 42, 0.5)' : '#ffffff',
              transition: 'border-color 0.18s ease, box-shadow 0.18s ease',
              '& fieldset': {
                borderColor: isDark ? 'rgba(148, 163, 184, 0.24)' : '#cbd5e1',
              },
              '&:hover fieldset': {
                borderColor: isDark ? '#64748b' : '#94a3b8',
              },
              '&.Mui-focused fieldset': {
                borderColor: primaryMain,
                borderWidth: '1.5px',
              },
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 18,
            border: isDark ? '1px solid rgba(148, 163, 184, 0.16)' : '1px solid #e2e8f0',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            fontWeight: 600,
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.9rem',
            minHeight: 46,
          },
        },
      },
    },
  });
};

const defaultTheme = getCustomTheme('light');
export default defaultTheme;
