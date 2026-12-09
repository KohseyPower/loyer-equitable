import { createGlobalStyle } from 'styled-components';

/*
 * Palette « zinc et volet » : fond gris zinc, accent vert volet.
 * Les trois couleurs de séries (plancher, plafond, participation) sont
 * validées pour le daltonisme sur la surface des feuilles, en clair et en sombre.
 */
const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: light;
    --color-page: #e7ecec;
    --color-sheet: #ffffff;
    --color-field: #ffffff;
    --color-ink: #18262e;
    --color-ink-muted: #536269;
    --color-hairline: #cdd6d8;
    --color-grid: #e6ebec;
    --color-axis: #b9c4c7;
    --color-field-border: #87959a;
    --color-thumb: #ffffff;
    --color-accent: #1a7a55;
    --color-accent-hover: #156646;
    --color-accent-ink: #135e41;
    --color-on-accent: #ffffff;
    --color-accent-wash: rgba(26, 122, 85, 0.1);
    --color-note-wash: rgba(201, 132, 42, 0.16);
    --color-error: #b3261e;
    --color-series-floor: #3d6cc0;
    --color-series-ceiling: #c9842a;
    --color-series-suggestion: #1a7a55;
    --color-split-partner: #1a7a55;
    --color-on-split-partner: #ffffff;
    --color-split-owner: #2f3d44;
    --color-on-split-owner: #ffffff;
    --color-split-capital: #84969d;
    --color-on-split-capital: #18262e;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      color-scheme: dark;
      --color-page: #10171a;
      --color-sheet: #1a2327;
      --color-field: #141c1f;
      --color-ink: #e4ebec;
      --color-ink-muted: #9dacb1;
      --color-hairline: #2e3a3f;
      --color-grid: #263136;
      --color-axis: #43535a;
      --color-field-border: #5e6e74;
      --color-thumb: #e4ebec;
      --color-accent: #43b585;
      --color-accent-hover: #52c394;
      --color-accent-ink: #5cc99a;
      --color-on-accent: #0b1a13;
      --color-accent-wash: rgba(67, 181, 133, 0.13);
      --color-note-wash: rgba(201, 143, 46, 0.2);
      --color-error: #f2b8b5;
      --color-series-floor: #7397e3;
      --color-series-ceiling: #c98f2e;
      --color-series-suggestion: #43b585;
      --color-split-partner: #43b585;
      --color-on-split-partner: #0b1a13;
      --color-split-owner: #cfdadd;
      --color-on-split-owner: #0e171b;
      --color-split-capital: #6f8189;
      --color-on-split-capital: #0b1215;
    }
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-size-adjust: 100%;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: ${({ theme }) => theme.fontSizes.md};
    line-height: ${({ theme }) => theme.lineHeights.body};
    background-color: ${({ theme }) => theme.colors.page};
    color: ${({ theme }) => theme.colors.ink};
    min-height: 100vh;
  }

  h1, h2, h3 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    line-height: ${({ theme }) => theme.lineHeights.snug};
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  a {
    color: ${({ theme }) => theme.colors.accentInk};
    text-underline-offset: 3px;
    text-decoration-thickness: 1px;

    &:hover {
      text-decoration-thickness: 2px;
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.accent};
      outline-offset: 2px;
      border-radius: 2px;
    }
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
  }

  input, select, textarea {
    font: inherit;
    color: inherit;
  }

  strong {
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }

  ::selection {
    background: ${({ theme }) => theme.colors.accentWash};
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

export default GlobalStyle;
