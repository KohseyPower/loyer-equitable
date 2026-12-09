import { useState, type ChangeEvent, type FocusEvent } from 'react';

import { formatNumber, parseFrenchNumber } from '../../../utils';

import {
  NumberFieldControl,
  NumberFieldHint,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldSpoken,
  NumberFieldStyled,
  NumberFieldUnit,
} from './NumberField.styles';
import type { NumberFieldProps } from './NumberField.types';
import { boundsMessage, editableText, unitWidth } from './utils/NumberField';

export default function NumberField(props: NumberFieldProps) {
  const {
    id,
    label,
    value,
    onChange,
    unit,
    unitLabel,
    hint,
    decimals = 0,
    min = 0,
    max = Number.MAX_SAFE_INTEGER,
    disabled,
  } = props;

  // Texte en cours de saisie ; `null` quand le champ n'a pas le focus.
  const [draft, setDraft] = useState<string | null>(null);

  const parsed = draft === null ? value : parseFrenchNumber(draft);
  const invalid = parsed === null;
  const outOfBounds = parsed !== null && (parsed < min || parsed > max);
  const message = invalid
    ? 'Saisissez un nombre.'
    : outOfBounds
      ? boundsMessage(parsed, min, max, decimals, unit)
      : null;

  const hintId = `${id}-hint`;
  const describedBy = hint || message ? hintId : undefined;

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    const initialText = editableText(value);
    setDraft(initialText);
    const input = event.currentTarget;
    // Sélectionne tout pour remplacer la valeur d'une traite, sauf si la saisie a déjà commencé.
    requestAnimationFrame(() => {
      if (document.activeElement === input && input.value === initialText) input.select();
    });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const text = event.currentTarget.value;
    setDraft(text);
    const next = parseFrenchNumber(text);
    if (next !== null) onChange(Math.min(max, Math.max(min, next)));
  };

  return (
    <NumberFieldStyled>
      <NumberFieldLabel htmlFor={id}>
        {label}
        {unit && <NumberFieldSpoken> ({unitLabel ?? unit})</NumberFieldSpoken>}
      </NumberFieldLabel>
      <NumberFieldControl>
        <NumberFieldInput
          id={id}
          type="text"
          inputMode={decimals > 0 ? 'decimal' : 'numeric'}
          autoComplete="off"
          spellCheck={false}
          value={draft ?? formatNumber(value, decimals)}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          $unitWidth={unitWidth(unit)}
          onFocus={handleFocus}
          onChange={handleChange}
          onBlur={() => setDraft(null)}
        />
        {unit && <NumberFieldUnit aria-hidden="true">{unit}</NumberFieldUnit>}
      </NumberFieldControl>
      {(message || hint) && (
        <NumberFieldHint id={hintId} $error={invalid} aria-live={message ? 'polite' : undefined}>
          {message ?? hint}
        </NumberFieldHint>
      )}
    </NumberFieldStyled>
  );
}
