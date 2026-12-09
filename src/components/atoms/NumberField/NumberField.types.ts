import type { ReactNode } from 'react';

export interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  /** Unité affichée dans le champ : « € », « €/mois », « % »… */
  unit?: string;
  /** Unité lue par les lecteurs d'écran, si elle diffère de `unit`. */
  unitLabel?: string;
  hint?: ReactNode;
  decimals?: number;
  min?: number;
  max?: number;
  disabled?: boolean;
}
