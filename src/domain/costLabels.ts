import type { MonthlyCosts } from './types';

export type CostKey = Exclude<keyof MonthlyCosts, 'total'>;

/** Ordre d'affichage des coûts irrécupérables. */
export const COST_KEYS: readonly CostKey[] = [
  'interest',
  'loanInsurance',
  'propertyTax',
  'condoFees',
  'homeInsurance',
  'maintenance',
  'opportunityCost',
];

export const COST_LABELS: Record<CostKey, string> = {
  interest: 'Intérêts du crédit',
  loanInsurance: 'Assurance emprunteur',
  propertyTax: 'Taxe foncière',
  condoFees: 'Charges de copropriété',
  homeInsurance: 'Assurance habitation',
  maintenance: 'Entretien et travaux',
  opportunityCost: 'Rendement de l’apport',
};
