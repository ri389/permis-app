import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';

/**
 * Heure courante, stable pendant le rendu (exigé par le React Compiler).
 * Se met à jour chaque minute et quand l'appli revient au premier plan,
 * pour que les panneaux à réviser changent bien au passage à minuit.
 */
export function useMaintenant() {
  const [maintenant, setMaintenant] = useState(() => Date.now());
  const rafraichir = useCallback(() => setMaintenant(Date.now()), []);

  useEffect(() => {
    const abonnement = AppState.addEventListener('change', (etat) => {
      if (etat === 'active') rafraichir();
    });
    const minuteur = setInterval(rafraichir, 60_000);
    return () => {
      abonnement.remove();
      clearInterval(minuteur);
    };
  }, [rafraichir]);

  return { maintenant, rafraichir };
}
