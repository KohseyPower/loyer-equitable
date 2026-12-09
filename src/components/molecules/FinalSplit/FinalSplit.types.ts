import type { MonthlySplit } from '../../../domain/types';

export interface FinalSplitProps {
  split: MonthlySplit;
  ownerName: string;
  partnerName: string;
  /** Vrai si des échéances de crédit restent à payer. */
  hasLoan: boolean;
}

/** Les trois blocs de la barre : participation, coûts du propriétaire, capital qui lui reste. */
export type SplitPart = 'partner' | 'ownerCost' | 'ownerCapital';

export interface SplitSegment {
  part: SplitPart;
  value: number;
  label: string;
}
