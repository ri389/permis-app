# Le code de Grâce (permis-app)

Appli mobile de révision du code de la route (Bénin) pour une élève d'auto-école.
React Native + Expo SDK 58, TypeScript, Expo Router. Voir aussi AGENTS.md (règles Expo).

## Fonctionnalités V1
- Révision des panneaux en QCM (4 propositions, pièges de la même famille)
- Révision espacée Leitner : `src/lib/srs.ts` (boîtes 1 à 5, maîtrisé à partir de la boîte 4)
- Suivi de progression local (AsyncStorage) : `src/lib/progress.tsx`
- Données : `src/data/panneaux.ts` (dessin SVG via `forme` + `elements`, ou `image: require(...)`)
- Règles du code en QCM : `src/data/questions.ts` (ids `q-…`, thèmes dans `themes.ts`, illustrations dans `components/scene.tsx`). Panneaux et questions sont réunis dans `src/data/items.ts` pour la révision

## Conventions
- Interface et code (noms de variables, commentaires) en français
- Couleurs et rayons : `src/constants/ui.ts`
- Vérifier avant de conclure : `npx tsc --noEmit` et `npx expo lint`

## Git
- Après chaque modification : commit puis push
- Aucune mention de Claude dans les commits (pas de Co-Authored-By, pas de « Generated with Claude Code », pas de lien)

## Build
- APK de test : `npx eas-cli@latest build -p android --profile preview`
- Mise à jour JS sans nouvel APK : `npx eas-cli@latest update --channel preview -m "…"`
