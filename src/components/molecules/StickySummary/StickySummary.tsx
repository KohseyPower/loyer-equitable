import { useInView } from '../../../hooks';
import { Button } from '../../atoms/Button';

import {
  StickySummaryAmount,
  StickySummaryEntries,
  StickySummaryEntry,
  StickySummaryInner,
  StickySummaryLabel,
  StickySummaryStyled,
} from './StickySummary.styles';
import type { StickySummaryProps } from './StickySummary.types';

/** Rappel de qui paie quoi en bas de l'écran, quand le bloc résultat n'est plus visible. */
export default function StickySummary({ targetId, entries }: StickySummaryProps) {
  const resultVisible = useInView(targetId);

  const scrollToResult = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(targetId)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <StickySummaryStyled $hidden={resultVisible} aria-hidden={resultVisible}>
      <StickySummaryInner>
        <StickySummaryEntries>
          {entries.map((entry) => (
            <StickySummaryEntry key={entry.label}>
              <StickySummaryLabel>{entry.label}</StickySummaryLabel>
              <StickySummaryAmount>
                {entry.amount} <small>par mois</small>
              </StickySummaryAmount>
            </StickySummaryEntry>
          ))}
        </StickySummaryEntries>
        <Button variant="quiet" tabIndex={resultVisible ? -1 : undefined} onClick={scrollToResult}>
          Voir le détail
        </Button>
      </StickySummaryInner>
    </StickySummaryStyled>
  );
}
