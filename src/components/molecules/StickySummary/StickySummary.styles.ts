import styled from 'styled-components';

export const StickySummaryStyled = styled.div<{ $hidden: boolean }>`
  position: fixed;
  z-index: 10;
  right: 0;
  bottom: 0;
  left: 0;
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};
  background: ${({ theme }) => theme.colors.sheet};
  transform: translateY(${({ $hidden }) => ($hidden ? '100%' : '0')});
  visibility: ${({ $hidden }) => ($hidden ? 'hidden' : 'visible')};
  transition:
    transform ${({ theme }) => theme.durations.move} ease,
    visibility ${({ theme }) => theme.durations.move};
`;

export const StickySummaryInner = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  max-width: 1240px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};

  ${({ theme }) => theme.media.md} {
    padding-right: ${({ theme }) => theme.spacing.xl};
    padding-left: ${({ theme }) => theme.spacing.xl};
  }

  ${({ theme }) => theme.media.lg} {
    padding-right: 40px;
    padding-left: 40px;
  }
`;

export const StickySummaryEntries = styled.dl`
  display: flex;
  flex: 1;
  gap: ${({ theme }) => theme.spacing.lg};
  min-width: 0;
`;

export const StickySummaryEntry = styled.div`
  display: grid;
  min-width: 0;
  line-height: ${({ theme }) => theme.lineHeights.snug};
`;

export const StickySummaryLabel = styled.dt`
  overflow: hidden;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const StickySummaryAmount = styled.dd`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  white-space: nowrap;

  /* Sur petit écran, l'unité est masquée pour laisser tenir deux montants et le bouton. */
  small {
    display: none;
    color: ${({ theme }) => theme.colors.inkMuted};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    font-weight: ${({ theme }) => theme.fontWeights.normal};

    ${({ theme }) => theme.media.md} {
      display: inline;
    }
  }
`;
