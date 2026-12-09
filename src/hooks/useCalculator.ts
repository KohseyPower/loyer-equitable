import { useCallback, useEffect, useMemo, useState } from 'react';

import { computeContribution } from '../domain/contribution';
import { EXAMPLE_INPUTS } from '../domain/defaults';
import { currentMonth } from '../domain/months';
import { buildSummary } from '../domain/summary';
import type { CalculatorInputs } from '../domain/types';
import { decodeInputs, encodeInputs } from '../domain/urlState';

function readInputsFromLocation(): CalculatorInputs {
  return decodeInputs(window.location.hash, EXAMPLE_INPUTS) ?? EXAMPLE_INPUTS;
}

export type UpdateInput = <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => void;

/**
 * État du calculateur, synchronisé avec le fragment de l'adresse :
 * recharger la page ou partager le lien redonne les mêmes chiffres.
 */
export function useCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(readInputsFromLocation);
  const [referenceMonth] = useState(() => currentMonth());

  const result = useMemo(() => computeContribution(inputs, referenceMonth), [inputs, referenceMonth]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const { pathname, search, hash } = window.location;
      const target = inputs === EXAMPLE_INPUTS ? '' : `#${encodeInputs(inputs)}`;
      if (hash !== target) window.history.replaceState(null, '', `${pathname}${search}${target}`);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [inputs]);

  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeInputs(window.location.hash, EXAMPLE_INPUTS);
      if (decoded) setInputs(decoded);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const update = useCallback<UpdateInput>((key, value) => {
    setInputs((previous) => (previous[key] === value ? previous : { ...previous, [key]: value }));
  }, []);

  const reset = useCallback(() => setInputs(EXAMPLE_INPUTS), []);

  const isExample = useMemo(() => encodeInputs(inputs) === encodeInputs(EXAMPLE_INPUTS), [inputs]);

  const getLink = useCallback(
    () => `${window.location.origin}${window.location.pathname}#${encodeInputs(inputs)}`,
    [inputs],
  );

  const getSummary = useCallback(() => buildSummary(inputs, result, getLink()), [inputs, result, getLink]);

  return { inputs, update, reset, isExample, result, getLink, getSummary };
}
