import type { CostKey } from '../../../domain/costLabels';
import type { MonthlyCosts } from '../../../domain/types';

export interface CostTableProps {
  costs: MonthlyCosts;
  /** Précisions affichées sous certains postes (« 1 400 € par an »…). */
  details: Partial<Record<CostKey, string>>;
  /** Capital remboursé, moyenne mensuelle : montré à part car non compté. */
  principal: number;
  floor: number;
  ceiling: number;
  marketRent: number;
  share: number;
  ownerName: string;
  partnerName: string;
}
