# Mon Code : révision des panneaux du code de la route

Petite appli React Native (Expo SDK 58) pour réviser les panneaux du code de la route en QCM, avec révision espacée et suivi de progression.

## Lancer

```bash
npm install
npx expo start
```

Scanner le QR code avec **Expo Go** sur le téléphone (même réseau Wi-Fi).

## Fonctionnement

- **Accueil** : nombre de panneaux à réviser aujourd'hui, série de jours, révision par famille.
- **Révision** : « Que signifie ce panneau ? », 4 propositions (pièges pris dans la même famille), puis explication + astuce. Un panneau raté revient en fin de session.
- **Panneaux** : catalogue par famille, avec une fiche détaillée par panneau.
- **Progrès** : % de maîtrise, activité des 7 derniers jours, progression par famille, points faibles.

### Révision espacée (boîtes de Leitner) : `src/lib/srs.ts`

| Boîte | Revient après |
|-------|---------------|
| 1 | aujourd'hui (après une erreur) |
| 2 | 1 jour |
| 3 | 3 jours |
| 4 | 7 jours (considéré « maîtrisé ») |
| 5 | 15 jours |

Bonne réponse : la carte monte d'une boîte. Erreur : elle retourne en boîte 1.
Chaque session mélange les cartes dues et jusqu'à 8 nouvelles (15 au maximum).
Tout est stocké en local (AsyncStorage), sans compte ni serveur.

## Ajouter des panneaux

Tout se passe dans `src/data/panneaux.ts`. Deux façons de faire :

**1. Avec une photo du support de l'auto-école** (le plus simple) :

```ts
{
  id: 'passage-pietons',
  nom: 'Passage pour piétons',
  categorie: 'danger',
  signification: '…',
  aRetenir: '…',
  image: require('@/assets/panneaux/passage-pietons.png'),
},
```

**2. En dessin vectoriel** : choisir une `forme` (`triangle`, `cercle-interdiction`, `carre-bleu`…) et ajouter des `elements` (path, circle, rect, polygon, text) dans un repère 100 × 100. Voir les exemples existants.

Familles disponibles : `danger`, `intersection`, `interdiction`, `fin`, `obligation`, `indication` (`src/data/categories.ts`).

> Les 26 panneaux fournis sont des exemples basés sur les panneaux standards (convention de Vienne). Vérifier chaque libellé avec le support de l'auto-école.

## Structure

```
src/
  app/                 écrans (Expo Router)
    (tabs)/            Accueil, Panneaux, Progrès
    revision.tsx       session de QCM
    panneau/[id].tsx   fiche d'un panneau
  components/sign-icon.tsx   rendu SVG ou image d'un panneau
  data/                panneaux et familles
  lib/srs.ts           algorithme de révision espacée
  lib/progress.tsx     état global + persistance
```

## Pistes pour la suite

- Questions de mise en situation (priorités, croisements) façon examen, chronométrées
- Rappel quotidien (expo-notifications)
- Build APK pour l'installer sans Expo Go : `npx eas-cli@latest build -p android --profile preview`
