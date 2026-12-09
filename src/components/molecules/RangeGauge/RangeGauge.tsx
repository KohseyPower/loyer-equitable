import type { CSSProperties } from 'react';

import { formatEuro } from '../../../utils';

import {
  RangeGaugeAmount,
  RangeGaugeEnd,
  RangeGaugeEndLabel,
  RangeGaugeEndValue,
  RangeGaugeEnds,
  RangeGaugeFill,
  RangeGaugeHeading,
  RangeGaugeHint,
  RangeGaugeInput,
  RangeGaugeKey,
  RangeGaugeLine,
  RangeGaugeMarker,
  RangeGaugeReading,
  RangeGaugeStaticAmount,
  RangeGaugeStyled,
  RangeGaugeSurcharge,
  RangeGaugeTick,
  RangeGaugeTrack,
  RangeGaugeUnit,
} from './RangeGauge.styles';
import type { GaugeSeries, RangeGaugeProps } from './RangeGauge.types';
import { markerRatio, readingText } from './utils/RangeGauge';

interface GaugeEnd {
  series: GaugeSeries;
  value: number;
  label: string;
}

export default function RangeGauge(props: RangeGaugeProps) {
  const { id, floor, ceiling, suggestion, status, position, onPositionChange, ownerName, partnerName } = props;

  const headingId = `${id}-heading`;
  const sliderId = `${id}-slider`;
  const amount = formatEuro(suggestion);
  const interactive = status === 'range';
  const drawn = status === 'range' || status === 'capped';

  const floorEnd: GaugeEnd = { series: 'floor', value: floor, label: 'Part des coûts' };
  const ceilingEnd: GaugeEnd = { series: 'ceiling', value: ceiling, label: 'Part du loyer de marché' };
  // La ligne va toujours du montant le plus bas (à gauche) au plus haut (à droite).
  const ends = floor <= ceiling ? [floorEnd, ceilingEnd] : [ceilingEnd, floorEnd];

  const reading = readingText({ status, floor, ceiling, suggestion, ownerName, partnerName });

  return (
    <RangeGaugeStyled aria-labelledby={headingId}>
      <RangeGaugeHeading id={headingId}>
        {partnerName} verse à {ownerName}
      </RangeGaugeHeading>

      {drawn ? (
        <RangeGaugeTrack style={{ '--ratio': markerRatio(floor, ceiling, suggestion) } as CSSProperties}>
          {interactive && (
            <RangeGaugeInput
              id={sliderId}
              type="range"
              min={0}
              max={100}
              step={1}
              value={position}
              aria-labelledby={headingId}
              aria-valuetext={`${amount} par mois`}
              onChange={(event) => onPositionChange(Number(event.currentTarget.value))}
            />
          )}
          <RangeGaugeAmount htmlFor={interactive ? sliderId : undefined}>
            {amount} <RangeGaugeUnit>par mois</RangeGaugeUnit>
          </RangeGaugeAmount>
          <RangeGaugeLine aria-hidden="true">
            <RangeGaugeTick $side="start" />
            <RangeGaugeTick $side="end" />
          </RangeGaugeLine>
          {status === 'capped' ? <RangeGaugeSurcharge aria-hidden="true" /> : <RangeGaugeFill aria-hidden="true" />}
          <RangeGaugeMarker aria-hidden="true" />
        </RangeGaugeTrack>
      ) : (
        <RangeGaugeStaticAmount>
          {amount} <RangeGaugeUnit>par mois</RangeGaugeUnit>
        </RangeGaugeStaticAmount>
      )}

      {drawn && (
        <RangeGaugeEnds>
          {ends.map((end, index) => (
            <RangeGaugeEnd key={end.series} $align={index === 0 ? 'start' : 'end'}>
              <RangeGaugeEndValue>{formatEuro(end.value)}</RangeGaugeEndValue>
              <RangeGaugeEndLabel>
                <RangeGaugeKey $series={end.series} aria-hidden="true" />
                {end.label}
              </RangeGaugeEndLabel>
            </RangeGaugeEnd>
          ))}
        </RangeGaugeEnds>
      )}

      <RangeGaugeReading>{reading}</RangeGaugeReading>
      {interactive && (
        <RangeGaugeHint>Faites glisser le point pour choisir comment partager l’écart entre les deux montants.</RangeGaugeHint>
      )}
    </RangeGaugeStyled>
  );
}
