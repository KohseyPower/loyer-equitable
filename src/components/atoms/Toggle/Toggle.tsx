import {
  ToggleDescription,
  ToggleInput,
  ToggleLabel,
  ToggleStyled,
  ToggleThumb,
  ToggleTrack,
} from './Toggle.styles';
import type { ToggleProps } from './Toggle.types';

export default function Toggle({ id, label, checked, onChange, description }: ToggleProps) {
  const descriptionId = description ? `${id}-description` : undefined;

  return (
    <ToggleStyled>
      <ToggleInput
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        aria-describedby={descriptionId}
        onChange={(event) => onChange(event.currentTarget.checked)}
      />
      <ToggleLabel htmlFor={id}>
        <ToggleTrack aria-hidden="true">
          <ToggleThumb />
        </ToggleTrack>
        {label}
      </ToggleLabel>
      {description && <ToggleDescription id={descriptionId}>{description}</ToggleDescription>}
    </ToggleStyled>
  );
}
