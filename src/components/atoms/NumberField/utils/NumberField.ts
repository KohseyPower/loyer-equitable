import { formatNumber } from '../../../../utils';

/** Valeur telle qu'on la retape : « 3,4 » plutôt que « 3.4 », vide pour 0. */
export function editableText(value: number): string {
  return value === 0 ? '' : String(value).replace('.', ',');
}

/** Message affiché quand la saisie sort des bornes du champ. */
export function boundsMessage(value: number, min: number, max: number, decimals: number, unit?: string): string {
  const suffix = unit ? ` ${unit}` : '';
  return value > max
    ? `Maximum : ${formatNumber(max, decimals)}${suffix}. Le calcul utilise cette valeur.`
    : `Minimum : ${formatNumber(min, decimals)}${suffix}. Le calcul utilise cette valeur.`;
}

/** Place réservée à droite du champ pour l'unité, en pixels. */
export function unitWidth(unit?: string): number {
  if (!unit) return 0;
  return Math.round(unit.length * 8 + 8);
}
