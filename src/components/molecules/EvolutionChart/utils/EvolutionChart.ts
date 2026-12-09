import type { ChartPoint, SeriesDefinition } from '../EvolutionChart.types';

/** Séries dans l'ordre où elles se superposent d'ordinaire, de haut en bas. */
export const SERIES: readonly SeriesDefinition[] = [
  { key: 'ceiling', label: 'Part du loyer de marché', short: 'Loyer de marché', color: 'seriesCeiling' },
  { key: 'suggestion', label: 'Participation suggérée', short: 'Participation', color: 'seriesSuggestion' },
  { key: 'floor', label: 'Part des coûts', short: 'Coûts', color: 'seriesFloor' },
];

/** Échelle verticale à graduations rondes (0, 200, 400…), avec un peu d'air au-dessus du maximum. */
export function niceScale(maxValue: number, targetTicks = 4): { max: number; ticks: number[] } {
  if (!(maxValue > 0)) return { max: 100, ticks: [0, 25, 50, 75, 100] };

  const rough = (maxValue * 1.04) / targetTicks;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((factor) => factor * magnitude).find((candidate) => candidate >= rough)!;
  const intervals = Math.ceil((maxValue * 1.04) / step);
  return {
    max: intervals * step,
    ticks: Array.from({ length: intervals + 1 }, (_, index) => index * step),
  };
}

/** Une étiquette d'année toutes les `n` positions, pour qu'elles ne se chevauchent pas. */
export function labelStep(count: number, width: number, minSpacing = 56): number {
  const fitting = Math.max(1, Math.floor(width / minSpacing));
  return Math.max(1, Math.ceil(count / fitting));
}

function coordinates(point: ChartPoint): string {
  return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
}

export function linePath(points: readonly ChartPoint[]): string {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'}${coordinates(point)}`).join('');
}

/** Surface fermée entre une ligne haute et une ligne basse. */
export function bandPath(upper: readonly ChartPoint[], lower: readonly ChartPoint[]): string {
  if (upper.length === 0) return '';
  const forward = upper.map(coordinates);
  const backward = [...lower].reverse().map(coordinates);
  return `M${forward.join('L')}L${backward.join('L')}Z`;
}

/** Vrai si les étiquettes de fin de courbe sont assez espacées pour ne pas se chevaucher. */
export function endLabelsFit(positions: readonly number[], minGap = 16): boolean {
  const sorted = [...positions].sort((a, b) => a - b);
  return sorted.every((position, index) => index === 0 || position - sorted[index - 1]! >= minGap);
}
