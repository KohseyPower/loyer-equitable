import styled from 'styled-components';

import { visuallyHidden } from '../../../styles/visuallyHidden';

export const NumberFieldStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  min-width: 0;
`;

export const NumberFieldLabel = styled.label`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: ${({ theme }) => theme.lineHeights.snug};
`;

export const NumberFieldSpoken = styled.span`
  ${visuallyHidden}
`;

export const NumberFieldControl = styled.div`
  position: relative;
`;

export const NumberFieldInput = styled.input<{ $unitWidth: number }>`
  width: 100%;
  height: 44px;
  padding: 0 ${({ $unitWidth }) => `${12 + $unitWidth}px`} 0 12px;
  border: 1px solid ${({ theme }) => theme.colors.fieldBorder};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.field};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-variant-numeric: tabular-nums;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 1px;
    border-color: ${({ theme }) => theme.colors.accent};
  }

  &[aria-invalid='true'] {
    border-color: ${({ theme }) => theme.colors.error};
  }

  &:disabled {
    opacity: 0.55;
  }
`;

export const NumberFieldUnit = styled.span`
  position: absolute;
  top: 50%;
  right: 12px;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  pointer-events: none;
`;

export const NumberFieldHint = styled.p<{ $error?: boolean }>`
  max-width: ${({ theme }) => theme.measures.hint};
  color: ${({ theme, $error }) => ($error ? theme.colors.error : theme.colors.inkMuted)};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  line-height: ${({ theme }) => theme.lineHeights.snug};
`;
