import type { SplitFigures } from '../../../../domain/split';
import { formatEuro } from '../../../../utils';
import type { SplitSegment } from '../FinalSplit.types';

/** Blocs de la barre, dans l'ordre d'affichage ; les blocs vides sont retirés. */
export function splitSegments(figures: SplitFigures, ownerName: string, partnerName: string): SplitSegment[] {
  const segments: SplitSegment[] = [
    { part: 'partner', value: Math.min(figures.partner, figures.total), label: partnerName },
    { part: 'ownerCost', value: figures.ownerCost, label: `${ownerName}, coûts` },
    { part: 'ownerCapital', value: figures.ownerCapital, label: `${ownerName}, capital remboursé` },
  ];
  return segments.filter((segment) => segment.value > 0);
}

/** Précision sous le montant du propriétaire. */
export function ownerDetail(figures: SplitFigures, ownerName: string, partnerName: string, hasLoan: boolean): string {
  if (figures.surplus > 0) {
    return `La participation de ${partnerName} couvre toutes les dépenses, et ${formatEuro(figures.surplus)} de plus.`;
  }
  if (figures.capitalCoveredByPartner > 0) {
    return (
      `Uniquement du capital remboursé, qui reste à ${ownerName}. ` +
      `La participation de ${partnerName} en finance aussi ${formatEuro(figures.capitalCoveredByPartner)}.`
    );
  }
  if (figures.ownerCapital > 0) {
    return (
      `Dont ${formatEuro(figures.ownerCapital)} de capital remboursé, qui reste à ${ownerName}. ` +
      `Coût réel : ${formatEuro(figures.ownerCost)}.`
    );
  }
  return hasLoan ? 'Le reste des dépenses du logement.' : 'Le reste des charges et de l’entretien.';
}

export function totalNote(total: number, hasLoan: boolean): string {
  return hasLoan
    ? `Le logement coûte ${formatEuro(total)} par mois en moyenne sur les 12 prochains mois : mensualité du crédit, ` +
        'charges et provision d’entretien. À revoir chaque année, car les intérêts baissent.'
    : `Le logement coûte ${formatEuro(total)} par mois en moyenne : charges et provision d’entretien.`;
}

/** Couleur de la pastille du propriétaire : celle de son bloc principal dans la barre. */
export function ownerSwatchPart(figures: SplitFigures): 'ownerCost' | 'ownerCapital' {
  return figures.ownerCost === 0 && figures.ownerCapital > 0 ? 'ownerCapital' : 'ownerCost';
}

/** Vrai si le montant tient dans son bloc, avec une marge de chaque côté. */
export function labelFits(value: number, total: number, barWidth: number): boolean {
  if (total <= 0 || barWidth <= 0) return false;
  const blockWidth = (value / total) * barWidth;
  const labelWidth = formatEuro(value).length * 8 + 16;
  return blockWidth >= labelWidth;
}
