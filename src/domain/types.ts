/** Comment répartir les montants entre les deux partenaires. */
export type ShareMode = 'equal' | 'income' | 'custom';

/**
 * Tout ce que l'utilisateur saisit. Montants en euros, taux en pourcentage
 * (3.4 signifie 3,4 %), mois au format `AAAA-MM`.
 */
export interface CalculatorInputs {
  ownerName: string;
  partnerName: string;

  /** Valeur actuelle estimée du bien. */
  propertyValue: number;
  /** Loyer charges comprises qu'un locataire paierait pour ce logement, par mois. */
  marketRent: number;

  hasLoan: boolean;
  loanAmount: number;
  /** Taux nominal annuel, hors assurance. */
  loanRate: number;
  loanYears: number;
  /** Mois de la première échéance. */
  loanStart: string;
  /** Assurance emprunteur, par mois. */
  loanInsurance: number;

  /** Taxe foncière, par an. */
  propertyTax: number;
  /** Charges de copropriété, par mois. */
  condoFees: number;
  /** Assurance habitation du propriétaire occupant, par mois. */
  homeInsurance: number;
  /** Provision d'entretien, en pourcentage de la valeur du bien par an. */
  maintenanceRate: number;

  /** Ajoute aux coûts le rendement que l'argent immobilisé dans le bien rapporterait ailleurs. */
  includeOpportunityCost: boolean;
  /** Rendement annuel net de la hausse attendue des prix, en pourcentage. */
  opportunityRate: number;

  shareMode: ShareMode;
  /** Revenus nets mensuels, utilisés en mode `income`. */
  ownerIncome: number;
  partnerIncome: number;
  /** Part du partenaire en mode `custom`, de 0 à 100. */
  customPartnerShare: number;

  /** Position dans la fourchette : 0 = plancher, 100 = plafond. */
  position: number;
}

/** Coûts irrécupérables du propriétaire, en moyenne mensuelle. */
export interface MonthlyCosts {
  interest: number;
  loanInsurance: number;
  propertyTax: number;
  condoFees: number;
  homeInsurance: number;
  maintenance: number;
  opportunityCost: number;
  total: number;
}

/**
 * - `range` : le plancher est sous le plafond, le curseur choisit le montant.
 * - `flat` : plancher et plafond sont pratiquement égaux.
 * - `capped` : posséder coûte plus cher que louer, la participation est plafonnée au loyer de marché.
 * - `no-market-rent` : pas de loyer de marché saisi, seule la part des coûts est connue.
 */
export type BoundsStatus = 'range' | 'flat' | 'capped' | 'no-market-rent';

/** Résultat pour une fenêtre de 12 mois. */
export interface YearProjection {
  /** 0 pour les 12 prochains mois, 1 pour les 12 suivants, etc. */
  offset: number;
  /** Premier mois de la fenêtre, `AAAA-MM`. */
  startMonth: string;
  costs: MonthlyCosts;
  /** Capital remboursé, moyenne mensuelle sur la fenêtre. */
  principal: number;
  /** Mensualité de crédit (capital + intérêts), moyenne mensuelle sur la fenêtre. */
  loanPayment: number;
  /** Capital restant dû au début de la fenêtre. */
  balanceStart: number;
  /** Valeur du bien moins capital restant dû. */
  equity: number;
  /** Part des coûts irrécupérables payée par le partenaire. */
  floor: number;
  /** Part du loyer de marché payée par le partenaire. */
  ceiling: number;
  suggestion: number;
  status: BoundsStatus;
}

/** Qui paie quoi chaque mois, en moyenne sur les 12 prochains mois. */
export interface MonthlySplit {
  /**
   * Dépenses du logement : mensualité de crédit, assurance emprunteur, taxe foncière,
   * copropriété, assurance habitation et provision d'entretien.
   */
  total: number;
  /** Ce que verse le partenaire. */
  partner: number;
  /** Ce qui reste à la charge du propriétaire ; négatif si la participation dépasse les dépenses. */
  owner: number;
  /** Capital remboursé compris dans ces dépenses : il reste au propriétaire. */
  principal: number;
}

/** Ce que donnerait le partage de toutes les dépenses du logement, mensualité comprise. */
export interface NaiveSplit {
  /** Montant mensuel pour le partenaire. */
  monthly: number;
  /** Dont capital remboursé, en moyenne mensuelle sur les 12 prochains mois. */
  principalPart: number;
  /** Capital financé par le partenaire sur l'horizon. */
  principalOverHorizon: number;
  horizonMonths: number;
}

export interface LoanSummary {
  /** Mensualité hors assurance. */
  payment: number;
  /** Mois de la dernière échéance, `AAAA-MM`. */
  endMonth: string | null;
  /** Échéances restant à payer à partir du début de l'analyse. */
  remainingMonths: number;
}

export interface ContributionResult {
  /** Part du partenaire, entre 0 et 1. */
  partnerShare: number;
  /** Vrai si le mode revenus a dû revenir à 50/50 faute de revenus saisis. */
  shareFallback: boolean;
  current: YearProjection;
  projection: YearProjection[];
  split: MonthlySplit;
  naive: NaiveSplit;
  loan: LoanSummary;
}
