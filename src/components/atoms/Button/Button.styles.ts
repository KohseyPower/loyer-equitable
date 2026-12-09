import styled, { css } from 'styled-components';

import { focusRing } from '../../../styles/focusRing';

import type { ButtonVariant } from './Button.types';

const variantStyles = {
  primary: css`
    min-height: 44px;
    padding: 0 ${({ theme }) => theme.spacing.lg};
    border-radius: ${({ theme }) => theme.radii.md};
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.onAccent};

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.accentHover};
    }
  `,
  quiet: css`
    min-height: 44px;
    padding: 0 ${({ theme }) => theme.spacing.md};
    border-radius: ${({ theme }) => theme.radii.md};
    color: ${({ theme }) => theme.colors.accentInk};
    box-shadow: inset 0 0 0 1px ${({ theme }) => theme.colors.fieldBorder};

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.accentWash};
    }
  `,
  link: css`
    min-height: 32px;
    color: ${({ theme }) => theme.colors.accentInk};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;

    &:hover:not(:disabled) {
      text-decoration-thickness: 2px;
    }
  `,
};

export const ButtonStyled = styled.button<{ $variant: ButtonVariant }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: 1.2;
  transition: background-color ${({ theme }) => theme.durations.quick} ease;
  ${focusRing}

  &:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  ${({ $variant }) => variantStyles[$variant]}
`;
