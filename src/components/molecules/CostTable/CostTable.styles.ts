import styled from 'styled-components';

export const CostTableStyled = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xl};
  min-width: 0;
`;

export const CostTableTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: ${({ theme }) => theme.fontSizes.md};

  caption {
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: ${({ theme }) => theme.fontSizes.lg};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    text-align: left;
  }

  th,
  td {
    padding: ${({ theme }) => theme.spacing.sm} 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.grid};
    vertical-align: top;
  }

  th {
    padding-right: ${({ theme }) => theme.spacing.md};
    font-weight: ${({ theme }) => theme.fontWeights.normal};
    text-align: left;
  }

  td {
    font-variant-numeric: tabular-nums;
    text-align: right;
    white-space: nowrap;
  }

  tfoot tr:first-child > * {
    border-top: 1px solid ${({ theme }) => theme.colors.ink};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }

  tfoot tr:last-child > * {
    border-bottom: 0;
  }
`;

export const CostTableDetail = styled.span`
  display: block;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`;

export const CostTableShareRow = styled.tr`
  th,
  td {
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }
`;

export const CostTableShareLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const CostTableKey = styled.span<{ $series: 'floor' | 'ceiling' }>`
  flex: none;
  width: 14px;
  height: 2px;
  border-radius: 1px;
  background: ${({ theme, $series }) =>
    $series === 'floor' ? theme.colors.seriesFloor : theme.colors.seriesCeiling};
`;

export const CostTableNote = styled.p`
  max-width: ${({ theme }) => theme.measures.prose};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;
