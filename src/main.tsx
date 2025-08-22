import { StrictMode } from 'react';
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './view/designSystem/theme.ts';
import ReactQueryWrapper from './lib/integrations/react-query-wrapper';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <ReactQueryWrapper>
          <CssBaseline />
          <App />
        </ReactQueryWrapper>
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>,
);
