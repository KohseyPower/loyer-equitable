import styled from 'styled-components';

export const ExplanationsStyled = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing['2xl']};
  padding-top: ${({ theme }) => theme.spacing.xl};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: ${({ theme }) => theme.spacing['3xl']};
  }
`;

export const ExplanationsArticle = styled.article`
  display: grid;
  align-content: start;
  gap: ${({ theme }) => theme.spacing.lg};
  min-width: 0;
`;

export const ExplanationsTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  line-height: ${({ theme }) => theme.lineHeights.tight};
`;

export const ExplanationsLede = styled.p`
  max-width: ${({ theme }) => theme.measures.prose};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  line-height: ${({ theme }) => theme.lineHeights.prose};
`;

export const ExplanationsBlock = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xs};
  max-width: ${({ theme }) => theme.measures.prose};

  /* Intertitres en sans-serif, texte en serif : la hiérarchie se lit au changement de voix. */
  h3 {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: ${({ theme }) => theme.fontSizes.md};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    line-height: ${({ theme }) => theme.lineHeights.snug};
  }

  p {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: ${({ theme }) => theme.fontSizes.lg};
    line-height: ${({ theme }) => theme.lineHeights.prose};
  }
`;
