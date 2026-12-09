import { deName, formatEuro, formatPercent, roundEuro } from '../../../utils';

import { ComparisonStyled, ComparisonText, ComparisonTitle } from './Comparison.styles';
import type { ComparisonProps } from './Comparison.types';

function differenceText(naive: number, suggestion: number): string {
  const difference = roundEuro(naive) - roundEuro(suggestion);
  if (difference > 0) return `soit ${formatEuro(difference)} de plus que la participation suggérée`;
  if (difference < 0) return `soit ${formatEuro(-difference)} de moins que la participation suggérée`;
  return 'autant que la participation suggérée';
}

export default function Comparison({ naive, suggestion, share, hasLoan, ownerName, partnerName }: ComparisonProps) {
  const split =
    Math.abs(share - 0.5) < 1e-9 ? 'à 50/50' : `selon la même répartition (${formatPercent(share)} pour ${partnerName})`;
  const difference = differenceText(naive.monthly, suggestion);

  if (!hasLoan) {
    return (
      <ComparisonStyled>
        <ComparisonTitle>Et en partageant seulement les charges ?</ComparisonTitle>
        <ComparisonText>
          Sans crédit en cours, partager les charges et l’entretien {split} ferait{' '}
          <strong>{formatEuro(naive.monthly)}</strong> par mois pour {partnerName}, {difference}. La valeur du
          logement n’y serait pas comptée.
        </ComparisonText>
      </ComparisonStyled>
    );
  }

  const horizon =
    naive.horizonMonths >= 60
      ? 'sur les cinq prochaines années'
      : `d’ici la fin du crédit, dans ${naive.horizonMonths} mois`;

  return (
    <ComparisonStyled>
      <ComparisonTitle>Et en partageant toute la mensualité ?</ComparisonTitle>
      <ComparisonText>
        Partager la mensualité, les charges et l’entretien {split} ferait{' '}
        <strong>{formatEuro(naive.monthly)}</strong> par mois pour {partnerName}, {difference}.
      </ComparisonText>
      {naive.principalPart >= 0.5 && (
        <ComparisonText>
          Ce montant comprend {formatEuro(naive.principalPart)} par mois de capital remboursé, qui augmente le
          patrimoine {deName(ownerName)} : <strong>{formatEuro(naive.principalOverHorizon)}</strong> {horizon}.
        </ComparisonText>
      )}
    </ComparisonStyled>
  );
}
