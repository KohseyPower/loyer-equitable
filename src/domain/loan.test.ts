import { describe, expect, it } from 'vitest';

import { amortizationSchedule, monthlyPayment } from './loan';

describe('monthlyPayment', () => {
  it('suit la formule des mensualités constantes', () => {
    expect(monthlyPayment({ principal: 100_000, annualRate: 1, months: 120 })).toBeCloseTo(876.04, 2);
  });

  it('divise simplement le capital à 0 %', () => {
    expect(monthlyPayment({ principal: 120_000, annualRate: 0, months: 240 })).toBe(500);
  });

  it('vaut 0 sans capital ou sans durée', () => {
    expect(monthlyPayment({ principal: 0, annualRate: 3, months: 240 })).toBe(0);
    expect(monthlyPayment({ principal: 100_000, annualRate: 3, months: 0 })).toBe(0);
  });
});

describe('amortizationSchedule', () => {
  const terms = { principal: 200_000, annualRate: 3.4, months: 300 };
  const schedule = amortizationSchedule(terms);
  const payment = monthlyPayment(terms);

  it('compte une échéance par mois', () => {
    expect(schedule).toHaveLength(300);
  });

  it('calcule les premiers intérêts sur tout le capital', () => {
    expect(schedule[0]!.interest).toBeCloseTo((200_000 * 0.034) / 12, 9);
  });

  it('rembourse exactement le capital emprunté', () => {
    const repaid = schedule.reduce((sum, installment) => sum + installment.principal, 0);
    expect(repaid).toBeCloseTo(200_000, 6);
    expect(schedule.at(-1)!.balanceAfter).toBe(0);
  });

  it('garde une mensualité constante', () => {
    for (const installment of schedule) {
      expect(installment.payment).toBeCloseTo(payment, 6);
    }
  });

  it('fait baisser les intérêts à chaque échéance', () => {
    for (let index = 1; index < schedule.length; index++) {
      expect(schedule[index]!.interest).toBeLessThan(schedule[index - 1]!.interest);
    }
  });

  it('renvoie un tableau vide sans capital', () => {
    expect(amortizationSchedule({ principal: 0, annualRate: 3, months: 120 })).toEqual([]);
  });
});
