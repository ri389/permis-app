import type { ColorValue } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

type Props = { color: ColorValue; size?: number; actif?: boolean };

/** Icônes de la barre d'onglets, dessinées en SVG pour un rendu identique sur tous les téléphones. */

export function IconeAccueil({ color, size = 26, actif }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M3.5 10.5 12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"
        fill={actif ? color : 'none'}
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconePanneaux({ color, size = 26, actif }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 3.2 21.2 19a1 1 0 0 1-.87 1.5H3.67A1 1 0 0 1 2.8 19z"
        fill={actif ? color : 'none'}
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M12 9.5v4.5" stroke={actif ? '#fff' : color} strokeWidth={2.2} strokeLinecap="round" />
      <Path d="M12 17.2v.1" stroke={actif ? '#fff' : color} strokeWidth={2.6} strokeLinecap="round" />
    </Svg>
  );
}

export function IconeProgres({ color, size = 26, actif }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {[
        { x: 3.5, h: 7 },
        { x: 10, h: 12 },
        { x: 16.5, h: 16 },
      ].map(({ x, h }) => (
        <Rect
          key={x}
          x={x}
          y={20.5 - h}
          width={4}
          height={h}
          rx={1.2}
          fill={actif ? color : 'none'}
          stroke={color}
          strokeWidth={2}
        />
      ))}
    </Svg>
  );
}

export function IconeRegles({ color, size = 26, actif }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"
        fill={actif ? color : 'none'}
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
