/**
 * Lit un nombre saisi à la française : espaces de milliers ignorés,
 * virgule ou point comme séparateur décimal. Un champ vide vaut 0.
 * Renvoie `null` si la saisie n'est pas un nombre.
 */
export function parseFrenchNumber(text: string): number | null {
  const normalized = text.replace(/[\s  ]/g, '').replace(',', '.');
  if (normalized === '') return 0;
  if (!/^-?\d*\.?\d*$/.test(normalized) || normalized === '.' || normalized === '-') return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}
