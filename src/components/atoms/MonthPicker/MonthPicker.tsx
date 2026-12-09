import { MONTH_NAMES } from '../../../utils';

import {
  MonthPickerHint,
  MonthPickerLabel,
  MonthPickerSelect,
  MonthPickerSelectWrapper,
  MonthPickerSelects,
  MonthPickerStyled,
} from './MonthPicker.styles';
import type { MonthPickerProps } from './MonthPicker.types';

export default function MonthPicker({ id, label, value, onChange, minYear, maxYear, hint }: MonthPickerProps) {
  const [yearText = String(maxYear), monthText = '01'] = value.split('-');
  const year = Number(yearText);
  const month = Number(monthText);

  // Garde l'année courante dans la liste même si elle sort des bornes (lien partagé ancien, par exemple).
  const firstYear = Math.min(minYear, year);
  const lastYear = Math.max(maxYear, year);
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => lastYear - index);

  const labelId = `${id}-label`;
  const hintId = hint ? `${id}-hint` : undefined;
  const emit = (nextYear: number, nextMonth: number) =>
    onChange(`${nextYear}-${String(nextMonth).padStart(2, '0')}`);

  return (
    <MonthPickerStyled role="group" aria-labelledby={labelId} aria-describedby={hintId}>
      <MonthPickerLabel id={labelId}>{label}</MonthPickerLabel>
      <MonthPickerSelects>
        <MonthPickerSelectWrapper>
          <MonthPickerSelect
            id={`${id}-month`}
            aria-label="Mois"
            value={month}
            onChange={(event) => emit(year, Number(event.currentTarget.value))}
          >
            {MONTH_NAMES.map((name, index) => (
              <option key={name} value={index + 1}>
                {name}
              </option>
            ))}
          </MonthPickerSelect>
        </MonthPickerSelectWrapper>
        <MonthPickerSelectWrapper>
          <MonthPickerSelect
            id={`${id}-year`}
            aria-label="Année"
            value={year}
            onChange={(event) => emit(Number(event.currentTarget.value), month)}
          >
            {years.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </MonthPickerSelect>
        </MonthPickerSelectWrapper>
      </MonthPickerSelects>
      {hint && <MonthPickerHint id={hintId}>{hint}</MonthPickerHint>}
    </MonthPickerStyled>
  );
}
