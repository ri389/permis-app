import { CATEGORIES } from './categories';
import { PANNEAUX } from './panneaux';
import { QUESTIONS } from './questions';
import { THEMES } from './themes';
import type { Categorie, Panneau, Question, Theme } from './types';

/** Tout ce qui se révise : un panneau à reconnaître ou une question de règle. */
export type Item =
  | { type: 'panneau'; id: string; famille: Categorie; panneau: Panneau }
  | { type: 'question'; id: string; famille: Theme; question: Question };

/** Famille de révision : famille de panneaux ou thème de règles. */
export type Famille = Categorie | Theme;

export const ITEMS: Item[] = [
  ...PANNEAUX.map((p): Item => ({ type: 'panneau', id: p.id, famille: p.categorie, panneau: p })),
  ...QUESTIONS.map((q): Item => ({ type: 'question', id: q.id, famille: q.theme, question: q })),
];

export function trouverItem(id: string) {
  return ITEMS.find((i) => i.id === id);
}

/** Libellé court d'un élément (nom du panneau ou énoncé de la question). */
export function titreItem(item: Item) {
  return item.type === 'panneau' ? item.panneau.nom : item.question.enonce;
}

export function nomFamille(id: Famille) {
  return CATEGORIES.find((c) => c.id === id)?.nom ?? THEMES.find((t) => t.id === id)?.nom ?? id;
}

/** Route de la fiche détaillée d'un élément. */
export function lienFiche(item: Item) {
  return item.type === 'panneau'
    ? ({ pathname: '/panneau/[id]', params: { id: item.id } } as const)
    : ({ pathname: '/question/[id]', params: { id: item.id } } as const);
}
