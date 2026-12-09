import type { ReactNode } from 'react';

export interface FieldGridProps {
  children: ReactNode;
  /** Largeur minimale d'une colonne avant passage à la ligne, en pixels. */
  minColumnWidth?: number;
}
