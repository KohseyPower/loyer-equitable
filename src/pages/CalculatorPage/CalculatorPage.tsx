import { useCallback } from 'react';

import { splitFigures } from '../../domain/split';
import { useCalculator } from '../../hooks';
import { displayName, formatEuro } from '../../utils';
import { PageLayout } from '../../components/layouts/PageLayout';
import { StickySummary } from '../../components/molecules/StickySummary';
import { Explanations } from '../../components/organisms/Explanations';
import { InputsPanel } from '../../components/organisms/InputsPanel';
import { PageFooter } from '../../components/organisms/PageFooter';
import { PageIntro } from '../../components/organisms/PageIntro';
import { ResultDetails } from '../../components/organisms/ResultDetails';
import { ResultSummary } from '../../components/organisms/ResultSummary';

const RESULT_ANCHOR_ID = 'resultat';

export default function CalculatorPage() {
  const { inputs, update, reset, isExample, result, getLink, getSummary } = useCalculator();
  const handlePositionChange = useCallback((position: number) => update('position', position), [update]);

  const owner = displayName(inputs.ownerName, 'owner');
  const partner = displayName(inputs.partnerName, 'partner');
  const figures = splitFigures(result.split);

  return (
    <>
      <PageLayout
        intro={<PageIntro />}
        inputs={
          <InputsPanel inputs={inputs} update={update} result={result} isExample={isExample} onReset={reset} />
        }
        result={
          <ResultSummary
            anchorId={RESULT_ANCHOR_ID}
            inputs={inputs}
            result={result}
            onPositionChange={handlePositionChange}
            getLink={getLink}
            getSummary={getSummary}
          />
        }
        details={<ResultDetails inputs={inputs} result={result} />}
        notes={<Explanations />}
        footer={<PageFooter />}
      />
      <StickySummary
        targetId={RESULT_ANCHOR_ID}
        entries={[
          { label: `${partner} paie`, amount: formatEuro(figures.partner) },
          { label: `${owner} paie`, amount: formatEuro(Math.max(0, figures.owner)) },
        ]}
      />
    </>
  );
}
