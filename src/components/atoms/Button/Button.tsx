import { ButtonStyled } from './Button.styles';
import type { ButtonProps } from './Button.types';

export default function Button({ variant = 'primary', type = 'button', ...domProps }: ButtonProps) {
  return <ButtonStyled type={type} $variant={variant} {...domProps} />;
}
