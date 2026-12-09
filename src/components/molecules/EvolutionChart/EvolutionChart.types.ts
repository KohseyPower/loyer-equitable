import type { YearProjection } from '../../../domain/types';

export interface EvolutionChartProps {
  projection: readonly YearProjection[];
  /** Échéances restantes depuis le début de la projection, pour situer la fin du crédit. */
  loanRemainingMonths: number;
  partnerName: string;
}

export type SeriesKey = 'ceiling' | 'suggestion' | 'floor';

export type SeriesColor = 'seriesCeiling' | 'seriesSuggestion' | 'seriesFloor';

export interface SeriesDefinition {
  key: SeriesKey;
  label: string;
  /** Libellé court, en bout de courbe. */
  short: string;
  color: SeriesColor;
}

export interface ChartPoint {
  x: number;
  y: number;
}
