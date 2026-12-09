import { sanitizeInputs, type RawInputs } from './sanitize';
import type { CalculatorInputs } from './types';

/** Change à chaque évolution incompatible du format de l'adresse. */
export const STATE_VERSION = '1';

/** Clés courtes, pour garder un lien partageable lisible. */
const PARAM_KEYS: Record<keyof CalculatorInputs, string> = {
  ownerName: 'o',
  partnerName: 'p',
  propertyValue: 'val',
  marketRent: 'loyer',
  hasLoan: 'credit',
  loanAmount: 'emprunt',
  loanRate: 'taux',
  loanYears: 'duree',
  loanStart: 'debut',
  loanInsurance: 'ae',
  propertyTax: 'tf',
  condoFees: 'copro',
  homeInsurance: 'ah',
  maintenanceRate: 'entretien',
  includeOpportunityCost: 'rdt',
  opportunityRate: 'rdtTaux',
  shareMode: 'mode',
  ownerIncome: 'revO',
  partnerIncome: 'revP',
  customPartnerShare: 'part',
  position: 'curseur',
};

const ENTRIES = Object.entries(PARAM_KEYS) as [keyof CalculatorInputs, string][];

/** Sérialise les entrées pour le fragment de l'adresse (sans le `#`). */
export function encodeInputs(inputs: CalculatorInputs): string {
  const params = new URLSearchParams({ v: STATE_VERSION });
  for (const [key, param] of ENTRIES) {
    const value = inputs[key];
    params.set(param, typeof value === 'boolean' ? (value ? '1' : '0') : String(value));
  }
  return params.toString();
}

/**
 * Relit un fragment produit par `encodeInputs`. Renvoie `null` si le fragment
 * ne vient pas de cette application ; complète les champs manquants avec `defaults`.
 */
export function decodeInputs(hash: string, defaults: CalculatorInputs): CalculatorInputs | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  if (params.get('v') !== STATE_VERSION) return null;

  const raw: RawInputs = {};
  for (const [key, param] of ENTRIES) {
    const value = params.get(param);
    if (value !== null) raw[key] = value;
  }
  return sanitizeInputs(raw, defaults);
}
