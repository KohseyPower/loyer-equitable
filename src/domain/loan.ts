export interface LoanTerms {
  principal: number;
  /** Taux nominal annuel en pourcentage. */
  annualRate: number;
  months: number;
}

export interface Installment {
  /** Rang de l'échéance, à partir de 0. */
  index: number;
  payment: number;
  interest: number;
  principal: number;
  /** Capital restant dû après cette échéance. */
  balanceAfter: number;
}

/** Taux mensuel proportionnel, la convention des banques françaises. */
function monthlyRate(annualRate: number): number {
  return annualRate / 100 / 12;
}

/** Mensualité constante d'un prêt amortissable, hors assurance. */
export function monthlyPayment({ principal, annualRate, months }: LoanTerms): number {
  if (principal <= 0 || months <= 0) return 0;
  const rate = monthlyRate(annualRate);
  if (rate === 0) return principal / months;
  return (principal * rate) / (1 - Math.pow(1 + rate, -months));
}

/** Tableau d'amortissement à mensualités constantes. La dernière échéance solde le capital restant. */
export function amortizationSchedule(terms: LoanTerms): Installment[] {
  const payment = monthlyPayment(terms);
  if (payment === 0) return [];

  const rate = monthlyRate(terms.annualRate);
  const schedule: Installment[] = [];
  let balance = terms.principal;

  for (let index = 0; index < terms.months; index++) {
    const interest = balance * rate;
    const isLast = index === terms.months - 1;
    const principal = isLast ? balance : Math.min(balance, payment - interest);
    balance = isLast ? 0 : balance - principal;
    schedule.push({ index, payment: interest + principal, interest, principal, balanceAfter: balance });
  }

  return schedule;
}
