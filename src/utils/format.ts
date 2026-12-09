const euroFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const percentFormatter = new Intl.NumberFormat('fr-FR', { style: 'percent', maximumFractionDigits: 0 });

const numberFormatters = new Map<number, Intl.NumberFormat>();

function numberFormatter(decimals: number): Intl.NumberFormat {
  let formatter = numberFormatters.get(decimals);
  if (!formatter) {
    formatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: decimals });
    numberFormatters.set(decimals, formatter);
  }
  return formatter;
}

const MONTHS_LONG = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
] as const;

const MONTHS_SHORT = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
] as const;

export const MONTH_NAMES: readonly string[] = MONTHS_LONG;

/**
 * Intl sépare les milliers par une espace fine, presque invisible en petit corps à l'écran :
 * on la remplace par une espace insécable ordinaire, plus lisible (« 1 428 € »).
 */
const NARROW_NO_BREAK_SPACE = / /g;

function readable(text: string): string {
  return text.replace(NARROW_NO_BREAK_SPACE, ' ');
}

/** Arrondit à l'euro, sans produire de « -0 ». */
export function roundEuro(value: number): number {
  return Math.round(value) + 0;
}

/** « 1 150 € », arrondi à l'euro. */
export function formatEuro(value: number): string {
  return readable(euroFormatter.format(roundEuro(value)));
}

/** « 250 000 » ou « 3,4 ». */
export function formatNumber(value: number, decimals = 0): string {
  return readable(numberFormatter(decimals).format(value));
}

/** Ratio entre 0 et 1 vers « 43 % ». */
export function formatPercent(ratio: number): string {
  return readable(percentFormatter.format(ratio));
}

function splitMonth(month: string): { year: number; monthIndex: number } {
  const [year = '0', monthNumber = '1'] = month.split('-');
  return { year: Number(year), monthIndex: Number(monthNumber) - 1 };
}

/** `2048-05` vers « mai 2048 » ; en abrégé, `2026-12` vers « déc. 2026 ». */
export function formatMonth(month: string, style: 'long' | 'short' = 'long'): string {
  const { year, monthIndex } = splitMonth(month);
  const names = style === 'long' ? MONTHS_LONG : MONTHS_SHORT;
  return `${names[monthIndex] ?? ''} ${year}`;
}

/** Fenêtre de 12 mois commençant à `startMonth` : « déc. 2026 – nov. 2027 ». */
export function formatPeriod(startMonth: string): string {
  const { year, monthIndex } = splitMonth(startMonth);
  const endIndex = monthIndex + 11;
  const endYear = year + Math.floor(endIndex / 12);
  const endMonth = `${endYear}-${String((endIndex % 12) + 1).padStart(2, '0')}`;
  return `${formatMonth(startMonth, 'short')} – ${formatMonth(endMonth, 'short')}`;
}
