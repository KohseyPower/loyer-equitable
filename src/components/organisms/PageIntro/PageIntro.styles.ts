import styled from 'styled-components';

export const PageIntroStyled = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
  max-width: 64ch;
`;

/** Le titre est souligné d'une ligne de cote, le motif de la fourchette. */
export const PageIntroTitle = styled.h1`
  width: fit-content;
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  line-height: ${({ theme }) => theme.lineHeights.tight};
  letter-spacing: -0.01em;

  &::after {
    content: '';
    display: block;
    height: 12px;
    margin-top: ${({ theme }) => theme.spacing.sm};
    color: ${({ theme }) => theme.colors.accent};
    background:
      linear-gradient(currentColor, currentColor) left center / 100% 1.5px no-repeat,
      linear-gradient(currentColor, currentColor) left center / 1.5px 100% no-repeat,
      linear-gradient(currentColor, currentColor) right center / 1.5px 100% no-repeat;
  }

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes['4xl']};
  }
`;

export const PageIntroLede = styled.p`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  line-height: ${({ theme }) => theme.lineHeights.prose};

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes.xl};
  }
`;

export const PageIntroNote = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;
