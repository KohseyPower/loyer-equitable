import { PageFooterStyled } from './PageFooter.styles';

const SOURCES = {
  method: 'https://rjwthree.substack.com/i/154970212/the-costs-of-owning-a-home',
  meilleurtaux:
    'https://www.meilleurtaux.com/credit-immobilier/le-guide-de-l-investissement-locatif/payer-loyer-conjoint-proprietaire.html',
  seloger:
    'https://edito.seloger.com/conseils-d-experts/reglementations/habiter-chez-conjoint-proprietaire-avantages-obligations',
} as const;

export default function PageFooter() {
  return (
    <PageFooterStyled>
      <p>
        Méthode des coûts irrécupérables :{' '}
        <a href={SOURCES.method} rel="noreferrer">
          « A renter is in love with a homeowner », Money IRL
        </a>{' '}
        (en anglais). Repères juridiques :{' '}
        <a href={SOURCES.meilleurtaux} rel="noreferrer">
          Meilleurtaux
        </a>{' '}
        et{' '}
        <a href={SOURCES.seloger} rel="noreferrer">
          SeLoger
        </a>
        .
      </p>
      <p>Calculateur indicatif, sans valeur de conseil juridique ou fiscal. Aucune donnée n’est collectée.</p>
    </PageFooterStyled>
  );
}
