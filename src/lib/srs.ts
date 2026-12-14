/**
 * Révision espacée façon « boîtes de Leitner ».
 * Bonne réponse : la carte monte d'une boîte et revient plus tard.
 * Mauvaise réponse : retour en boîte 1, à revoir dès aujourd'hui.
 */

export const BOITE_MAX = 5;
/** Délai (en jours) avant de revoir une carte, selon sa boîte (index = boîte). */
export const INTERVALLES_JOURS = [0, 0, 1, 3, 7, 15];
export const BOITE_MAITRISE = 4;

export type EtatCarte = {
  boite: number;
  /** Timestamp (ms) à partir duquel la carte est à revoir. */
  prochaine: number;
  reussites: number;
  echecs: number;
  derniere: number;
};

const JOUR = 24 * 60 * 60 * 1000;

export function debutJour(ts: number) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function cleJour(ts: number) {
  const d = new Date(ts);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const jj = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${jj}`;
}

export function repondre(etat: EtatCarte | undefined, correct: boolean, maintenant = Date.now()): EtatCarte {
  const base: EtatCarte = etat ?? { boite: 1, prochaine: maintenant, reussites: 0, echecs: 0, derniere: 0 };
  // Une nouvelle carte réussie du premier coup saute directement en boîte 2.
  const boite = correct ? Math.min(BOITE_MAX, (etat ? base.boite : 1) + 1) : 1;
  return {
    boite,
    prochaine: correct ? debutJour(maintenant) + INTERVALLES_JOURS[boite] * JOUR : maintenant,
    reussites: base.reussites + (correct ? 1 : 0),
    echecs: base.echecs + (correct ? 0 : 1),
    derniere: maintenant,
  };
}

export function estDue(etat: EtatCarte | undefined, maintenant = Date.now()) {
  return !!etat && etat.prochaine <= maintenant;
}

export function estMaitrisee(etat: EtatCarte | undefined) {
  return !!etat && etat.boite >= BOITE_MAITRISE;
}

/** Mélange de Fisher-Yates (copie). */
export function melanger<T>(liste: T[]): T[] {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}
