import type { CalculatorInputs, ContributionResult } from '../../../domain/types';

export interface ResultSummaryProps {
  /** Identifiant du bloc, cible du bandeau mobile. */
  anchorId: string;
  inputs: CalculatorInputs;
  result: ContributionResult;
  onPositionChange: (position: number) => void;
  getLink: () => string;
  getSummary: () => string;
}
