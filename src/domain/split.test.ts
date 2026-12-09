import { describe, expect, it } from 'vitest';

import { splitFigures } from './split';

describe('splitFigures', () => {
  it('sépare la part du propriétaire entre coûts et capital', () => {
    expect(splitFigures({ total: 1_428.47, partner: 523.39, owner: 905.08, principal: 485.04 })).toEqual({
      total: 1_428,
      partner: 523,
      owner: 905,
      ownerCapital: 485,
      ownerCost: 420,
      capitalCoveredByPartner: 0,
      surplus: 0,
    });
  });

  it('signale le capital financé par la participation', () => {
    const figures = splitFigures({ total: 1_428, partner: 1_100, owner: 328, principal: 485 });
    expect(figures).toMatchObject({ owner: 328, ownerCapital: 328, ownerCost: 0, capitalCoveredByPartner: 157 });
  });

  it('signale une participation supérieure aux dépenses', () => {
    const figures = splitFigures({ total: 1_428, partner: 1_600, owner: -172, principal: 485 });
    expect(figures).toMatchObject({ owner: -172, ownerCapital: 0, ownerCost: 0, capitalCoveredByPartner: 485, surplus: 172 });
  });

  it('sans crédit, tout ce que paie le propriétaire est un coût', () => {
    const figures = splitFigures({ total: 413.2, partner: 391.4, owner: 21.8, principal: 0 });
    expect(figures).toMatchObject({ total: 413, partner: 391, owner: 22, ownerCapital: 0, ownerCost: 22 });
  });

  it('donne des montants affichés qui s’additionnent', () => {
    let seed = 11;
    const random = () => {
      seed = (seed * 16_807) % 2_147_483_647;
      return seed / 2_147_483_647;
    };
    for (let run = 0; run < 500; run++) {
      const total = random() * 3_000;
      const partner = random() * 2_000;
      const principal = random() * 1_000;
      const figures = splitFigures({ total, partner, owner: total - partner, principal });
      expect(figures.partner + figures.owner).toBe(figures.total);
      expect(Math.min(figures.partner, figures.total) + figures.ownerCost + figures.ownerCapital).toBe(figures.total);
    }
  });
});
