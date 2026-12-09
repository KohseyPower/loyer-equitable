import styled from 'styled-components';

import type { GaugeSeries } from './RangeGauge.types';

/** Rayon du marqueur : la ligne commence et finit à cette distance des bords, comme le curseur natif. */
const MARKER_RADIUS = 11;
/** Hauteur, depuis le haut de la piste, du centre de la ligne de cote. */
const LINE_CENTER = 93;

export const RangeGaugeStyled = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const RangeGaugeHeading = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
`;

export const RangeGaugeTrack = styled.div`
  --x: calc(${MARKER_RADIUS}px + var(--ratio) * (100% - ${MARKER_RADIUS * 2}px));
  position: relative;
  height: 112px;
`;

export const RangeGaugeUnit = styled.span`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  letter-spacing: 0;
`;

export const RangeGaugeAmount = styled.output`
  position: absolute;
  top: 0;
  left: var(--x);
  display: flex;
  align-items: baseline;
  gap: ${({ theme }) => theme.spacing.sm};
  transform: translateX(calc(var(--ratio) * -100%));
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: 1;
  letter-spacing: -0.015em;
  white-space: nowrap;
  transition:
    left ${({ theme }) => theme.durations.move} ease,
    transform ${({ theme }) => theme.durations.move} ease;

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes['5xl']};
  }
`;

export const RangeGaugeStaticAmount = styled.output`
  display: flex;
  align-items: baseline;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: 1;
  letter-spacing: -0.015em;

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes['5xl']};
  }
`;

/** Ligne de cote : un trait fin, fermé par deux traits d'attache barrés d'une oblique. */
export const RangeGaugeLine = styled.div`
  position: absolute;
  top: ${LINE_CENTER - 1}px;
  right: ${MARKER_RADIUS}px;
  left: ${MARKER_RADIUS}px;
  height: 2px;
  background: ${({ theme }) => theme.colors.ink};
`;

export const RangeGaugeTick = styled.span<{ $side: 'start' | 'end' }>`
  position: absolute;
  top: -9px;
  ${({ $side }) => ($side === 'start' ? 'left: -1px;' : 'right: -1px;')}
  width: 2px;
  height: 20px;
  background: ${({ theme }) => theme.colors.ink};

  &::after {
    content: '';
    position: absolute;
    top: 9px;
    left: -6px;
    width: 14px;
    height: 2px;
    background: ${({ theme }) => theme.colors.ink};
    transform: rotate(-45deg);
  }
`;

export const RangeGaugeFill = styled.div`
  position: absolute;
  top: ${LINE_CENTER - 3}px;
  left: ${MARKER_RADIUS}px;
  width: calc(var(--ratio) * (100% - ${MARKER_RADIUS * 2}px));
  height: 6px;
  border-radius: 3px;
  background: ${({ theme }) => theme.colors.accent};
  transition: width ${({ theme }) => theme.durations.move} ease;
`;

/** Surcoût assumé par le propriétaire quand posséder coûte plus cher que louer. */
export const RangeGaugeSurcharge = styled.div`
  position: absolute;
  top: ${LINE_CENTER - 7}px;
  right: ${MARKER_RADIUS}px;
  left: ${MARKER_RADIUS}px;
  height: 14px;
  border-radius: 2px;
  background: ${({ theme }) => theme.colors.noteWash};
`;

export const RangeGaugeMarker = styled.div`
  position: absolute;
  top: ${LINE_CENTER - MARKER_RADIUS}px;
  left: var(--x);
  width: ${MARKER_RADIUS * 2}px;
  height: ${MARKER_RADIUS * 2}px;
  margin-left: -${MARKER_RADIUS}px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.sheet};
  pointer-events: none;
  transition:
    left ${({ theme }) => theme.durations.move} ease,
    transform ${({ theme }) => theme.durations.quick} ease;
`;

/** Curseur natif, invisible, posé sur la ligne : il garde le clavier, le tactile et l'accessibilité. */
export const RangeGaugeInput = styled.input`
  position: absolute;
  z-index: 2;
  top: ${LINE_CENTER - 22}px;
  left: 0;
  width: 100%;
  height: 44px;
  margin: 0;
  opacity: 0;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;

  &::-webkit-slider-thumb {
    width: ${MARKER_RADIUS * 2}px;
    height: 44px;
    appearance: none;
    -webkit-appearance: none;
  }

  &::-moz-range-thumb {
    width: ${MARKER_RADIUS * 2}px;
    height: 44px;
    border: 0;
  }

  &:hover ~ ${RangeGaugeMarker} {
    transform: scale(1.12);
  }

  &:focus-visible ~ ${RangeGaugeMarker} {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 4px;
  }

  &:active ~ * {
    transition: none;
  }
`;

export const RangeGaugeEnds = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const RangeGaugeEnd = styled.div<{ $align: 'start' | 'end' }>`
  display: grid;
  justify-items: ${({ $align }) => $align};
  gap: 2px;
  text-align: ${({ $align }) => ($align === 'end' ? 'right' : 'left')};
`;

export const RangeGaugeEndValue = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: ${({ theme }) => theme.lineHeights.snug};
`;

export const RangeGaugeEndLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

export const RangeGaugeKey = styled.span<{ $series: GaugeSeries }>`
  flex: none;
  width: 14px;
  height: 2px;
  border-radius: 1px;
  background: ${({ theme, $series }) =>
    $series === 'floor' ? theme.colors.seriesFloor : theme.colors.seriesCeiling};
`;

export const RangeGaugeReading = styled.p`
  max-width: 54ch;
  font-size: ${({ theme }) => theme.fontSizes.md};
`;

export const RangeGaugeHint = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;
