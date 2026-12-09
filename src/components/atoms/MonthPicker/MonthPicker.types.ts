import type { ReactNode } from 'react';

export interface MonthPickerProps {
  id: string;
  label: string;
  /** Mois au format `AAAA-MM`. */
  value: string;
  onChange: (value: string) => void;
  minYear: number;
  maxYear: number;
  hint?: ReactNode;
}
