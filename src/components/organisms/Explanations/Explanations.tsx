import {
  ExplanationsArticle,
  ExplanationsBlock,
  ExplanationsLede,
  ExplanationsStyled,
  ExplanationsTitle,
} from './Explanations.styles';

export default function Explanations() {
  return (
    <ExplanationsStyled>
      <ExplanationsArticle aria-labelledby="methode-titre">
        <ExplanationsTitle id="methode-titre">Comment c’est calculé</ExplanationsTitle>
        <ExplanationsLede>
          Le calcul encadre la participation entre deux montants, puis vous laisse choisir où vous placer entre les
          deux.
        </ExplanationsLede>

        <ExplanationsBlock>
          <h3>Ce que le logement coûte vraiment</h3>
          <p>
            Une partie des dépenses de la personne propriétaire part sans retour : les intérêts et l’assurance du
            crédit, la taxe foncière, les charges de copropriété, l’assurance habitation et l’entretien. Le
            calculateur les additionne. Le capital remboursé, lui, n’est pas une dépense : il reste acquis, sous forme
            de patrimoine. C’est précisément ce capital qu’un 50/50 de la mensualité fait payer à l’autre.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Le plancher : partager les coûts</h3>
          <p>
            Le plancher est la part de ces coûts payée par la personne qui emménage. En dessous, la personne
            propriétaire finance une partie du logement de l’autre.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Le plafond : le prix du marché</h3>
          <p>
            Le plafond est sa part du loyer que demanderait un bailleur pour ce même logement. Au-dessus, mieux
            vaudrait le louer ensemble.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Entre les deux : le curseur</h3>
          <p>
            L’écart entre plancher et plafond correspond à ce que gagnerait la personne propriétaire en louant à
            quelqu’un d’autre. Le curseur décide comment vous le partagez. Au milieu, chaque partenaire en garde la
            moitié : les coûts sont couverts, avec un petit gain d’un côté et une économie de l’autre par rapport à
            une location.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Quand posséder coûte plus cher que louer</h3>
          <p>
            Les premières années d’un crédit, les coûts dépassent parfois le loyer de marché. La participation est
            alors plafonnée au loyer de marché : la personne propriétaire garde la plus-value éventuelle du bien, elle
            assume donc aussi ce surcoût.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Ce qui se partage à part</h3>
          <p>
            Énergie, internet, courses : ces dépenses existent que l’on soit propriétaire ou locataire. Partagez-les à
            côté, à parts égales ou selon vos revenus.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>À revoir chaque année</h3>
          <p>
            Les intérêts baissent à mesure que le crédit se rembourse, et la participation équitable baisse avec eux.
            Le graphique montre cette évolution à euros constants : en pratique, réévaluez aussi le loyer de marché et
            les charges.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>L’option « rendement de l’apport »</h3>
          <p>
            L’argent placé dans le bien pourrait rapporter ailleurs. L’option ajoute ce manque à gagner aux coûts,
            comme le font les économistes. Elle est désactivée par défaut, car la personne propriétaire garde de toute
            façon la plus-value du bien.
          </p>
        </ExplanationsBlock>
      </ExplanationsArticle>

      <ExplanationsArticle aria-labelledby="juridique-titre">
        <ExplanationsTitle id="juridique-titre">À savoir avant de formaliser</ExplanationsTitle>
        <ExplanationsLede>
          Quelques repères pour la France. Ils sont généraux et ne remplacent pas l’avis d’un notaire.
        </ExplanationsLede>

        <ExplanationsBlock>
          <h3>Un loyer entre concubins n’est pas anodin</h3>
          <p>
            Un vrai loyer suppose un bail conforme à la loi du 6 juillet 1989, d’au moins trois ans pour un logement
            vide, et se déclare en revenus fonciers. La personne qui paie devient locataire : elle peut rester
            jusqu’au terme du bail, même après une séparation.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Pacsés ou mariés, c’est différent</h3>
          <p>Vous formez un seul foyer fiscal : un loyer versé entre vous n’a pas d’effet fiscal.</p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Beaucoup de couples passent par les dépenses du foyer</h3>
          <p>
            Plutôt qu’un loyer, la personne qui emménage prend en charge davantage de courses ou de factures, à
            hauteur du montant convenu.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Payer ne rend pas copropriétaire</h3>
          <p>
            Ni un loyer ni une participation ne donnent de droit sur le logement. Pour en détenir une part, il faut
            passer chez le notaire : achat en indivision ou rachat de parts.
          </p>
        </ExplanationsBlock>

        <ExplanationsBlock>
          <h3>Écrivez votre accord</h3>
          <p>Une page datée et signée suffit : le montant, ce qu’il couvre, et la date à laquelle vous le réviserez.</p>
        </ExplanationsBlock>
      </ExplanationsArticle>
    </ExplanationsStyled>
  );
}
