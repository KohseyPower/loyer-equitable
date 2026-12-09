import { isMonthString } from './months';
import type { CalculatorInputs, ShareMode } from './types';

export type NumericInputKey = {
  [K in keyof CalculatorInputs]: CalculatorInputs[K] extends number ? K : never;
}[keyof CalculatorInputs];

/** Bornes acceptées pour chaque champ numérique. */
export const NUMBER_LIMITS: Record<NumericInputKey, { min: number; max: number }> = {
  propertyValue: { min: 0, max: 100_000_000 },
  marketRent: { min: 0, max: 1_000_000 },
  loanAmount: { min: 0, max: 100_000_000 },
  loanRate: { min: 0, max: 20 },
  loanYears: { min: 1, max: 40 },
  loanInsurance: { min: 0, max: 100_000 },
  propertyTax: { min: 0, max: 1_000_000 },
  condoFees: { min: 0, max: 100_000 },
  homeInsurance: { min: 0, max: 100_000 },
  maintenanceRate: { min: 0, max: 10 },
  opportunityRate: { min: 0, max: 15 },
  ownerIncome: { min: 0, max: 10_000_000 },
  partnerIncome: { min: 0, max: 10_000_000 },
  customPartnerShare: { min: 0, max: 100 },
  position: { min: 0, max: 100 },
};

export const NAME_MAX_LENGTH = 30;

const SHARE_MODES: readonly ShareMode[] = ['equal', 'income', 'custom'];

/** Entrées non vérifiées, typiquement lues dans l'adresse de la page. */
export type RawInputs = Partial<Record<keyof CalculatorInputs, unknown>>;

function toNumber(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function toBoolean(value: unknown): boolean | null {
  if (typeof value === 'boolean') return value;
  if (value === '1' || value === 'true') return true;
  if (value === '0' || value === 'false') return false;
  return null;
}

function toName(value: unknown): string | null {
  return typeof value === 'string' ? value.trim().slice(0, NAME_MAX_LENGTH) : null;
}

function isShareMode(value: unknown): value is ShareMode {
  return typeof value === 'string' && (SHARE_MODES as readonly string[]).includes(value);
}

export function clampInput(key: NumericInputKey, value: number): number {
  const { min, max } = NUMBER_LIMITS[key];
  return Math.min(max, Math.max(min, value));
}

/** Remplace chaque valeur absente ou invalide par celle de `defaults` et ramène les nombres dans leurs bornes. */
export function sanitizeInputs(raw: RawInputs, defaults: CalculatorInputs): CalculatorInputs {
  const result: CalculatorInputs = { ...defaults };

  for (const key of Object.keys(NUMBER_LIMITS) as NumericInputKey[]) {
    result[key] = clampInput(key, toNumber(raw[key]) ?? defaults[key]);
  }

  result.hasLoan = toBoolean(raw.hasLoan) ?? defaults.hasLoan;
  result.includeOpportunityCost = toBoolean(raw.includeOpportunityCost) ?? defaults.includeOpportunityCost;
  result.ownerName = toName(raw.ownerName) ?? defaults.ownerName;
  result.partnerName = toName(raw.partnerName) ?? defaults.partnerName;
  result.loanStart =
    typeof raw.loanStart === 'string' && isMonthString(raw.loanStart) ? raw.loanStart : defaults.loanStart;
  result.shareMode = isShareMode(raw.shareMode) ? raw.shareMode : defaults.shareMode;

  return result;
}
