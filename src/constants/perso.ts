/** Personnalisation : l'appli est faite pour Grâce. */

export const PRENOM = 'Grâce';

export const SURNOMS = ['ma chérie', 'ma belle', 'mon cœur', 'ma championne'];

/** Petits mots d'encouragement affichés sous le bonjour (un par jour). */
const MOTS_DU_JOUR = [
  'Quelques minutes par jour et le code sera à toi.',
  'Je crois en toi, tu vas l’avoir ce permis !',
  'Chaque panneau appris est un pas de plus vers le volant.',
  'Doucement mais sûrement, tu progresses chaque jour.',
  'Prends ton temps, tu fais du super travail.',
  'Tu es plus forte que tous ces panneaux réunis.',
  'Encore un peu de révision et bientôt c’est toi qui conduis.',
];

const JOUR = 24 * 60 * 60 * 1000;

/** Indice stable sur toute la journée, pour ne pas changer de message à chaque affichage. */
function indiceDuJour(maintenant: number) {
  return Math.floor((maintenant - new Date(maintenant).getTimezoneOffset() * 60 * 1000) / JOUR);
}

export function surnomDuJour(maintenant: number) {
  return SURNOMS[indiceDuJour(maintenant) % SURNOMS.length];
}

export function motDuJour(maintenant: number) {
  return MOTS_DU_JOUR[indiceDuJour(maintenant) % MOTS_DU_JOUR.length];
}

export function salutation(maintenant: number) {
  const heure = new Date(maintenant).getHours();
  return heure < 18 ? `Bonjour ${PRENOM}` : `Bonsoir ${PRENOM}`;
}

/** Surnom qui varie d'une question à l'autre. */
export function surnom(n: number) {
  return SURNOMS[Math.abs(n) % SURNOMS.length];
}
