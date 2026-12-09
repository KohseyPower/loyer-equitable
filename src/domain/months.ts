/** Rang absolu d'un mois : année × 12 + (mois − 1). */
export type MonthIndex = number;

const MONTH_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;

export function isMonthString(value: string): boolean {
  return MONTH_PATTERN.test(value);
}

export function toMonthIndex(value: string): MonthIndex {
  const match = MONTH_PATTERN.exec(value);
  if (!match) {
    throw new Error(`Mois invalide : « ${value} » (format attendu AAAA-MM)`);
  }
  return Number(match[1]) * 12 + Number(match[2]) - 1;
}

export function fromMonthIndex(index: MonthIndex): string {
  const year = Math.floor(index / 12);
  const month = index - year * 12 + 1;
  return `${year}-${String(month).padStart(2, '0')}`;
}

export function currentMonth(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}
