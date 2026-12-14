import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { ITEMS, type Famille, type Item } from '@/data/items';
import { useMaintenant } from '@/lib/maintenant';
import { cleJour, estDue, melanger, repondre, type EtatCarte } from '@/lib/srs';

const CLE = 'permis:progres:v1';
const TAILLE_SESSION = 15;
export const NOUVELLES_PAR_SESSION = 8;

type Historique = Record<string, { revisions: number; bonnes: number }>;

type Donnees = {
  cartes: Record<string, EtatCarte>;
  historique: Historique;
};

type ContexteProgres = {
  pret: boolean;
  cartes: Record<string, EtatCarte>;
  historique: Historique;
  enregistrer: (id: string, correct: boolean) => void;
  construireSession: (options?: { famille?: Famille; faibles?: boolean }) => Item[];
  nbDues: number;
  nbNouvelles: number;
  serie: number;
  /** Heure de référence (ms) pour les calculs liés au jour courant. */
  maintenant: number;
  reinitialiser: () => void;
};

const Contexte = createContext<ContexteProgres | null>(null);

function calculerSerie(historique: Historique, maintenant: number) {
  const JOUR = 24 * 60 * 60 * 1000;
  let jour = maintenant;
  // La série reste valable si on n'a pas encore révisé aujourd'hui.
  if (!historique[cleJour(jour)]?.revisions) jour -= JOUR;
  let serie = 0;
  while (historique[cleJour(jour)]?.revisions) {
    serie++;
    jour -= JOUR;
  }
  return serie;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [donnees, setDonnees] = useState<Donnees>({ cartes: {}, historique: {} });
  const [pret, setPret] = useState(false);
  const { maintenant, rafraichir } = useMaintenant();

  useEffect(() => {
    AsyncStorage.getItem(CLE)
      .then((brut) => {
        if (brut) setDonnees(JSON.parse(brut) as Donnees);
      })
      .catch(() => {})
      .finally(() => setPret(true));
  }, []);

  useEffect(() => {
    if (pret) AsyncStorage.setItem(CLE, JSON.stringify(donnees)).catch(() => {});
  }, [donnees, pret]);

  const enregistrer = useCallback(
    (id: string, correct: boolean) => {
      // Une carte ratée est due tout de suite : on recale l'heure de référence.
      rafraichir();
      setDonnees((d) => {
        const jour = cleJour(Date.now());
        const h = d.historique[jour] ?? { revisions: 0, bonnes: 0 };
        return {
          cartes: { ...d.cartes, [id]: repondre(d.cartes[id], correct) },
          historique: { ...d.historique, [jour]: { revisions: h.revisions + 1, bonnes: h.bonnes + (correct ? 1 : 0) } },
        };
      });
    },
    [rafraichir],
  );

  const construireSession = useCallback(
    (options?: { famille?: Famille; faibles?: boolean }) => {
      const { cartes } = donnees;
      let pool = ITEMS;
      if (options?.famille) pool = pool.filter((p) => p.famille === options.famille);

      if (options?.faibles) {
        return pool
          .filter((p) => cartes[p.id]?.echecs)
          .sort((a, b) => tauxEchec(cartes[b.id]) - tauxEchec(cartes[a.id]))
          .slice(0, TAILLE_SESSION);
      }
      if (options?.famille) return melanger(pool);

      const dues = melanger(pool.filter((p) => estDue(cartes[p.id], Date.now()))).sort(
        (a, b) => cartes[a.id].boite - cartes[b.id].boite,
      );
      const nouvelles = alterner(
        pool.filter((p) => !cartes[p.id] && p.type === 'panneau'),
        pool.filter((p) => !cartes[p.id] && p.type === 'question'),
      );
      const place = Math.max(0, Math.min(NOUVELLES_PAR_SESSION, TAILLE_SESSION - dues.length));
      return melanger([...dues.slice(0, TAILLE_SESSION), ...nouvelles.slice(0, place)]);
    },
    [donnees],
  );

  const valeur = useMemo<ContexteProgres>(() => {
    return {
      pret,
      cartes: donnees.cartes,
      historique: donnees.historique,
      enregistrer,
      construireSession,
      nbDues: ITEMS.filter((p) => estDue(donnees.cartes[p.id], maintenant)).length,
      nbNouvelles: ITEMS.filter((p) => !donnees.cartes[p.id]).length,
      serie: calculerSerie(donnees.historique, maintenant),
      maintenant,
      reinitialiser: () => setDonnees({ cartes: {}, historique: {} }),
    };
  }, [donnees, pret, enregistrer, construireSession, maintenant]);

  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}

/** Mélange deux listes en alternant leurs éléments : panneaux et règles arrivent ensemble. */
function alterner<T>(a: T[], b: T[]): T[] {
  const resultat: T[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (i < a.length) resultat.push(a[i]);
    if (i < b.length) resultat.push(b[i]);
  }
  return resultat;
}

export function tauxEchec(etat?: EtatCarte) {
  if (!etat) return 0;
  const total = etat.reussites + etat.echecs;
  return total ? etat.echecs / total : 0;
}

export function useProgres() {
  const ctx = useContext(Contexte);
  if (!ctx) throw new Error('useProgres doit être utilisé dans <ProgressProvider>');
  return ctx;
}
