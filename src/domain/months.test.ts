import { describe, expect, it } from 'vitest';

import { currentMonth, fromMonthIndex, isMonthString, toMonthIndex } from './months';

describe('months', () => {
  it('reconnaît le format AAAA-MM', () => {
    expect(isMonthString('2026-12')).toBe(true);
    expect(isMonthString('2026-13')).toBe(false);
    expect(isMonthString('2026-1')).toBe(false);
    expect(isMonthString('déc. 2026')).toBe(false);
  });

  it('fait l’aller-retour entre mois et rang absolu', () => {
    for (const month of ['1999-01', '2023-06', '2026-12', '2048-05']) {
      expect(fromMonthIndex(toMonthIndex(month))).toBe(month);
    }
  });

  it('compte les mois écoulés', () => {
    expect(toMonthIndex('2026-12') - toMonthIndex('2023-06')).toBe(42);
    expect(toMonthIndex('2027-01') - toMonthIndex('2026-12')).toBe(1);
  });

  it('refuse un mois invalide', () => {
    expect(() => toMonthIndex('2026-00')).toThrow();
  });

  it('donne le mois courant', () => {
    expect(currentMonth(new Date(2026, 11, 8))).toBe('2026-12');
    expect(currentMonth(new Date(2027, 0, 1))).toBe('2027-01');
  });
});
