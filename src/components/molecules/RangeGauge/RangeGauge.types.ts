import type { BoundsStatus } from '../../../domain/types';

export interface RangeGaugeProps {
  id: string;
  /** Part des coûts irrécupérables. */
  floor: number;
  /** Part du loyer de marché. */
  ceiling: number;
  suggestion: number;
  status: BoundsStatus;
  /** Position du curseur, de 0 (plancher) à 100 (plafond). */
  position: number;
  onPositionChange: (position: number) => void;
  ownerName: string;
  partnerName: string;
}

export type GaugeSeries = 'floor' | 'ceiling';
