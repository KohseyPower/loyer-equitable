import styled from 'styled-components';

export const PageFooterStyled = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.sm};
  max-width: ${({ theme }) => theme.measures.prose};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;
