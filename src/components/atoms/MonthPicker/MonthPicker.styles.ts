import styled from 'styled-components';

export const MonthPickerStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  min-width: 0;
`;

export const MonthPickerLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: ${({ theme }) => theme.lineHeights.snug};
`;

export const MonthPickerSelects = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const MonthPickerSelectWrapper = styled.div`
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    right: 14px;
    width: 7px;
    height: 7px;
    border-right: 1.5px solid ${({ theme }) => theme.colors.inkMuted};
    border-bottom: 1.5px solid ${({ theme }) => theme.colors.inkMuted};
    transform: translateY(-70%) rotate(45deg);
    pointer-events: none;
  }
`;

export const MonthPickerSelect = styled.select`
  width: 100%;
  height: 44px;
  padding: 0 32px 0 12px;
  border: 1px solid ${({ theme }) => theme.colors.fieldBorder};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.field};
  font-size: ${({ theme }) => theme.fontSizes.md};
  appearance: none;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 1px;
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

export const MonthPickerHint = styled.p`
  max-width: ${({ theme }) => theme.measures.hint};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  line-height: ${({ theme }) => theme.lineHeights.snug};
`;
