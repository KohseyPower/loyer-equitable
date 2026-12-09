import styled from 'styled-components';

import { visuallyHidden } from '../../../styles/visuallyHidden';

export const ToggleStyled = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const ToggleTrack = styled.span`
  position: relative;
  flex: none;
  width: 40px;
  height: 24px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.fieldBorder};
  transition: background-color ${({ theme }) => theme.durations.quick} ease;
`;

export const ToggleThumb = styled.span`
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.thumb};
  transition: transform ${({ theme }) => theme.durations.quick} ease;
`;

export const ToggleLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  min-height: 44px;
  cursor: pointer;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`;

export const ToggleInput = styled.input`
  ${visuallyHidden}

  &:checked + ${ToggleLabel} ${ToggleTrack} {
    background: ${({ theme }) => theme.colors.accent};
  }

  &:checked + ${ToggleLabel} ${ToggleThumb} {
    transform: translateX(16px);
  }

  &:focus-visible + ${ToggleLabel} ${ToggleTrack} {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;

export const ToggleDescription = styled.p`
  max-width: ${({ theme }) => theme.measures.prose};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: ${({ theme }) => theme.lineHeights.body};
`;
