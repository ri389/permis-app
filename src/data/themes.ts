import type { Theme } from './types';

export const THEMES: { id: Theme; nom: string; description: string; couleur: string; emoji: string }[] = [
  { id: 'priorites', nom: 'Priorités', description: 'Qui passe en premier aux intersections', couleur: '#E0A100', emoji: '🔀' },
  { id: 'feux-agents', nom: 'Feux et agents', description: 'Feux tricolores et gestes des agents', couleur: '#1E9E4A', emoji: '🚦' },
  { id: 'marquages', nom: 'Marquages au sol', description: 'Lignes et marques sur la chaussée', couleur: '#5C5F66', emoji: '〰️' },
  { id: 'circulation', nom: 'Circulation', description: 'Vitesse, dépassement, croisement', couleur: '#1F5AA6', emoji: '🚗' },
  { id: 'stationnement', nom: 'Arrêt et stationnement', description: 'Où s’arrêter, où se garer', couleur: '#2F7DD1', emoji: '🅿️' },
  { id: 'conducteur', nom: 'Le conducteur', description: 'Alcool, téléphone, ceinture, casque', couleur: '#B3261E', emoji: '🧍' },
  { id: 'papiers', nom: 'Papiers et sanctions', description: 'Permis, assurance, délits', couleur: '#7A5B00', emoji: '📄' },
  { id: 'securite', nom: 'Sécurité et accident', description: 'Réagir en cas d’accident, entretien', couleur: '#C62F24', emoji: '🩹' },
];

export function trouverTheme(id: Theme) {
  return THEMES.find((t) => t.id === id);
}
