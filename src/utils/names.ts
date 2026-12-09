import { FALLBACK_NAMES } from '../domain/defaults';

export type PersonRole = keyof typeof FALLBACK_NAMES;

/** Prénom saisi, ou le rôle si le champ est vide. */
export function displayName(name: string, role: PersonRole): string {
  return name.trim() || FALLBACK_NAMES[role];
}

const ELISION = /^[aeiouyhàâäéèêëîïôöûüœæ]/iu;

/** « d’Alex », « de Sam ». */
export function deName(name: string): string {
  return ELISION.test(name) ? `d’${name}` : `de ${name}`;
}
