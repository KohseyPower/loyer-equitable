import styled from 'styled-components';

/** La feuille du résultat : la seule surface blanche à côté du formulaire. */
export const ResultSummaryStyled = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.hairline};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.sheet};
  scroll-margin-top: ${({ theme }) => theme.spacing.md};

  ${({ theme }) => theme.media.md} {
    padding: ${({ theme }) => theme.spacing.xl};
  }
`;
