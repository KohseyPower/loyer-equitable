import styled from 'styled-components';

export const FieldGridStyled = styled.div<{ $minColumnWidth: number }>`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, ${({ $minColumnWidth }) => $minColumnWidth}px), 1fr));
  gap: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.md};
  align-items: start;
`;
