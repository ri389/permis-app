# Le code de Grâce : révision des panneaux du code de la route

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
- **Règles** : le cours des règles du code (priorités, feux, marquages, vitesse, alcool, papiers, accident…), avec la bonne réponse et l'explication.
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

> Les 53 panneaux fournis sont des exemples basés sur les panneaux standards (convention de Vienne). Vérifier chaque libellé avec le support de l'auto-école.

## Ajouter des questions sur les règles

Tout se passe dans `src/data/questions.ts` :

```ts
{
  id: 'q-mon-id',              // toujours préfixé par « q- »
  theme: 'circulation',        // voir src/data/themes.ts
  enonce: 'La question ?',
  reponse: 'La bonne réponse',
  pieges: ['Fausse 1', 'Fausse 2', 'Fausse 3'],
  explication: 'Pourquoi.',
  aRetenir: 'Astuce facultative.',
  panneau: 'stop',             // facultatif : affiche un panneau
  scene: 'feu-rouge',          // facultatif : illustration de src/components/scene.tsx
  nouveauCode: true,           // règle du nouveau code béninois (loi n° 2026-18)
},
```

Les règles marquées « Nouveau code 2026 » viennent de la presse béninoise (SRTB, Banouto, lamétéo.info) sur la loi n° 2026-18. Les chiffres de vitesse et le montant des amendes sont à confirmer avec l'auto-école et le texte publié au Journal officiel. Les vitesses hors agglomération (90 km/h la première année de permis, 110 km/h ensuite) viennent de l'auto-école.

## Structure

```
src/
  app/                 écrans (Expo Router)
    (tabs)/            Accueil, Panneaux, Progrès
    revision.tsx       session de QCM
    panneau/[id].tsx   fiche d'un panneau
  components/sign-icon.tsx   rendu SVG ou image d'un panneau
  data/                panneaux, questions, familles et thèmes (items.ts les réunit)
  lib/srs.ts           algorithme de révision espacée
  lib/progress.tsx     état global + persistance
```

## Pistes pour la suite

- Questions de mise en situation (priorités, croisements) façon examen, chronométrées
- Rappel quotidien (expo-notifications)

## Générer l'APK et l'envoyer

### Option recommandée : GitHub Actions

Onglet **Actions → APK Android → Run workflow** (`.github/workflows/apk.yml`). L'APK est dans les artefacts du run. Pas besoin d'Android Studio ni de build EAS.

### Option A : EAS Build (dans le cloud, sans Android Studio)

```bash
npx eas-cli@latest login            # compte gratuit sur expo.dev
npx eas-cli@latest build:configure  # relie le projet à ton compte (une seule fois)
npx eas-cli@latest build -p android --profile preview
```

À la fin, EAS donne un lien et un QR code vers le fichier `.apk`. Envoie ce lien (ou le fichier) par WhatsApp.
Sur son téléphone : ouvrir l'APK et autoriser « Installer des applis inconnues » pour WhatsApp ou le navigateur.

### Option B : build local (Android Studio + JDK 17 installés)

```bash
npx expo prebuild -p android
cd android && ./gradlew assembleRelease
# APK : android/app/build/outputs/apk/release/app-release.apk
```

### Après une modification

- **Changement de code JS seulement** (textes, panneaux, écrans) : publier une mise à jour à distance, sans renvoyer d'APK
  - depuis GitHub : onglet **Actions → Mise à jour (sans APK) → Run workflow** (`.github/workflows/update.yml`) ;
  - ou en local : `npx eas-cli@latest update --channel preview --platform android -m "Nouveaux panneaux"`.
  L'appli télécharge la mise à jour au prochain lancement (elle s'applique au redémarrage).
- **Nouvelle dépendance native, icône, nom ou permissions** : incrémenter `version` (les mises à jour ne visent que les APK de la même `version`, via `runtimeVersion`) et `android.versionCode` dans `app.json`, refaire le build et renvoyer l'APK. Il s'installe par-dessus l'ancien, sans perte de progression.
