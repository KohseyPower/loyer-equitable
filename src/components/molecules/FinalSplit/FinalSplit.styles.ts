import styled, { css } from 'styled-components';

import type { SplitPart } from './FinalSplit.types';

const partColors = {
  partner: css`
    background: ${({ theme }) => theme.colors.splitPartner};
    color: ${({ theme }) => theme.colors.onSplitPartner};
  `,
  ownerCost: css`
    background: ${({ theme }) => theme.colors.splitOwner};
    color: ${({ theme }) => theme.colors.onSplitOwner};
  `,
  ownerCapital: css`
    background: ${({ theme }) => theme.colors.splitCapital};
    color: ${({ theme }) => theme.colors.onSplitCapital};
  `,
};

export const FinalSplitStyled = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
  padding-top: ${({ theme }) => theme.spacing.lg};
  border-top: 1px solid ${({ theme }) => theme.colors.grid};
`;

export const FinalSplitTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

export const FinalSplitPeople = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
  list-style: none;
`;

export const FinalSplitPerson = styled.li`
  display: grid;
  align-content: start;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const FinalSplitName = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`;

export const FinalSplitSwatch = styled.span<{ $part: SplitPart }>`
  flex: none;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  ${({ $part }) => partColors[$part]}
`;

export const FinalSplitAmount = styled.span`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: ${({ theme }) => theme.lineHeights.tight};
  letter-spacing: -0.01em;

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes['3xl']};
  }
`;

export const FinalSplitDetail = styled.span`
  max-width: 32ch;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: ${({ theme }) => theme.lineHeights.snug};
`;

/** Barre segmentée : un tout, découpé en blocs proportionnels séparés par un filet de la couleur de la feuille. */
export const FinalSplitBar = styled.div`
  display: flex;
  gap: 2px;
  height: 28px;
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.grid};
`;

export const FinalSplitSegment = styled.div<{ $part: SplitPart }>`
  display: flex;
  flex-basis: 0;
  align-items: center;
  min-width: 2px;
  padding: 0 ${({ theme }) => theme.spacing.sm};
  border-radius: 4px;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  white-space: nowrap;
  ${({ $part }) => partColors[$part]}
`;

export const FinalSplitLegend = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  list-style: none;

  li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`;

export const FinalSplitNote = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;
