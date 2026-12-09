import type { BoundsStatus } from '../../../../domain/types';
import { deName, formatEuro, roundEuro } from '../../../../utils';

/** Position du marqueur sur la ligne, de 0 (montant le plus bas) à 1 (le plus haut). */
export function markerRatio(floor: number, ceiling: number, suggestion: number): number {
  const low = Math.min(floor, ceiling);
  const high = Math.max(floor, ceiling);
  if (high - low <= 0) return 0.5;
  return Math.min(1, Math.max(0, (suggestion - low) / (high - low)));
}

interface ReadingInput {
  status: BoundsStatus;
  floor: number;
  ceiling: number;
  suggestion: number;
  ownerName: string;
  partnerName: string;
}

/**
 * Phrase qui traduit la position du curseur pour chacun des deux.
 * Les écarts sont calculés sur les montants arrondis, pour que les chiffres affichés s'additionnent.
 */
export function readingText({ status, floor, ceiling, suggestion, ownerName, partnerName }: ReadingInput): string {
  const roundedFloor = roundEuro(floor);
  const roundedCeiling = roundEuro(ceiling);
  const roundedSuggestion = roundEuro(suggestion);

  switch (status) {
    case 'range': {
      const ownerGain = roundedSuggestion - roundedFloor;
      const partnerSaving = roundedCeiling - roundedSuggestion;
      const ownerPart =
        ownerGain > 0
          ? `Au-delà de ses coûts, ${ownerName} reçoit ${formatEuro(ownerGain)} par mois.`
          : `${ownerName} couvre ses coûts, sans rien gagner sur le logement.`;
      const partnerPart =
        partnerSaving > 0
          ? `Par rapport au loyer de marché, ${partnerName} économise ${formatEuro(partnerSaving)} par mois.`
          : `${partnerName} paie sa part du loyer de marché, comme en location.`;
      return `${ownerPart} ${partnerPart}`;
    }
    case 'capped':
      return (
        `Détenir ce logement coûte plus cher que de le louer. ${partnerName} paie sa part du loyer de marché ; ` +
        `${ownerName} garde la plus-value éventuelle, le surcoût de ${formatEuro(roundedFloor - roundedCeiling)} ` +
        'par mois reste donc à sa charge.'
      );
    case 'flat':
      return `Les coûts ${deName(ownerName)} et le loyer de marché se valent : il n’y a pas d’écart à partager.`;
    case 'no-market-rent':
      return (
        'Indiquez le loyer de marché pour obtenir la fourchette. En attendant, ce montant correspond ' +
        `à la part des coûts ${deName(ownerName)}.`
      );
  }
}
