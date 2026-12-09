import styled from 'styled-components';

export const ComparisonStyled = styled.section`
  display: grid;
  align-content: start;
  gap: ${({ theme }) => theme.spacing.sm};
  min-width: 0;
`;

export const ComparisonTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

export const ComparisonText = styled.p`
  max-width: ${({ theme }) => theme.measures.prose};
`;
