# AGENTS.md

Instructions pour les agents IA (Claude Code, GitHub Copilot, Codex…) qui travaillent sur Loyer équitable.

## Projet

Calculateur de participation au logement quand l'un des deux partenaires est propriétaire. La méthode est
décrite dans le [README](./README.md) : plancher (part des coûts irrécupérables), plafond (part du loyer de
marché), curseur entre les deux, plafonnement quand posséder coûte plus cher que louer.

- Une seule page, sans authentification ni serveur : l'état vit dans le fragment de l'adresse.
- L'interface et la documentation sont en français ; le code (identifiants) est en anglais.

## Stack

- React 19, TypeScript 6, Vite 8
- styled-components 6 (thème typé dans `src/styled.d.ts`, couleurs en variables CSS pour le mode sombre)
- Vitest pour le moteur de calcul
- Polices auto-hébergées via Fontsource
- **pnpm** comme gestionnaire de paquets

## Commandes

```bash
pnpm install
pnpm dev               # serveur de dev
pnpm test              # tests (obligatoire après tout changement dans src/domain ou src/utils)
pnpm exec tsc --noEmit # vérification des types (obligatoire avant chaque commit)
pnpm build             # tsc + build Vite
```

Après un changement visuel, vérifie le rendu dans `pnpm dev` en clair, en sombre et en largeur mobile, ainsi que
l'absence de warning React dans la console.

## Architecture

```text
src/
├── domain/                # logique métier pure, testée : aucun import React ni DOM
├── hooks/                 # useCalculator, useElementWidth, useInView
├── components/atoms/      # briques UI simples
├── components/molecules/  # compositions d'atoms
├── components/organisms/  # blocs de page
├── components/layouts/    # structures de page
├── pages/                 # écrans complets
├── styles/                # tokens.ts, theme.ts, GlobalStyle.tsx
└── utils/                 # fonctions pures partagées, exportées par utils/index.ts
```

Chaque composant est un dossier `Component/` qui contient `Component.tsx`, `Component.styles.ts`,
`Component.types.ts` (si le composant a des props) et `index.ts`, plus `utils/Component.ts` si besoin. Les
styled-components sont préfixés par le composant (`RangeGaugeStyled`, `RangeGaugeMarker`). Un import vers un
autre composant passe toujours par son `index.ts`.

## Règles métier à préserver

- Le capital remboursé n'est jamais compté dans les coûts irrécupérables.
- La participation ne dépasse jamais la part du loyer de marché (test d'invariant dans `contribution.test.ts`).
- Les montants affichés dérivés (gain, économie, part de chacun dans `src/domain/split.ts`) se calculent sur les
  montants arrondis, pour que les chiffres affichés s'additionnent : participation + part du propriétaire = total.
- Le rendement de l'apport est un manque à gagner, pas une dépense : il entre dans le plancher, jamais dans la
  répartition « Au final ».
- Changer le format de l'adresse impose d'incrémenter `STATE_VERSION` dans `src/domain/urlState.ts`.

## Rédaction

- Écriture épicène : pas d'accord genré pour les deux partenaires (« la personne propriétaire », prénoms,
  tournures neutres).
- Phrases courtes, voix active, casse de phrase. Pas de libellés en capitales.
- Les repères juridiques restent factuels, sourcés, et renvoient vers un notaire.
