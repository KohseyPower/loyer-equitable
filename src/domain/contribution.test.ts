import { describe, expect, it } from 'vitest';

import { computeContribution, FLAT_TOLERANCE, partnerShareOf, resolveBounds } from './contribution';
import { EXAMPLE_INPUTS } from './defaults';
import { amortizationSchedule } from './loan';
import type { CalculatorInputs } from './types';

const REFERENCE = '2026-12';

function inputs(overrides: Partial<CalculatorInputs> = {}): CalculatorInputs {
  return { ...EXAMPLE_INPUTS, ...overrides };
}

function mean(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** Échéances du prêt de l'exemple : 200 000 € à 3,4 % sur 25 ans. */
const exampleSchedule = amortizationSchedule({ principal: 200_000, annualRate: 3.4, months: 300 });
/** De juin 2023 à décembre 2026, 42 échéances sont passées. */
const ELAPSED = 42;

describe('resolveBounds', () => {
  it('place la participation entre plancher et plafond selon le curseur', () => {
    expect(resolveBounds(400, 600, 0, true)).toEqual({ suggestion: 400, status: 'range' });
    expect(resolveBounds(400, 600, 50, true)).toEqual({ suggestion: 500, status: 'range' });
    expect(resolveBounds(400, 600, 100, true)).toEqual({ suggestion: 600, status: 'range' });
  });

  it('plafonne au loyer de marché quand posséder coûte plus cher que louer', () => {
    expect(resolveBounds(700, 600, 0, true)).toEqual({ suggestion: 600, status: 'capped' });
    expect(resolveBounds(700, 600, 100, true)).toEqual({ suggestion: 600, status: 'capped' });
  });

  it('signale des bornes quasi égales', () => {
    expect(resolveBounds(600, 600 + FLAT_TOLERANCE / 2, 50, true).status).toBe('flat');
    expect(resolveBounds(600 + FLAT_TOLERANCE / 2, 600, 50, true)).toEqual({ suggestion: 600, status: 'flat' });
  });

  it('se limite à la part des coûts sans loyer de marché', () => {
    expect(resolveBounds(450, 0, 50, false)).toEqual({ suggestion: 450, status: 'no-market-rent' });
  });

  it('ramène un curseur hors bornes entre 0 et 100', () => {
    expect(resolveBounds(400, 600, 150, true).suggestion).toBe(600);
    expect(resolveBounds(400, 600, -20, true).suggestion).toBe(400);
  });
});

describe('partnerShareOf', () => {
  it('partage à parts égales', () => {
    expect(partnerShareOf(inputs({ shareMode: 'equal' }))).toEqual({ share: 0.5, fallback: false });
  });

  it('partage au prorata des revenus', () => {
    const { share } = partnerShareOf(inputs({ shareMode: 'income', ownerIncome: 2_600, partnerIncome: 2_000 }));
    expect(share).toBeCloseTo(2_000 / 4_600, 12);
  });

  it('revient à 50/50 sans revenus saisis', () => {
    expect(partnerShareOf(inputs({ shareMode: 'income', ownerIncome: 0, partnerIncome: 0 }))).toEqual({
      share: 0.5,
      fallback: true,
    });
  });

  it('accepte une part sur mesure', () => {
    expect(partnerShareOf(inputs({ shareMode: 'custom', customPartnerShare: 40 })).share).toBe(0.4);
  });
});

describe('computeContribution, exemple par défaut', () => {
  const result = computeContribution(inputs(), REFERENCE);
  const { current } = result;

  it('additionne les coûts irrécupérables des 12 prochains mois', () => {
    const window = exampleSchedule.slice(ELAPSED, ELAPSED + 12);
    expect(current.startMonth).toBe(REFERENCE);
    expect(current.costs.interest).toBeCloseTo(mean(window.map((installment) => installment.interest)), 9);
    expect(current.costs.loanInsurance).toBe(25);
    expect(current.costs.propertyTax).toBeCloseTo(1_400 / 12, 9);
    expect(current.costs.condoFees).toBe(120);
    expect(current.costs.homeInsurance).toBe(20);
    expect(current.costs.maintenance).toBeCloseTo(156.25, 9);
    expect(current.costs.opportunityCost).toBe(0);
    expect(current.costs.total).toBeCloseTo(
      current.costs.interest + 25 + 1_400 / 12 + 120 + 20 + 156.25,
      9,
    );
  });

  it('suit le capital remboursé à part, hors des coûts', () => {
    const window = exampleSchedule.slice(ELAPSED, ELAPSED + 12);
    expect(current.principal).toBeCloseTo(mean(window.map((installment) => installment.principal)), 9);
    expect(current.loanPayment).toBeCloseTo(current.principal + current.costs.interest, 9);
  });

  it('donne un plancher, un plafond et la participation au milieu', () => {
    expect(current.floor).toBeCloseTo(current.costs.total / 2, 9);
    expect(current.ceiling).toBe(575);
    expect(current.status).toBe('range');
    expect(current.suggestion).toBeCloseTo((current.floor + current.ceiling) / 2, 9);
    expect(current.floor).toBeGreaterThan(450);
    expect(current.floor).toBeLessThan(500);
  });

  it('projette jusqu’à deux ans après la fin du crédit', () => {
    const remaining = 300 - ELAPSED;
    expect(result.loan.remainingMonths).toBe(remaining);
    expect(result.projection).toHaveLength(Math.ceil(remaining / 12) + 2);
    expect(result.loan.endMonth).toBe('2048-05');
  });

  it('fait baisser les intérêts d’année en année, puis les annule', () => {
    const interests = result.projection.map((year) => year.costs.interest);
    const activeYears = Math.ceil((300 - ELAPSED) / 12);
    for (let index = 1; index < activeYears; index++) {
      expect(interests[index]!).toBeLessThan(interests[index - 1]!);
    }
    expect(interests.at(-1)).toBe(0);
    expect(result.projection.at(-1)!.costs.loanInsurance).toBe(0);
  });

  it('répartit les dépenses du mois entre les deux', () => {
    const { split } = result;
    expect(split.total).toBeCloseTo(current.loanPayment + 25 + 1_400 / 12 + 120 + 20 + 156.25, 9);
    expect(split.partner).toBe(current.suggestion);
    expect(split.owner).toBeCloseTo(split.total - current.suggestion, 9);
    expect(split.principal).toBe(current.principal);
    // Hors capital, ce que paie le propriétaire est exactement sa part des coûts irrécupérables.
    expect(split.owner - split.principal).toBeCloseTo(current.costs.total - current.suggestion, 9);
  });

  it('compare avec le partage de toutes les dépenses', () => {
    const horizon = exampleSchedule.slice(ELAPSED, ELAPSED + 60);
    const principalOverHorizon = horizon.reduce((sum, installment) => sum + installment.principal, 0);
    expect(result.naive.horizonMonths).toBe(60);
    expect(result.naive.principalOverHorizon).toBeCloseTo(principalOverHorizon / 2, 6);
    expect(result.naive.principalPart).toBeCloseTo(current.principal / 2, 9);
    expect(result.naive.monthly).toBeCloseTo(result.split.total / 2, 9);
  });
});

describe('computeContribution, cas particuliers', () => {
  it('plafonne quand le loyer de marché est sous la part des coûts', () => {
    const { current } = computeContribution(inputs({ marketRent: 800 }), REFERENCE);
    expect(current.status).toBe('capped');
    expect(current.suggestion).toBe(400);
  });

  it('se limite au plancher sans loyer de marché', () => {
    const { current } = computeContribution(inputs({ marketRent: 0 }), REFERENCE);
    expect(current.status).toBe('no-market-rent');
    expect(current.suggestion).toBe(current.floor);
  });

  it('ignore le crédit quand il n’y en a pas', () => {
    const result = computeContribution(inputs({ hasLoan: false }), REFERENCE);
    expect(result.current.costs.interest).toBe(0);
    expect(result.current.costs.loanInsurance).toBe(0);
    expect(result.current.balanceStart).toBe(0);
    expect(result.projection).toHaveLength(1);
    expect(result.naive.principalPart).toBe(0);
    expect(result.naive.horizonMonths).toBe(0);
    expect(result.loan).toEqual({ payment: 0, endMonth: null, remainingMonths: 0 });
  });

  it('traite un crédit terminé comme une absence de crédit', () => {
    const result = computeContribution(inputs({ loanStart: '1995-01' }), REFERENCE);
    expect(result.loan.remainingMonths).toBe(0);
    expect(result.current.costs.interest).toBe(0);
    expect(result.current.costs.loanInsurance).toBe(0);
    expect(result.current.equity).toBe(250_000);
    expect(result.projection).toHaveLength(1);
  });

  it('commence l’analyse à la première échéance d’un crédit futur', () => {
    const result = computeContribution(inputs({ loanStart: '2027-03' }), REFERENCE);
    const firstYear = exampleSchedule.slice(0, 12);
    expect(result.current.startMonth).toBe('2027-03');
    expect(result.current.balanceStart).toBe(200_000);
    expect(result.current.costs.interest).toBeCloseTo(mean(firstYear.map((installment) => installment.interest)), 9);
    expect(result.loan.remainingMonths).toBe(300);
  });

  it('proratise l’assurance emprunteur l’année où le crédit se termine', () => {
    // 6 échéances restantes : la dernière tombe en mai 2027.
    const result = computeContribution(inputs({ loanStart: '2002-06' }), REFERENCE);
    const lastSix = exampleSchedule.slice(-6);
    expect(result.loan.remainingMonths).toBe(6);
    expect(result.current.costs.loanInsurance).toBeCloseTo(12.5, 9);
    expect(result.current.costs.interest).toBeCloseTo(
      lastSix.reduce((sum, installment) => sum + installment.interest, 0) / 12,
      9,
    );
    expect(result.naive.horizonMonths).toBe(6);
  });

  it('applique la répartition aux coûts comme au loyer de marché', () => {
    const share = 2_000 / 4_600;
    const { current } = computeContribution(
      inputs({ shareMode: 'income', ownerIncome: 2_600, partnerIncome: 2_000 }),
      REFERENCE,
    );
    expect(current.floor).toBeCloseTo(share * current.costs.total, 9);
    expect(current.ceiling).toBeCloseTo(share * 1_150, 9);
  });

  it('ajoute le rendement de l’apport sur la valeur nette du bien', () => {
    const withoutLoan = computeContribution(
      inputs({ hasLoan: false, propertyValue: 300_000, includeOpportunityCost: true, opportunityRate: 2 }),
      REFERENCE,
    );
    expect(withoutLoan.current.costs.opportunityCost).toBeCloseTo(500, 9);

    const withLoan = computeContribution(inputs({ includeOpportunityCost: true, opportunityRate: 2 }), REFERENCE);
    const { equity, balanceStart } = withLoan.current;
    expect(equity).toBeCloseTo(250_000 - balanceStart, 9);
    expect(withLoan.current.costs.opportunityCost).toBeCloseTo((equity * 0.02) / 12, 9);

    // Le rendement de l'apport est un manque à gagner, pas une dépense : il n'entre pas dans la répartition.
    const { split, current } = withLoan;
    expect(split.owner - split.principal).toBeCloseTo(
      current.costs.total - current.costs.opportunityCost - current.suggestion,
      9,
    );
  });

  it('ne dépasse jamais la part du loyer de marché', () => {
    let seed = 7;
    const random = () => {
      seed = (seed * 16_807) % 2_147_483_647;
      return seed / 2_147_483_647;
    };
    for (let run = 0; run < 200; run++) {
      const result = computeContribution(
        inputs({
          propertyValue: 50_000 + random() * 900_000,
          marketRent: 200 + random() * 3_000,
          loanAmount: random() * 600_000,
          loanRate: random() * 6,
          loanYears: 5 + Math.round(random() * 25),
          propertyTax: random() * 4_000,
          condoFees: random() * 500,
          includeOpportunityCost: random() > 0.5,
          shareMode: 'custom',
          customPartnerShare: random() * 100,
          position: random() * 100,
        }),
        REFERENCE,
      );
      for (const year of result.projection) {
        expect(year.suggestion).toBeLessThanOrEqual(year.ceiling + 1e-9);
        expect(year.suggestion).toBeGreaterThanOrEqual(0);
      }
    }
  });
});
