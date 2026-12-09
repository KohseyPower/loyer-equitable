import { deName, displayName, formatEuro, formatPercent } from '../utils';
import { COST_KEYS, COST_LABELS } from './costLabels';
import { splitFigures } from './split';
import type { CalculatorInputs, ContributionResult } from './types';

function shareDescription(inputs: CalculatorInputs, share: number, partner: string): string {
  if (inputs.shareMode === 'equal') return 'à parts égales';
  const percent = formatPercent(share);
  return inputs.shareMode === 'income'
    ? `selon les revenus (${partner} : ${percent})`
    : `sur mesure (${partner} : ${percent})`;
}

/** Texte prêt à envoyer à son ou sa partenaire. */
export function buildSummary(inputs: CalculatorInputs, result: ContributionResult, link: string): string {
  const owner = displayName(inputs.ownerName, 'owner');
  const partner = displayName(inputs.partnerName, 'partner');
  const { current, partnerShare } = result;

  const lines = [`Participation au logement : ${partner} verse ${formatEuro(current.suggestion)} par mois à ${owner}.`];

  const figures = splitFigures(result.split);
  lines.push(
    figures.surplus > 0
      ? `Au final, la participation de ${partner} couvre toutes les dépenses du logement ` +
          `(${formatEuro(figures.total)} par mois), et ${formatEuro(figures.surplus)} de plus.`
      : `Au final, chaque mois : ${partner} paie ${formatEuro(figures.partner)}, ${owner} paie ${formatEuro(figures.owner)}` +
          (figures.ownerCapital > 0
            ? `, dont ${formatEuro(figures.ownerCapital)} de capital remboursé qui reste à ${owner}`
            : '') +
          `, sur ${formatEuro(figures.total)} de dépenses.`,
  );

  switch (current.status) {
    case 'range':
    case 'flat':
      lines.push(
        `Fourchette : de ${formatEuro(current.floor)} (part des coûts) à ${formatEuro(current.ceiling)} ` +
          `(part du loyer de marché), répartition ${shareDescription(inputs, partnerShare, partner)}.`,
      );
      break;
    case 'capped':
      lines.push(
        `Posséder ce logement coûte plus cher que de le louer : la participation est plafonnée ` +
          `à la part du loyer de marché, et ${owner} assume le surcoût.`,
      );
      break;
    case 'no-market-rent':
      lines.push('Sans loyer de marché renseigné, ce montant couvre seulement la part des coûts.');
      break;
  }

  const details = COST_KEYS.filter((key) => current.costs[key] >= 0.5)
    .map((key) => `${COST_LABELS[key].toLowerCase()} ${formatEuro(current.costs[key])}`)
    .join(', ');
  lines.push(
    `Coûts irrécupérables ${deName(owner)} : ${formatEuro(current.costs.total)} par mois` +
      (details ? ` (${details}).` : '.'),
  );

  if (result.loan.remainingMonths > 0) {
    lines.push('À revoir chaque année : les intérêts du crédit baissent, la participation aussi.');
  }
  lines.push(`Détail du calcul : ${link}`);

  return lines.join('\n');
}
