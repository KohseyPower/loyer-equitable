import { describe, expect, it } from 'vitest';

import { computeContribution } from './contribution';
import { EXAMPLE_INPUTS } from './defaults';
import { buildSummary } from './summary';

const normalize = (text: string) => text.replace(/[  ]/g, ' ');

describe('buildSummary', () => {
  it('résume la participation, la fourchette et les coûts', () => {
    const result = computeContribution(EXAMPLE_INPUTS, '2026-12');
    const summary = normalize(buildSummary(EXAMPLE_INPUTS, result, 'https://exemple.test/#v=1'));
    const lines = summary.split('\n');

    expect(lines[0]).toMatch(/^Participation au logement : Sam verse \d+ € par mois à Alex\.$/);
    expect(lines[1]).toMatch(
      /^Au final, chaque mois : Sam paie \d+ €, Alex paie \d+ €, dont \d+ € de capital remboursé qui reste à Alex, sur 1 \d{3} € de dépenses\.$/,
    );
    expect(lines[2]).toContain('répartition à parts égales');
    expect(summary).toContain('Coûts irrécupérables d’Alex');
    expect(summary).toContain('intérêts du crédit');
    expect(summary).not.toContain('rendement de l’apport');
    expect(lines.at(-1)).toBe('Détail du calcul : https://exemple.test/#v=1');
  });

  it('explique le plafonnement', () => {
    const inputs = { ...EXAMPLE_INPUTS, marketRent: 700 };
    const summary = buildSummary(inputs, computeContribution(inputs, '2026-12'), 'lien');
    expect(summary).toContain('plafonnée');
  });
});
