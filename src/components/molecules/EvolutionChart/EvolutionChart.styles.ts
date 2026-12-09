import styled from 'styled-components';

import { visuallyHidden } from '../../../styles/visuallyHidden';

export const EvolutionChartStyled = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
  min-width: 0;
`;

export const EvolutionChartHeader = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const EvolutionChartTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

export const EvolutionChartSubtitle = styled.p`
  max-width: ${({ theme }) => theme.measures.prose};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

export const EvolutionChartLegend = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.lg};
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  list-style: none;

  li {
    display: inline-flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

export const EvolutionChartLineKey = styled.span`
  flex: none;
  width: 16px;
  height: 2px;
  border-radius: 1px;
`;

export const EvolutionChartAreaKey = styled.span`
  flex: none;
  width: 16px;
  height: 10px;
  border-radius: 2px;
  background: ${({ theme }) => theme.colors.accentWash};
  box-shadow: inset 0 0 0 1px ${({ theme }) => theme.colors.accentWash};
`;

export const EvolutionChartFrame = styled.div`
  position: relative;
  width: 100%;
  border-radius: ${({ theme }) => theme.radii.sm};
  touch-action: pan-y;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 4px;
  }
`;

export const EvolutionChartSvg = styled.svg`
  display: block;
  overflow: visible;
  font-family: ${({ theme }) => theme.fonts.ui};

  text {
    fill: ${({ theme }) => theme.colors.inkMuted};
    font-size: 12px;
  }

  .tick {
    font-variant-numeric: tabular-nums;
  }

  .end-label {
    fill: ${({ theme }) => theme.colors.ink};
  }

  .end-value {
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }
`;

export const EvolutionChartTooltip = styled.div<{ $flip: boolean }>`
  position: absolute;
  z-index: 1;
  display: grid;
  gap: ${({ theme }) => theme.spacing.xs};
  min-width: 220px;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.sheet};
  box-shadow:
    0 0 0 1px ${({ theme }) => theme.colors.hairline},
    0 8px 24px rgba(10, 20, 25, 0.14);
  font-size: ${({ theme }) => theme.fontSizes.sm};
  pointer-events: none;
  transform: ${({ $flip }) => ($flip ? 'translateX(calc(-100% - 14px))' : 'translateX(14px)')};
`;

export const EvolutionChartTooltipTitle = styled.p`
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`;

export const EvolutionChartTooltipRow = styled.p`
  display: grid;
  grid-template-columns: 16px auto 1fr;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  strong {
    font-variant-numeric: tabular-nums;
  }

  span:last-child {
    color: ${({ theme }) => theme.colors.inkMuted};
  }
`;

export const EvolutionChartTooltipNote = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`;

export const EvolutionChartVisuallyHidden = styled.p`
  ${visuallyHidden}
`;

export const EvolutionChartDetails = styled.details`
  summary {
    width: fit-content;
    color: ${({ theme }) => theme.colors.accentInk};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.accent};
      outline-offset: 2px;
      border-radius: 2px;
    }
  }
`;

export const EvolutionChartTableWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  overflow-x: auto;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: ${({ theme }) => theme.fontSizes.sm};
  }

  th,
  td {
    padding: 6px 0 6px ${({ theme }) => theme.spacing.md};
    border-bottom: 1px solid ${({ theme }) => theme.colors.grid};
    font-variant-numeric: tabular-nums;
    text-align: right;
    white-space: nowrap;
  }

  thead th {
    color: ${({ theme }) => theme.colors.inkMuted};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }

  th:first-child {
    padding-left: 0;
    text-align: left;
  }

  tbody th {
    font-weight: ${({ theme }) => theme.fontWeights.normal};
  }
`;
