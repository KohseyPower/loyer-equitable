import { TextFieldHint, TextFieldInput, TextFieldLabel, TextFieldStyled } from './TextField.styles';
import type { TextFieldProps } from './TextField.types';

export default function TextField({ id, label, value, onChange, placeholder, maxLength, hint }: TextFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <TextFieldStyled>
      <TextFieldLabel htmlFor={id}>{label}</TextFieldLabel>
      <TextFieldInput
        id={id}
        type="text"
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-describedby={hintId}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
      {hint && <TextFieldHint id={hintId}>{hint}</TextFieldHint>}
    </TextFieldStyled>
  );
}
