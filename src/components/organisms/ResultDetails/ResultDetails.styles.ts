import styled from 'styled-components';

export const ResultDetailsStyled = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.hairline};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.sheet};

  ${({ theme }) => theme.media.md} {
    padding: ${({ theme }) => theme.spacing.xl};
  }
`;

export const ResultDetailsTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
`;

export const ResultDetailsGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xl};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    gap: ${({ theme }) => theme.spacing['2xl']};
  }
`;

export const ResultDetailsChart = styled.div`
  padding-top: ${({ theme }) => theme.spacing.xl};
  border-top: 1px solid ${({ theme }) => theme.colors.grid};
`;

export const ResultDetailsNote = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
`;
