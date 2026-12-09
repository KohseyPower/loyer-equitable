import { amortizationSchedule, monthlyPayment, type Installment } from './loan';
import { fromMonthIndex, toMonthIndex } from './months';
import type {
  BoundsStatus,
  CalculatorInputs,
  ContributionResult,
  MonthlyCosts,
  MonthlySplit,
  NaiveSplit,
  YearProjection,
} from './types';

/** En dessous de cet écart (en euros), plancher et plafond sont considérés comme égaux. */
export const FLAT_TOLERANCE = 1;
/** Horizon de la comparaison avec le partage de toute la mensualité. */
export const NAIVE_HORIZON_MONTHS = 60;
/** Bornes de la projection, en années, quand un crédit est en cours. */
export const PROJECTION_MIN_YEARS = 5;
export const PROJECTION_MAX_YEARS = 30;
/** Années montrées après la fin du crédit. */
const YEARS_AFTER_LOAN = 2;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function partnerShareOf(inputs: CalculatorInputs): { share: number; fallback: boolean } {
  switch (inputs.shareMode) {
    case 'equal':
      return { share: 0.5, fallback: false };
    case 'income': {
      const total = inputs.ownerIncome + inputs.partnerIncome;
      if (total <= 0) return { share: 0.5, fallback: true };
      return { share: inputs.partnerIncome / total, fallback: false };
    }
    case 'custom':
      return { share: clamp(inputs.customPartnerShare, 0, 100) / 100, fallback: false };
  }
}

/**
 * Place la participation entre plancher et plafond.
 * Elle ne dépasse jamais le plafond : quand posséder coûte plus cher que louer,
 * le propriétaire garde la plus-value éventuelle et assume le surcoût.
 */
export function resolveBounds(
  floor: number,
  ceiling: number,
  position: number,
  hasMarketRent: boolean,
): { suggestion: number; status: BoundsStatus } {
  if (!hasMarketRent) return { suggestion: floor, status: 'no-market-rent' };
  if (floor > ceiling) {
    return { suggestion: ceiling, status: floor - ceiling > FLAT_TOLERANCE ? 'capped' : 'flat' };
  }
  const ratio = clamp(position, 0, 100) / 100;
  return {
    suggestion: floor + ratio * (ceiling - floor),
    status: ceiling - floor > FLAT_TOLERANCE ? 'range' : 'flat',
  };
}

function sumCosts(costs: Omit<MonthlyCosts, 'total'>): MonthlyCosts {
  const total =
    costs.interest +
    costs.loanInsurance +
    costs.propertyTax +
    costs.condoFees +
    costs.homeInsurance +
    costs.maintenance +
    costs.opportunityCost;
  return { ...costs, total };
}

/**
 * Calcule la participation du partenaire non propriétaire.
 *
 * Chaque point de la projection couvre 12 mois à partir de `referenceMonth`
 * (ou de la première échéance si le crédit n'a pas encore commencé).
 * Les montants sont à euros constants : seuls le crédit et le capital
 * restant dû évoluent d'une année à l'autre.
 */
export function computeContribution(inputs: CalculatorInputs, referenceMonth: string): ContributionResult {
  const { share, fallback } = partnerShareOf(inputs);

  const loanActive = inputs.hasLoan && inputs.loanAmount > 0 && inputs.loanYears > 0;
  const loanMonths = loanActive ? Math.round(inputs.loanYears * 12) : 0;
  const schedule = loanActive
    ? amortizationSchedule({ principal: inputs.loanAmount, annualRate: inputs.loanRate, months: loanMonths })
    : [];
  const loanStartIndex = loanActive ? toMonthIndex(inputs.loanStart) : 0;

  const referenceIndex = toMonthIndex(referenceMonth);
  const analysisStart = loanActive ? Math.max(referenceIndex, loanStartIndex) : referenceIndex;
  const elapsedInstallments = loanActive ? analysisStart - loanStartIndex : 0;
  const remainingMonths = loanActive ? Math.max(0, loanMonths - elapsedInstallments) : 0;

  const years =
    remainingMonths > 0
      ? clamp(Math.ceil(remainingMonths / 12) + YEARS_AFTER_LOAN, PROJECTION_MIN_YEARS, PROJECTION_MAX_YEARS)
      : 1;

  const installmentAt = (loanIndex: number): Installment | undefined => schedule[loanIndex];
  const balanceBefore = (loanIndex: number): number => {
    if (!loanActive) return 0;
    if (loanIndex <= 0) return inputs.loanAmount;
    return installmentAt(loanIndex - 1)?.balanceAfter ?? 0;
  };

  const fixedCosts = {
    propertyTax: inputs.propertyTax / 12,
    condoFees: inputs.condoFees,
    homeInsurance: inputs.homeInsurance,
    maintenance: (inputs.propertyValue * inputs.maintenanceRate) / 100 / 12,
  };
  const hasMarketRent = inputs.marketRent > 0;
  const ceiling = share * inputs.marketRent;

  const projection: YearProjection[] = Array.from({ length: years }, (_, offset) => {
    const windowStart = analysisStart + offset * 12;
    const firstLoanIndex = windowStart - loanStartIndex;

    let interest = 0;
    let principal = 0;
    let payment = 0;
    let activeMonths = 0;
    for (let month = 0; month < 12; month++) {
      const installment = loanActive ? installmentAt(firstLoanIndex + month) : undefined;
      if (!installment) continue;
      interest += installment.interest;
      principal += installment.principal;
      payment += installment.payment;
      activeMonths++;
    }

    const balanceStart = balanceBefore(firstLoanIndex);
    const equity = Math.max(0, inputs.propertyValue - balanceStart);
    const costs = sumCosts({
      interest: interest / 12,
      loanInsurance: (inputs.loanInsurance * activeMonths) / 12,
      ...fixedCosts,
      opportunityCost: inputs.includeOpportunityCost ? (equity * inputs.opportunityRate) / 100 / 12 : 0,
    });

    const floor = share * costs.total;
    const { suggestion, status } = resolveBounds(floor, ceiling, inputs.position, hasMarketRent);

    return {
      offset,
      startMonth: fromMonthIndex(windowStart),
      costs,
      principal: principal / 12,
      loanPayment: payment / 12,
      balanceStart,
      equity,
      floor,
      ceiling,
      suggestion,
      status,
    };
  });

  const current = projection[0]!;

  // Tout ce que le logement coûte chaque mois, capital compris ; le rendement de l'apport n'est pas une dépense.
  const monthlyTotal =
    current.loanPayment +
    current.costs.loanInsurance +
    fixedCosts.propertyTax +
    fixedCosts.condoFees +
    fixedCosts.homeInsurance +
    fixedCosts.maintenance;
  const split: MonthlySplit = {
    total: monthlyTotal,
    partner: current.suggestion,
    owner: monthlyTotal - current.suggestion,
    principal: current.principal,
  };

  const horizonMonths = Math.min(NAIVE_HORIZON_MONTHS, remainingMonths);
  let principalOverHorizon = 0;
  for (let month = 0; month < horizonMonths; month++) {
    principalOverHorizon += installmentAt(elapsedInstallments + month)?.principal ?? 0;
  }
  const naive: NaiveSplit = {
    monthly: share * monthlyTotal,
    principalPart: share * current.principal,
    principalOverHorizon: share * principalOverHorizon,
    horizonMonths,
  };

  return {
    partnerShare: share,
    shareFallback: fallback,
    current,
    projection,
    split,
    naive,
    loan: {
      payment: loanActive
        ? monthlyPayment({ principal: inputs.loanAmount, annualRate: inputs.loanRate, months: loanMonths })
        : 0,
      endMonth: loanActive ? fromMonthIndex(loanStartIndex + loanMonths - 1) : null,
      remainingMonths,
    },
  };
}
