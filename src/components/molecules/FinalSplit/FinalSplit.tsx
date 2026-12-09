import { useId } from 'react';

import { splitFigures } from '../../../domain/split';
import { useElementWidth } from '../../../hooks';
import { formatEuro } from '../../../utils';

import {
  FinalSplitAmount,
  FinalSplitBar,
  FinalSplitDetail,
  FinalSplitLegend,
  FinalSplitName,
  FinalSplitNote,
  FinalSplitPeople,
  FinalSplitPerson,
  FinalSplitSegment,
  FinalSplitStyled,
  FinalSplitSwatch,
  FinalSplitTitle,
} from './FinalSplit.styles';
import type { FinalSplitProps } from './FinalSplit.types';
import { labelFits, ownerDetail, ownerSwatchPart, splitSegments, totalNote } from './utils/FinalSplit';

/** Ce que paie chacun des deux chaque mois, une fois la participation versée. */
export default function FinalSplit({ split, ownerName, partnerName, hasLoan }: FinalSplitProps) {
  const titleId = useId();
  const [barRef, barWidth] = useElementWidth<HTMLDivElement>();
  const figures = splitFigures(split);
  const segments = splitSegments(figures, ownerName, partnerName);

  return (
    <FinalSplitStyled aria-labelledby={titleId}>
      <FinalSplitTitle id={titleId}>Au final, chaque mois</FinalSplitTitle>

      <FinalSplitPeople>
        <FinalSplitPerson>
          <FinalSplitName>
            <FinalSplitSwatch $part="partner" aria-hidden="true" />
            {partnerName}
          </FinalSplitName>
          <FinalSplitAmount>{formatEuro(figures.partner)}</FinalSplitAmount>
          <FinalSplitDetail>Sa participation, versée à {ownerName}.</FinalSplitDetail>
        </FinalSplitPerson>
        <FinalSplitPerson>
          <FinalSplitName>
            <FinalSplitSwatch $part={ownerSwatchPart(figures)} aria-hidden="true" />
            {ownerName}
          </FinalSplitName>
          <FinalSplitAmount>{formatEuro(Math.max(0, figures.owner))}</FinalSplitAmount>
          <FinalSplitDetail>{ownerDetail(figures, ownerName, partnerName, hasLoan)}</FinalSplitDetail>
        </FinalSplitPerson>
      </FinalSplitPeople>

      {/* La barre et sa légende répètent les montants ci-dessus : les lecteurs d'écran les ignorent. */}
      <FinalSplitBar ref={barRef} aria-hidden="true">
        {segments.map((segment) => (
          <FinalSplitSegment key={segment.part} $part={segment.part} style={{ flexGrow: segment.value }}>
            {labelFits(segment.value, figures.total, barWidth) ? formatEuro(segment.value) : null}
          </FinalSplitSegment>
        ))}
      </FinalSplitBar>
      <FinalSplitLegend aria-hidden="true">
        {segments.map((segment) => (
          <li key={segment.part}>
            <FinalSplitSwatch $part={segment.part} />
            {segment.label}
            {!labelFits(segment.value, figures.total, barWidth) && ` : ${formatEuro(segment.value)}`}
          </li>
        ))}
      </FinalSplitLegend>

      <FinalSplitNote>{totalNote(figures.total, hasLoan)}</FinalSplitNote>
    </FinalSplitStyled>
  );
}
