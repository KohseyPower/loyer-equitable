import styled from 'styled-components';

import { visuallyHidden } from '../../../styles/visuallyHidden';

export const SegmentedControlStyled = styled.fieldset`
  border: 0;
  min-width: 0;
`;

export const SegmentedControlLegend = styled.legend`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`;

export const SegmentedControlOptions = styled.div`
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  padding: 3px;
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: inset 0 0 0 1px ${({ theme }) => theme.colors.fieldBorder};
`;

export const SegmentedControlText = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: 4px;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: ${({ theme }) => theme.lineHeights.snug};
  text-align: center;
  cursor: pointer;
  transition:
    background-color ${({ theme }) => theme.durations.quick} ease,
    color ${({ theme }) => theme.durations.quick} ease;
`;

export const SegmentedControlInput = styled.input`
  ${visuallyHidden}

  &:checked + ${SegmentedControlText} {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.onAccent};
  }

  &:not(:checked) + ${SegmentedControlText}:hover {
    background: ${({ theme }) => theme.colors.accentWash};
    color: ${({ theme }) => theme.colors.ink};
  }

  &:focus-visible + ${SegmentedControlText} {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;

export const SegmentedControlOption = styled.label`
  display: block;
  min-width: 0;
`;
