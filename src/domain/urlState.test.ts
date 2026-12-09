import { describe, expect, it } from 'vitest';

import { EXAMPLE_INPUTS } from './defaults';
import { decodeInputs, encodeInputs } from './urlState';
import type { CalculatorInputs } from './types';

describe('urlState', () => {
  it('fait l’aller-retour sans perte', () => {
    const custom: CalculatorInputs = {
      ...EXAMPLE_INPUTS,
      ownerName: 'Élise',
      partnerName: 'Jo & Co',
      loanRate: 3.85,
      hasLoan: false,
      includeOpportunityCost: true,
      shareMode: 'income',
      position: 30,
    };
    expect(decodeInputs(`#${encodeInputs(custom)}`, EXAMPLE_INPUTS)).toEqual(custom);
  });

  it('ignore un fragment qui ne vient pas de l’application', () => {
    expect(decodeInputs('', EXAMPLE_INPUTS)).toBeNull();
    expect(decodeInputs('#section-2', EXAMPLE_INPUTS)).toBeNull();
    expect(decodeInputs('#v=99&loyer=900', EXAMPLE_INPUTS)).toBeNull();
  });

  it('complète les champs manquants avec les valeurs par défaut', () => {
    const decoded = decodeInputs('#v=1&loyer=900', EXAMPLE_INPUTS);
    expect(decoded).toEqual({ ...EXAMPLE_INPUTS, marketRent: 900 });
  });

  it('écarte les valeurs invalides et borne les nombres', () => {
    const decoded = decodeInputs('#v=1&taux=99&duree=0&loyer=abc&mode=moitié&debut=2023-13&credit=peut-être', EXAMPLE_INPUTS);
    expect(decoded).toEqual({
      ...EXAMPLE_INPUTS,
      loanRate: 20,
      loanYears: 1,
    });
  });

  it('tronque les prénoms trop longs', () => {
    const decoded = decodeInputs(`#v=1&o=${'A'.repeat(80)}`, EXAMPLE_INPUTS);
    expect(decoded?.ownerName).toHaveLength(30);
  });
});
