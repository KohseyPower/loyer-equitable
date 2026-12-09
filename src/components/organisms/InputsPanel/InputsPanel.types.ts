import type { CalculatorInputs, ContributionResult } from '../../../domain/types';
import type { UpdateInput } from '../../../hooks';

export interface InputsPanelProps {
  inputs: CalculatorInputs;
  update: UpdateInput;
  result: ContributionResult;
  isExample: boolean;
  onReset: () => void;
}
