import { displayName } from '../../../utils';
import { FinalSplit } from '../../molecules/FinalSplit';
import { RangeGauge } from '../../molecules/RangeGauge';
import { ShareActions } from '../../molecules/ShareActions';

import { ResultSummaryStyled } from './ResultSummary.styles';
import type { ResultSummaryProps } from './ResultSummary.types';

export default function ResultSummary(props: ResultSummaryProps) {
  const { anchorId, inputs, result, onPositionChange, getLink, getSummary } = props;
  const { current, loan, split } = result;
  const ownerName = displayName(inputs.ownerName, 'owner');
  const partnerName = displayName(inputs.partnerName, 'partner');
  const hasLoan = loan.remainingMonths > 0;

  return (
    <ResultSummaryStyled id={anchorId}>
      <RangeGauge
        id="fourchette"
        floor={current.floor}
        ceiling={current.ceiling}
        suggestion={current.suggestion}
        status={current.status}
        position={inputs.position}
        onPositionChange={onPositionChange}
        ownerName={ownerName}
        partnerName={partnerName}
      />
      <FinalSplit split={split} ownerName={ownerName} partnerName={partnerName} hasLoan={hasLoan} />
      <ShareActions getLink={getLink} getSummary={getSummary} />
    </ResultSummaryStyled>
  );
}
