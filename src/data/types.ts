export type Categorie =
  | 'danger'
  | 'intersection'
  | 'interdiction'
  | 'fin'
  | 'obligation'
  | 'indication';

export type Forme =
  | 'triangle'
  | 'triangle-inverse'
  | 'cercle-interdiction'
  | 'cercle-rouge'
  | 'cercle-bleu-bord-rouge'
  | 'cercle-obligation'
  | 'cercle-fin'
  | 'octogone'
  | 'losange'
  | 'carre-bleu';

/** Éléments dessinés à l'intérieur du panneau (repère 100 x 100). */
export type Element =
  | { t: 'path'; d: string; fill?: string; stroke?: string; sw?: number; cap?: 'round' | 'butt' | 'square' }
  | { t: 'circle'; cx: number; cy: number; r: number; fill?: string; stroke?: string; sw?: number }
  | { t: 'rect'; x: number; y: number; w: number; h: number; rx?: number; fill: string }
  | { t: 'polygon'; points: string; fill: string }
  | { t: 'text'; x: number; y: number; value: string; size: number; fill: string; weight?: '400' | '700' | '900' };

export type Panneau = {
  id: string;
  nom: string;
  categorie: Categorie;
  /** Ce que le panneau signifie, en une ou deux phrases. */
  signification: string;
  /** Astuce ou piège à retenir pour l'examen. */
  aRetenir?: string;
  /** Dessin vectoriel du panneau… */
  forme?: Forme;
  elements?: Element[];
  /** …ou photo tirée du support de l'auto-école : require('@/assets/panneaux/xxx.png') */
  image?: number;
};

/** Thèmes des règles du code (hors panneaux). */
export type Theme =
  | 'priorites'
  | 'feux-agents'
  | 'marquages'
  | 'circulation'
  | 'stationnement'
  | 'conducteur'
  | 'papiers'
  | 'securite';

/** Illustrations dessinées pour les questions (voir components/scene.tsx). */
export type Scene =
  | 'feu-rouge'
  | 'feu-orange'
  | 'feu-vert'
  | 'feu-orange-clignotant'
  | 'ligne-continue'
  | 'ligne-discontinue'
  | 'ligne-mixte'
  | 'carrefour-droite'
  | 'agent-bras-leve'
  | 'agent-bras-tendus';

/** Question de règle du code, en QCM. */
export type Question = {
  id: string;
  theme: Theme;
  enonce: string;
  reponse: string;
  /** Mauvaises propositions (3 de préférence). */
  pieges: string[];
  explication: string;
  aRetenir?: string;
  /** Panneau à afficher avec la question (id de PANNEAUX). */
  panneau?: string;
  scene?: Scene;
  /** Règle issue du nouveau Code de la route béninois (loi n° 2026-18). */
  nouveauCode?: boolean;
};
