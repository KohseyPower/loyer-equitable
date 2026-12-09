import {
  SegmentedControlInput,
  SegmentedControlLegend,
  SegmentedControlOption,
  SegmentedControlOptions,
  SegmentedControlStyled,
  SegmentedControlText,
} from './SegmentedControl.styles';
import type { SegmentedControlProps } from './SegmentedControl.types';

export default function SegmentedControl<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <SegmentedControlStyled>
      <SegmentedControlLegend>{legend}</SegmentedControlLegend>
      <SegmentedControlOptions>
        {options.map((option) => (
          <SegmentedControlOption key={option.value}>
            <SegmentedControlInput
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            <SegmentedControlText>{option.label}</SegmentedControlText>
          </SegmentedControlOption>
        ))}
      </SegmentedControlOptions>
    </SegmentedControlStyled>
  );
}
