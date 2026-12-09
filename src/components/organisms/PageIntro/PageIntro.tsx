import { PageIntroLede, PageIntroNote, PageIntroStyled, PageIntroTitle } from './PageIntro.styles';

export default function PageIntro() {
  return (
    <PageIntroStyled>
      <PageIntroTitle>Loyer équitable</PageIntroTitle>
      <PageIntroLede>
        Quand l’un de vous deux est propriétaire, partager la mensualité à 50/50 revient à payer une partie de son
        bien. Ne rien demander n’est pas plus juste. Ce calculateur cherche le montant entre les deux, et montre d’où
        il vient.
      </PageIntroLede>
      <PageIntroNote>Tout se calcule dans votre navigateur : aucune donnée n’est envoyée.</PageIntroNote>
    </PageIntroStyled>
  );
}
