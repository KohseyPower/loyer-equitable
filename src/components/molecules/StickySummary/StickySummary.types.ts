export interface StickySummaryEntry {
  label: string;
  amount: string;
}

export interface StickySummaryProps {
  /** Identifiant du bloc résultat : le bandeau se cache quand ce bloc est visible. */
  targetId: string;
  entries: readonly StickySummaryEntry[];
}
