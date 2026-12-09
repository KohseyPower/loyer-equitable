import styled, { css } from 'styled-components';

export const PageLayoutStyled = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  /* Place réservée en bas pour le bandeau de résultat. */
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.md} 112px;

  ${({ theme }) => theme.media.md} {
    padding-right: ${({ theme }) => theme.spacing.xl};
    padding-left: ${({ theme }) => theme.spacing.xl};
  }

  ${({ theme }) => theme.media.lg} {
    padding: 56px 40px 112px;
  }
`;

export const PageLayoutHeader = styled.header`
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
`;

export const PageLayoutMain = styled.main`
  display: grid;
  gap: ${({ theme }) => theme.spacing['2xl']};

  ${({ theme }) => theme.media.lg} {
    gap: ${({ theme }) => theme.spacing['3xl']};
  }
`;

export const PageLayoutColumns = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing['2xl']};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    align-items: start;
    column-gap: 56px;
  }
`;

export const PageLayoutInputs = styled.div`
  min-width: 0;
`;

export const PageLayoutResult = styled.div<{ $sticky: boolean }>`
  min-width: 0;

  /* Le résultat reste visible pendant la saisie quand il tient en entier dans la fenêtre. */
  ${({ theme }) => theme.media.lg} {
    ${({ $sticky, theme }) =>
      $sticky &&
      css`
        position: sticky;
        top: ${theme.spacing.lg};
      `}
  }
`;

export const PageLayoutFooter = styled.footer`
  margin-top: ${({ theme }) => theme.spacing['3xl']};
  padding-top: ${({ theme }) => theme.spacing.lg};
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};
`;
