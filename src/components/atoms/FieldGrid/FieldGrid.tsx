import { FieldGridStyled } from './FieldGrid.styles';
import type { FieldGridProps } from './FieldGrid.types';

export default function FieldGrid({ children, minColumnWidth = 210 }: FieldGridProps) {
  return <FieldGridStyled $minColumnWidth={minColumnWidth}>{children}</FieldGridStyled>;
}
