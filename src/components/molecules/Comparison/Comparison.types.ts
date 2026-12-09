import type { NaiveSplit } from '../../../domain/types';

export interface ComparisonProps {
  naive: NaiveSplit;
  suggestion: number;
  share: number;
  /** Vrai si des échéances de crédit restent à payer. */
  hasLoan: boolean;
  ownerName: string;
  partnerName: string;
}
