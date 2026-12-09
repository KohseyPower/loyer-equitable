import { useFitsInViewport } from '../../../hooks';

import {
  PageLayoutColumns,
  PageLayoutFooter,
  PageLayoutHeader,
  PageLayoutInputs,
  PageLayoutMain,
  PageLayoutResult,
  PageLayoutStyled,
} from './PageLayout.styles';
import type { PageLayoutProps } from './PageLayout.types';

/** Marge à garder au-dessus et au-dessous du résultat collant, en pixels. */
const STICKY_MARGIN = 48;

export default function PageLayout({ intro, inputs, result, details, notes, footer }: PageLayoutProps) {
  // Le résultat ne colle à l'écran que s'il y tient en entier : sinon son bas deviendrait inaccessible.
  const [resultRef, resultFits] = useFitsInViewport<HTMLDivElement>(STICKY_MARGIN);

  return (
    <PageLayoutStyled>
      <PageLayoutHeader>{intro}</PageLayoutHeader>
      <PageLayoutMain>
        <PageLayoutColumns>
          <PageLayoutInputs>{inputs}</PageLayoutInputs>
          <PageLayoutResult ref={resultRef} $sticky={resultFits}>
            {result}
          </PageLayoutResult>
        </PageLayoutColumns>
        {details}
        {notes}
      </PageLayoutMain>
      <PageLayoutFooter>{footer}</PageLayoutFooter>
    </PageLayoutStyled>
  );
}
