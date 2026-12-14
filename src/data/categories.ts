import type { Categorie } from './types';

export const CATEGORIES: { id: Categorie; nom: string; description: string; couleur: string }[] = [
  { id: 'danger', nom: 'Danger', description: 'Triangles à bord rouge : un danger approche', couleur: '#D52B1E' },
  { id: 'intersection', nom: 'Priorité', description: 'Intersections et règles de priorité', couleur: '#E0A100' },
  { id: 'interdiction', nom: 'Interdiction', description: 'Cercles à bord rouge : ce qui est interdit', couleur: '#B3261E' },
  { id: 'fin', nom: "Fin d'interdiction", description: 'Barrés de noir : la règle s’arrête', couleur: '#5C5F66' },
  { id: 'obligation', nom: 'Obligation', description: 'Cercles bleus : ce qu’il faut faire', couleur: '#1F5AA6' },
  { id: 'indication', nom: 'Indication', description: 'Carrés bleus : informations utiles', couleur: '#2F7DD1' },
];

export function nomCategorie(id: Categorie) {
  return CATEGORIES.find((c) => c.id === id)?.nom ?? id;
}
