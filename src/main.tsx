import '@fontsource/spectral/400.css';
import '@fontsource/spectral/500.css';
import '@fontsource-variable/atkinson-hyperlegible-next';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'styled-components';

import App from './App';
import GlobalStyle from './styles/GlobalStyle';
import { theme } from './styles/theme';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <App />
    </ThemeProvider>
  </StrictMode>,
);
