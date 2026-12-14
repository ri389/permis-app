import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';

import type { Scene as TypeScene } from '@/data/types';

const ROUTE = '#5B5E63';
const BORD = '#8A8D92';
const BLANC = '#FFFFFF';
const NOUS = '#1F5AA6';
const AUTRE = '#D52B1E';
const HERBE = '#CFE6C1';

/** Voiture vue de dessus, centrée sur (x, y), orientée selon `angle` (0 = vers le haut). */
function Voiture({ x, y, angle = 0, couleur }: { x: number; y: number; angle?: number; couleur: string }) {
  return (
    <G transform={`translate(${x} ${y}) rotate(${angle})`}>
      <Rect x={-9} y={-15} width={18} height={30} rx={5} fill={couleur} />
      <Rect x={-7} y={-9} width={14} height={7} rx={2} fill="#DDE8F5" />
      <Rect x={-7} y={6} width={14} height={5} rx={2} fill="#DDE8F5" />
    </G>
  );
}

function Feu({ actif, clignotant }: { actif: 'rouge' | 'orange' | 'vert'; clignotant?: boolean }) {
  const lampes = [
    { id: 'rouge', y: 30, couleur: '#E3342F' },
    { id: 'orange', y: 55, couleur: '#F6A700' },
    { id: 'vert', y: 80, couleur: '#22B15A' },
  ] as const;
  return (
    <>
      <Rect x={78} y={95} width={4} height={15} fill="#2B2B2B" />
      <Rect x={62} y={14} width={36} height={82} rx={8} fill="#2B2B2B" />
      {lampes.map((l) => (
        <Circle key={l.id} cx={80} cy={l.y} r={10} fill={l.id === actif ? l.couleur : '#4A4A4A'} />
      ))}
      {clignotant &&
        [-1, 1].map((s) => (
          <G key={s}>
            <Line x1={80 + s * 24} y1={55} x2={80 + s * 34} y2={55} stroke="#F6A700" strokeWidth={3} strokeLinecap="round" />
            <Line x1={80 + s * 22} y1={45} x2={80 + s * 30} y2={39} stroke="#F6A700" strokeWidth={3} strokeLinecap="round" />
            <Line x1={80 + s * 22} y1={65} x2={80 + s * 30} y2={71} stroke="#F6A700" strokeWidth={3} strokeLinecap="round" />
          </G>
        ))}
    </>
  );
}

/** Route vue de dessus, deux voies ; on roule à droite, vers le haut. */
function Route({ ligne }: { ligne: 'continue' | 'discontinue' | 'mixte' }) {
  const tirets = Array.from({ length: 6 }, (_, i) => i * 20);
  return (
    <>
      <Rect x={0} y={0} width={160} height={110} fill={HERBE} />
      <Rect x={40} y={0} width={80} height={110} fill={ROUTE} />
      <Rect x={40} y={0} width={2} height={110} fill={BORD} />
      <Rect x={118} y={0} width={2} height={110} fill={BORD} />
      {ligne === 'continue' && <Rect x={78.5} y={0} width={3} height={110} fill={BLANC} />}
      {ligne === 'discontinue' && tirets.map((y) => <Rect key={y} x={78.5} y={y + 2} width={3} height={11} fill={BLANC} />)}
      {ligne === 'mixte' && (
        <>
          <Rect x={75} y={0} width={3} height={110} fill={BLANC} />
          {tirets.map((y) => (
            <Rect key={y} x={82} y={y + 2} width={3} height={11} fill={BLANC} />
          ))}
        </>
      )}
      <Voiture x={100} y={78} couleur={NOUS} />
      <Path d="M100 52 L100 30" stroke={BLANC} strokeWidth={3} strokeLinecap="round" />
      <Path d="M94 36 L100 28 L106 36" stroke={BLANC} strokeWidth={3} strokeLinecap="round" fill="none" />
    </>
  );
}

function Carrefour() {
  return (
    <>
      <Rect x={0} y={0} width={160} height={110} fill={HERBE} />
      <Rect x={55} y={0} width={50} height={110} fill={ROUTE} />
      <Rect x={0} y={32} width={160} height={46} fill={ROUTE} />
      {/* nous, en bas, montant vers le carrefour */}
      <Voiture x={92} y={94} couleur={NOUS} />
      {/* l'autre, arrivant par notre droite */}
      <Voiture x={142} y={44} angle={-90} couleur={AUTRE} />
      <Path d="M122 44 L108 44" stroke={BLANC} strokeWidth={3} strokeLinecap="round" />
      <Path d="M113 39 L107 44 L113 49" stroke={BLANC} strokeWidth={3} strokeLinecap="round" fill="none" />
    </>
  );
}

function Agent({ bras }: { bras: 'leve' | 'tendus' }) {
  const UNIFORME = '#2C3E66';
  return (
    <>
      <Rect x={0} y={0} width={160} height={110} fill="#EAF1F8" />
      {/* casquette blanche, tête */}
      <Circle cx={80} cy={26} r={9} fill="#8D5B3C" />
      <Rect x={70} y={14} width={20} height={6} rx={2} fill={BLANC} />
      {/* corps et jambes */}
      <Rect x={70} y={36} width={20} height={36} rx={5} fill={UNIFORME} />
      <Rect x={71} y={70} width={8} height={34} rx={3} fill={UNIFORME} />
      <Rect x={81} y={70} width={8} height={34} rx={3} fill={UNIFORME} />
      {bras === 'leve' ? (
        <>
          <Path d="M88 40 L92 6" stroke={UNIFORME} strokeWidth={7} strokeLinecap="round" />
          <Circle cx={92} cy={5} r={4} fill={BLANC} />
          <Path d="M72 40 L66 66" stroke={UNIFORME} strokeWidth={7} strokeLinecap="round" />
        </>
      ) : (
        <>
          <Path d="M72 41 L34 41" stroke={UNIFORME} strokeWidth={7} strokeLinecap="round" />
          <Path d="M88 41 L126 41" stroke={UNIFORME} strokeWidth={7} strokeLinecap="round" />
          <Circle cx={31} cy={41} r={4} fill={BLANC} />
          <Circle cx={129} cy={41} r={4} fill={BLANC} />
        </>
      )}
    </>
  );
}

function Contenu({ scene }: { scene: TypeScene }) {
  switch (scene) {
    case 'feu-rouge':
      return <Feu actif="rouge" />;
    case 'feu-orange':
      return <Feu actif="orange" />;
    case 'feu-vert':
      return <Feu actif="vert" />;
    case 'feu-orange-clignotant':
      return <Feu actif="orange" clignotant />;
    case 'ligne-continue':
      return <Route ligne="continue" />;
    case 'ligne-discontinue':
      return <Route ligne="discontinue" />;
    case 'ligne-mixte':
      return <Route ligne="mixte" />;
    case 'carrefour-droite':
      return <Carrefour />;
    case 'agent-bras-leve':
      return <Agent bras="leve" />;
    case 'agent-bras-tendus':
      return <Agent bras="tendus" />;
  }
}

/** Illustration d'une situation (repère 160 × 110). */
export function Scene({ scene, largeur = 240 }: { scene: TypeScene; largeur?: number }) {
  return (
    <Svg width={largeur} height={(largeur * 110) / 160} viewBox="0 0 160 110">
      <Contenu scene={scene} />
    </Svg>
  );
}
