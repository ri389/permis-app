import type { Panneau } from './types';

/*
 * Panneaux d'exemple (convention de Vienne, utilisés au Bénin comme dans la
 * sous-région). Vérifie chaque libellé avec le support de l'auto-école et
 * ajoute les autres panneaux au même format.
 *
 * Pour utiliser une photo du support au lieu du dessin :
 *   { id: 'xxx', nom: '…', categorie: 'danger', signification: '…',
 *     image: require('@/assets/panneaux/xxx.png') }
 */

const NOIR = '#1A1A1A';
const ROUGE = '#D52B1E';
const BLANC = '#FFFFFF';

export const PANNEAUX: Panneau[] = [
  // ───────── Danger ─────────
  {
    id: 'danger-autre',
    nom: 'Autres dangers',
    categorie: 'danger',
    forme: 'triangle',
    elements: [
      { t: 'path', d: 'M50 38 L50 64', stroke: NOIR, sw: 8, cap: 'round' },
      { t: 'circle', cx: 50, cy: 76, r: 4.5, fill: NOIR },
    ],
    signification: 'Signale un danger qui n’a pas de panneau spécifique. Un panonceau peut préciser sa nature.',
    aRetenir: 'Triangle = danger : on ralentit et on redouble d’attention.',
  },
  {
    id: 'virage-droite',
    nom: 'Virage à droite',
    categorie: 'danger',
    forme: 'triangle',
    elements: [{ t: 'path', d: 'M42 82 L42 63 Q42 44 62 41', stroke: NOIR, sw: 8 }],
    signification: 'Annonce un virage dangereux vers la droite.',
    aRetenir: 'Le sens de la courbe indique le sens du virage. Ralentir avant d’y entrer, pas pendant.',
  },
  {
    id: 'virage-gauche',
    nom: 'Virage à gauche',
    categorie: 'danger',
    forme: 'triangle',
    elements: [{ t: 'path', d: 'M58 82 L58 63 Q58 44 38 41', stroke: NOIR, sw: 8 }],
    signification: 'Annonce un virage dangereux vers la gauche.',
  },
  {
    id: 'dos-ane',
    nom: 'Cassis ou dos-d’âne',
    categorie: 'danger',
    forme: 'triangle',
    elements: [{ t: 'path', d: 'M20 78 L33 78 Q50 50 67 78 L80 78', stroke: NOIR, sw: 6 }],
    signification: 'Signale une bosse ou un ralentisseur sur la chaussée.',
    aRetenir: 'Ralentir fortement pour ne pas abîmer le véhicule ni perdre le contrôle.',
  },
  {
    id: 'chaussee-retrecie',
    nom: 'Chaussée rétrécie',
    categorie: 'danger',
    forme: 'triangle',
    elements: [
      { t: 'path', d: 'M37 40 L37 52 L44 64 L44 82', stroke: NOIR, sw: 5 },
      { t: 'path', d: 'M63 40 L63 52 L56 64 L56 82', stroke: NOIR, sw: 5 },
    ],
    signification: 'La route devient plus étroite des deux côtés.',
    aRetenir: 'Ralentir et serrer à droite ; attention au croisement avec les véhicules d’en face.',
  },
  {
    id: 'feux',
    nom: 'Feux tricolores',
    categorie: 'danger',
    forme: 'triangle',
    elements: [
      { t: 'circle', cx: 50, cy: 46, r: 6, fill: ROUGE, stroke: NOIR, sw: 1.5 },
      { t: 'circle', cx: 50, cy: 61, r: 6, fill: '#F6C700', stroke: NOIR, sw: 1.5 },
      { t: 'circle', cx: 50, cy: 76, r: 6, fill: '#1E9E4A', stroke: NOIR, sw: 1.5 },
    ],
    signification: 'Annonce des feux de signalisation plus loin.',
    aRetenir: 'Feu orange fixe = s’arrêter, sauf si l’arrêt est dangereux.',
  },

  // ───────── Priorité / intersections ─────────
  {
    id: 'priorite-droite',
    nom: 'Intersection : priorité à droite',
    categorie: 'intersection',
    forme: 'triangle',
    elements: [{ t: 'path', d: 'M50 38 L50 82 M32 62 L68 62', stroke: NOIR, sw: 7, cap: 'butt' }],
    signification: 'Intersection où l’on doit céder le passage aux véhicules venant de droite.',
    aRetenir: 'Croix symétrique = personne n’est prioritaire : la droite passe d’abord.',
  },
  {
    id: 'intersection-prioritaire',
    nom: 'Intersection avec une route non prioritaire',
    categorie: 'intersection',
    forme: 'triangle',
    elements: [
      { t: 'path', d: 'M50 38 L50 82', stroke: NOIR, sw: 10, cap: 'butt' },
      { t: 'path', d: 'M33 60 L67 60', stroke: NOIR, sw: 4, cap: 'butt' },
    ],
    signification: 'Vous êtes prioritaire à la prochaine intersection seulement.',
    aRetenir: 'Trait épais = ma route, trait fin = les autres qui doivent céder. Valable pour UNE intersection.',
  },
  {
    id: 'cedez-passage',
    nom: 'Cédez le passage',
    categorie: 'intersection',
    forme: 'triangle-inverse',
    signification: 'Céder le passage aux véhicules de la route que l’on va croiser. L’arrêt n’est pas obligatoire si la voie est libre.',
    aRetenir: 'Triangle pointe en bas = je cède. Je ralentis, je regarde, je passe si c’est libre.',
  },
  {
    id: 'stop',
    nom: 'Stop',
    categorie: 'intersection',
    forme: 'octogone',
    elements: [{ t: 'text', x: 50, y: 59, value: 'STOP', size: 25, fill: BLANC, weight: '900' }],
    signification: 'Arrêt obligatoire à la limite de la chaussée, puis céder le passage avant de repartir.',
    aRetenir: 'Arrêt complet, roues immobiles, même si la route semble vide.',
  },
  {
    id: 'route-prioritaire',
    nom: 'Route prioritaire',
    categorie: 'intersection',
    forme: 'losange',
    signification: 'Vous êtes prioritaire à toutes les intersections jusqu’au panneau de fin.',
    aRetenir: 'Losange jaune = prioritaire jusqu’à la fin, pas seulement à la prochaine intersection.',
  },
  {
    id: 'fin-route-prioritaire',
    nom: 'Fin de route prioritaire',
    categorie: 'intersection',
    forme: 'losange',
    elements: [{ t: 'path', d: 'M24 76 L76 24', stroke: NOIR, sw: 7, cap: 'butt' }],
    signification: 'La route cesse d’être prioritaire : les règles normales de priorité reprennent.',
  },

  // ───────── Interdiction ─────────
  {
    id: 'sens-interdit',
    nom: 'Sens interdit',
    categorie: 'interdiction',
    forme: 'cercle-rouge',
    elements: [{ t: 'rect', x: 18, y: 42, w: 64, h: 16, fill: BLANC }],
    signification: 'Interdit d’entrer pour tous les véhicules. La rue est à sens unique dans l’autre sens.',
    aRetenir: 'À ne pas confondre avec « circulation interdite » (cercle blanc vide).',
  },
  {
    id: 'circulation-interdite',
    nom: 'Circulation interdite',
    categorie: 'interdiction',
    forme: 'cercle-interdiction',
    signification: 'Circulation interdite à tout véhicule, dans les deux sens.',
    aRetenir: 'Cercle blanc vide bordé de rouge : personne ne passe, dans aucun sens.',
  },
  {
    id: 'vitesse-50',
    nom: 'Limitation de vitesse à 50 km/h',
    categorie: 'interdiction',
    forme: 'cercle-interdiction',
    elements: [{ t: 'text', x: 50, y: 63, value: '50', size: 38, fill: NOIR, weight: '700' }],
    signification: 'Vitesse maximale autorisée : 50 km/h.',
    aRetenir: 'C’est un maximum, pas une vitesse à atteindre.',
  },
  {
    id: 'depassement-interdit',
    nom: 'Interdiction de dépasser',
    categorie: 'interdiction',
    forme: 'cercle-interdiction',
    elements: [
      { t: 'rect', x: 25, y: 38, w: 16, h: 12, rx: 3, fill: ROUGE },
      { t: 'rect', x: 22, y: 48, w: 22, h: 16, rx: 4, fill: ROUGE },
      { t: 'rect', x: 59, y: 38, w: 16, h: 12, rx: 3, fill: NOIR },
      { t: 'rect', x: 56, y: 48, w: 22, h: 16, rx: 4, fill: NOIR },
    ],
    signification: 'Interdit de dépasser les véhicules à moteur, autres que les deux-roues sans side-car.',
    aRetenir: 'Voiture rouge à gauche = c’est elle qui n’a pas le droit de dépasser.',
  },
  {
    id: 'stationnement-interdit',
    nom: 'Stationnement interdit',
    categorie: 'interdiction',
    forme: 'cercle-bleu-bord-rouge',
    elements: [{ t: 'path', d: 'M22 22 L78 78', stroke: ROUGE, sw: 9, cap: 'butt' }],
    signification: 'Interdit de stationner. L’arrêt bref (déposer quelqu’un) reste autorisé.',
    aRetenir: '1 barre = stationnement interdit. 2 barres = arrêt ET stationnement interdits.',
  },
  {
    id: 'arret-interdit',
    nom: 'Arrêt et stationnement interdits',
    categorie: 'interdiction',
    forme: 'cercle-bleu-bord-rouge',
    elements: [{ t: 'path', d: 'M22 22 L78 78 M78 22 L22 78', stroke: ROUGE, sw: 9, cap: 'butt' }],
    signification: 'Interdit de s’arrêter et de stationner, même un instant.',
    aRetenir: 'La croix (2 barres) est plus stricte : on ne s’arrête pas du tout.',
  },

  // ───────── Fin d'interdiction ─────────
  {
    id: 'fin-vitesse-50',
    nom: 'Fin de limitation à 50 km/h',
    categorie: 'fin',
    forme: 'cercle-fin',
    elements: [
      { t: 'text', x: 50, y: 63, value: '50', size: 36, fill: '#9A9DA3', weight: '700' },
      { t: 'path', d: 'M22 70 L70 22 M26 74 L74 26 M30 78 L78 30', stroke: NOIR, sw: 2.5, cap: 'butt' },
    ],
    signification: 'Fin de la limitation à 50 km/h : la vitesse normale de la route s’applique de nouveau.',
  },
  {
    id: 'fin-interdictions',
    nom: 'Fin de toutes les interdictions',
    categorie: 'fin',
    forme: 'cercle-fin',
    elements: [
      { t: 'path', d: 'M22 70 L70 22 M26 74 L74 26 M30 78 L78 30', stroke: NOIR, sw: 2.5, cap: 'butt' },
    ],
    signification: 'Fin de toutes les interdictions signalées précédemment pour les véhicules en mouvement.',
    aRetenir: 'Les barres noires annoncent toujours la FIN de quelque chose.',
  },

  // ───────── Obligation ─────────
  {
    id: 'tout-droit-obligatoire',
    nom: 'Direction obligatoire : tout droit',
    categorie: 'obligation',
    forme: 'cercle-obligation',
    elements: [
      { t: 'path', d: 'M50 80 L50 42', stroke: BLANC, sw: 10, cap: 'butt' },
      { t: 'polygon', points: '50,20 67,44 33,44', fill: BLANC },
    ],
    signification: 'Obligation de continuer tout droit à la prochaine intersection.',
    aRetenir: 'Cercle bleu = obligation. La flèche montre ce qu’on DOIT faire.',
  },
  {
    id: 'contournement-droite',
    nom: 'Contournement obligatoire par la droite',
    categorie: 'obligation',
    forme: 'cercle-obligation',
    elements: [
      { t: 'path', d: 'M30 30 L58 58', stroke: BLANC, sw: 10, cap: 'butt' },
      { t: 'polygon', points: '73,73 67.5,48.5 48.5,67.5', fill: BLANC },
    ],
    signification: 'Obligation de passer à droite de l’obstacle (îlot, travaux…).',
  },

  // ───────── Indication ─────────
  {
    id: 'sens-unique',
    nom: 'Sens unique',
    categorie: 'indication',
    forme: 'carre-bleu',
    elements: [
      { t: 'path', d: 'M50 82 L50 42', stroke: BLANC, sw: 10, cap: 'butt' },
      { t: 'polygon', points: '50,18 68,44 32,44', fill: BLANC },
    ],
    signification: 'La route est à sens unique dans le sens de la flèche.',
    aRetenir: 'Carré bleu = information, pas une obligation de direction.',
  },
  {
    id: 'impasse',
    nom: 'Impasse',
    categorie: 'indication',
    forme: 'carre-bleu',
    elements: [
      { t: 'rect', x: 42, y: 34, w: 16, h: 52, fill: BLANC },
      { t: 'rect', x: 26, y: 20, w: 48, h: 14, fill: ROUGE },
    ],
    signification: 'Route sans issue : il faudra faire demi-tour.',
  },
  {
    id: 'parking',
    nom: 'Parking',
    categorie: 'indication',
    forme: 'carre-bleu',
    elements: [{ t: 'text', x: 50, y: 72, value: 'P', size: 62, fill: BLANC, weight: '700' }],
    signification: 'Lieu aménagé pour le stationnement.',
  },
  {
    id: 'hopital',
    nom: 'Hôpital',
    categorie: 'indication',
    forme: 'carre-bleu',
    elements: [{ t: 'text', x: 50, y: 71, value: 'H', size: 58, fill: BLANC, weight: '700' }],
    signification: 'Proximité d’un hôpital : éviter le bruit et les klaxons.',
  },
];

export function trouverPanneau(id: string) {
  return PANNEAUX.find((p) => p.id === id);
}
