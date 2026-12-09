import type { CalculatorInputs } from './types';

/** Valeurs d'exemple affichées au premier chargement. */
export const EXAMPLE_INPUTS: CalculatorInputs = {
  ownerName: 'Alex',
  partnerName: 'Sam',

  propertyValue: 250_000,
  marketRent: 1_150,

  hasLoan: true,
  loanAmount: 200_000,
  loanRate: 3.4,
  loanYears: 25,
  loanStart: '2023-06',
  loanInsurance: 25,

  propertyTax: 1_400,
  condoFees: 120,
  homeInsurance: 20,
  maintenanceRate: 0.75,

  includeOpportunityCost: false,
  opportunityRate: 2,

  shareMode: 'equal',
  ownerIncome: 2_600,
  partnerIncome: 2_000,
  customPartnerShare: 40,

  position: 50,
};

/** Noms affichés quand un prénom est laissé vide. */
export const FALLBACK_NAMES = {
  owner: 'Propriétaire',
  partner: 'Partenaire',
} as const;
