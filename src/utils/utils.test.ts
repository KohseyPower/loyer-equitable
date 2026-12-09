import { describe, expect, it } from 'vitest';

import { deName, displayName, formatEuro, formatMonth, formatPercent, formatPeriod, parseFrenchNumber } from '.';

const normalize = (text: string) => text.replace(/[  ]/g, ' ');

describe('format', () => {
  it('formate les euros à la française, arrondis', () => {
    expect(normalize(formatEuro(1_150))).toBe('1 150 €');
    expect(normalize(formatEuro(523.6))).toBe('524 €');
  });

  it('n’affiche jamais « -0 € »', () => {
    expect(formatEuro(-0.2)).toBe(formatEuro(0));
  });

  it('formate les pourcentages', () => {
    expect(normalize(formatPercent(2_000 / 4_600))).toBe('43 %');
  });

  it('formate les mois et les périodes de 12 mois', () => {
    expect(formatMonth('2048-05')).toBe('mai 2048');
    expect(formatMonth('2026-12', 'short')).toBe('déc. 2026');
    expect(formatPeriod('2026-12')).toBe('déc. 2026 – nov. 2027');
    expect(formatPeriod('2027-01')).toBe('janv. 2027 – déc. 2027');
  });
});

describe('names', () => {
  it('remplace un prénom vide par le rôle', () => {
    expect(displayName('  ', 'owner')).toBe('Propriétaire');
    expect(displayName(' Sam ', 'partner')).toBe('Sam');
  });

  it('élide « de » devant une voyelle ou un h', () => {
    expect(deName('Alex')).toBe('d’Alex');
    expect(deName('Émile')).toBe('d’Émile');
    expect(deName('Hugo')).toBe('d’Hugo');
    expect(deName('Sam')).toBe('de Sam');
  });
});

describe('parseFrenchNumber', () => {
  it('lit les saisies françaises', () => {
    expect(parseFrenchNumber('250 000')).toBe(250_000);
    expect(parseFrenchNumber('250 000')).toBe(250_000);
    expect(parseFrenchNumber('3,4')).toBe(3.4);
    expect(parseFrenchNumber('3.4')).toBe(3.4);
    expect(parseFrenchNumber('12,')).toBe(12);
  });

  it('considère un champ vide comme 0', () => {
    expect(parseFrenchNumber('')).toBe(0);
    expect(parseFrenchNumber('  ')).toBe(0);
  });

  it('refuse ce qui n’est pas un nombre', () => {
    expect(parseFrenchNumber('abc')).toBeNull();
    expect(parseFrenchNumber('1,2,3')).toBeNull();
    expect(parseFrenchNumber(',')).toBeNull();
    expect(parseFrenchNumber('1e5')).toBeNull();
  });
});
