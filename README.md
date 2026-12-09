# Loyer équitable

Calculateur web pour fixer la participation au logement quand l'un des deux partenaires est propriétaire :
ni 50/50 de la mensualité, qui fait financer le bien par l'autre, ni logement gratuit.

## La méthode

1. **Coûts irrécupérables** : ce que la personne propriétaire paie sans rien récupérer. Intérêts et assurance du
   crédit, taxe foncière, charges de copropriété, assurance habitation, provision d'entretien et, en option, le
   rendement perdu sur l'argent immobilisé dans le bien. Le capital remboursé n'en fait pas partie : c'est de
   l'épargne qui reste à la personne propriétaire.
2. **Plancher** : part du partenaire × coûts irrécupérables. En dessous, la personne propriétaire paie une partie
   du logement de l'autre.
3. **Plafond** : part du partenaire × loyer de marché du logement. Au-dessus, le partenaire paierait plus qu'en
   louant ce même logement.
4. **Participation suggérée** : un point entre les deux, réglé par un curseur. Au milieu (par défaut), l'écart
   est partagé à parts égales.
5. **Plafonnement** : si posséder coûte plus cher que louer (plancher au-dessus du plafond), la participation
   s'arrête au loyer de marché. La personne propriétaire garde la plus-value éventuelle et assume le surcoût.

La part du partenaire vaut 50 %, le prorata des revenus nets ou un pourcentage libre. Le calcul porte sur les
12 prochains mois, puis il est projeté année par année jusqu'à deux ans après la fin du crédit, à euros
constants.

**Au final, chaque mois**, la page montre ce que paie chacun. Les dépenses du logement (mensualité, assurance
emprunteur, taxe foncière, copropriété, assurance habitation et provision d'entretien) moins la participation
donnent la part de la personne propriétaire. Elle inclut le capital remboursé, qui lui reste : le coût réel s'en
déduit. Avec l'exemple, Sam paie 523 € et Alex 905 €, dont 485 € de capital, soit un coût réel de 420 €.

L'interface compare aussi le résultat au partage de toutes les dépenses à 50/50, en chiffrant le capital que le
partenaire financerait sur cinq ans.

## Démarrer

```bash
pnpm install
pnpm dev               # serveur de développement
pnpm test              # tests du moteur de calcul (Vitest)
pnpm exec tsc --noEmit # vérification des types
pnpm build             # vérification des types + build de production
```

## Organisation

```text
src/
├── domain/            # moteur de calcul, sans React : prêt, participation, bornes, état dans l'adresse, résumé
├── hooks/             # useCalculator (état synchronisé avec l'adresse), mesures du DOM
├── components/
│   ├── atoms/         # champs, bouton, interrupteur, choix segmenté, sélecteur de mois
│   ├── molecules/     # fourchette, tableau des coûts, comparaison, graphique, partage, bandeau mobile
│   ├── organisms/     # introduction, formulaire, résultat, détail, explications, pied de page
│   └── layouts/       # mise en page en deux colonnes
├── pages/             # CalculatorPage
├── styles/            # tokens, thème, styles globaux (clair et sombre)
└── utils/             # formatage à la française, prénoms, lecture des nombres saisis
```

## Confidentialité

Tout se calcule dans le navigateur. Les polices sont auto-hébergées (Spectral et Atkinson Hyperlegible Next, via
Fontsource) : la page ne contacte aucun service tiers. Les chiffres sont gardés dans le fragment de l'adresse
(`#…`), qui n'est jamais envoyé au serveur ; « Copier le lien » permet de les partager.

## Limites

- Prêt amortissable à taux fixe et mensualités constantes : pas de remboursement anticipé, de prêt à paliers ni
  de taux variable.
- Projection à euros constants : loyer, charges et valeur du bien ne sont pas indexés.
- Le loyer de marché est à estimer soi-même, à partir d'annonces comparables.
- Les repères juridiques sont généraux (droit français) et ne remplacent pas l'avis d'un notaire.

## Sources

- Méthode des coûts irrécupérables : [« A renter is in love with a homeowner », Money IRL](https://rjwthree.substack.com/i/154970212/the-costs-of-owning-a-home)
- Repères juridiques : [Meilleurtaux](https://www.meilleurtaux.com/credit-immobilier/le-guide-de-l-investissement-locatif/payer-loyer-conjoint-proprietaire.html),
  [SeLoger](https://edito.seloger.com/conseils-d-experts/reglementations/habiter-chez-conjoint-proprietaire-avantages-obligations)
- Outil voisin : [WeZioo](https://www.wezioo.com/fr/outils/loyer-partenaire-proprietaire), qui donne la part des
  charges hors crédit et la part du loyer de marché, sans les intérêts d'emprunt.

## Licence

[MIT](./LICENSE) : libre de réutiliser, modifier et redistribuer ce code, y compris à des fins commerciales,
en conservant la mention de copyright.
