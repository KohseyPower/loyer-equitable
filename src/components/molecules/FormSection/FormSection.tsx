import {
  FormSectionBody,
  FormSectionDescription,
  FormSectionStyled,
  FormSectionTitle,
} from './FormSection.styles';
import type { FormSectionProps } from './FormSection.types';

export default function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <FormSectionStyled>
      <FormSectionTitle>{title}</FormSectionTitle>
      {description && <FormSectionDescription>{description}</FormSectionDescription>}
      <FormSectionBody>{children}</FormSectionBody>
    </FormSectionStyled>
  );
}
