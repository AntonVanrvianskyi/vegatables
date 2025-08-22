import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  spacing: 8,

  breakpoints: {
    values: {
      xs: 321,
      sm: 480,
      md: 1000,
      lg: 1280,
      xl: 1920,
    },
  },

  palette: {
    accent: {
      purple: '#835CF2',
      coral: '#B24B75',
      brown: '#4B181C',
      blue: '#266BD3',
      darkYellow: '#D39826',
      pink: '#E5BAFF',
    },

    white: {
      main: '#FFFFFF',
    },

    fuchsias: {
      main: '#C0388A',
    },
  },
  typography: {
    subtitle1: {
      fontSize: '16px',
      fontWeight: 400,
    },
  },
  components: {
    // Global Styles
    MuiCssBaseline: {
      styleOverrides: {
        'html, body': {
          WebKItBackfaceVisibility: 'hidden',
          WebKitPerspective: 1000,
          backfaceVisibility: 'hidden',
          height: 'calc(var(--vh, 1vh) * 100)',
          maxHeight: '-webkit-fill-available',
        },
        body: {
          WebKItBackfaceVisibility: 'hidden',
          WebKitPerspective: 1000,
          backfaceVisibility: 'hidden',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: '#B24B75',
        },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: '#B24B75',
        },
      },
    },
  },
});

export default theme;
