import { roundEuro } from '../utils';
import type { MonthlySplit } from './types';

/**
 * Montants arrondis à l'euro de la répartition mensuelle. Les montants dérivés
 * partent des valeurs arrondies : les chiffres affichés s'additionnent toujours.
 */
export interface SplitFigures {
  total: number;
  partner: number;
  /** Total moins la participation ; négatif si la participation dépasse les dépenses. */
  owner: number;
  /** Capital remboursé payé par le propriétaire lui-même. Il lui reste. */
  ownerCapital: number;
  /** Part du propriétaire hors capital : ce qui lui coûte vraiment. */
  ownerCost: number;
  /** Capital remboursé que la participation du partenaire finance. */
  capitalCoveredByPartner: number;
  /** Ce que la participation dépasse les dépenses du logement, s'il y a lieu. */
  surplus: number;
}

export function splitFigures(split: MonthlySplit): SplitFigures {
  const total = roundEuro(split.total);
  const partner = roundEuro(split.partner);
  const principal = roundEuro(split.principal);
  const owner = total - partner;
  const ownerCapital = Math.max(0, Math.min(principal, owner));

  return {
    total,
    partner,
    owner,
    ownerCapital,
    ownerCost: Math.max(0, owner - ownerCapital),
    capitalCoveredByPartner: principal - ownerCapital,
    surplus: Math.max(0, -owner),
  };
}
