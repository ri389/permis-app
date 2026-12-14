import { Image } from 'expo-image';
import Svg, { Circle, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';

import type { Element, Forme, Panneau } from '@/data/types';

const ROUGE = '#D52B1E';
const BLEU = '#1F5AA6';
const NOIR = '#1A1A1A';
const BLANC = '#FFFFFF';

function Fond({ forme }: { forme: Forme }) {
  switch (forme) {
    case 'triangle':
      return <Polygon points="50,9 94,86 6,86" fill={BLANC} stroke={ROUGE} strokeWidth={8} strokeLinejoin="round" />;
    case 'triangle-inverse':
      return <Polygon points="6,14 94,14 50,91" fill={BLANC} stroke={ROUGE} strokeWidth={8} strokeLinejoin="round" />;
    case 'cercle-interdiction':
      return <Circle cx={50} cy={50} r={44} fill={BLANC} stroke={ROUGE} strokeWidth={9} />;
    case 'cercle-rouge':
      return <Circle cx={50} cy={50} r={47} fill={ROUGE} />;
    case 'cercle-bleu-bord-rouge':
      return <Circle cx={50} cy={50} r={44} fill={BLEU} stroke={ROUGE} strokeWidth={9} />;
    case 'cercle-obligation':
      return <Circle cx={50} cy={50} r={46} fill={BLEU} stroke={BLANC} strokeWidth={3} />;
    case 'cercle-fin':
      return <Circle cx={50} cy={50} r={46} fill={BLANC} stroke={NOIR} strokeWidth={2} />;
    case 'octogone':
      return (
        <>
          <Polygon
            points="92.5,67.6 67.6,92.5 32.4,92.5 7.5,67.6 7.5,32.4 32.4,7.5 67.6,7.5 92.5,32.4"
            fill={BLANC}
            stroke="#BBB"
            strokeWidth={1}
          />
          <Polygon
            points="87.9,65.7 65.7,87.9 34.3,87.9 12.1,65.7 12.1,34.3 34.3,12.1 65.7,12.1 87.9,34.3"
            fill={ROUGE}
          />
        </>
      );
    case 'losange':
      return (
        <>
          <Polygon points="50,4 96,50 50,96 4,50" fill={BLANC} stroke={NOIR} strokeWidth={1.5} />
          <Polygon points="50,20 80,50 50,80 20,50" fill="#F6C700" stroke={NOIR} strokeWidth={1.5} />
        </>
      );
    case 'carre-bleu':
      return <Rect x={6} y={6} width={88} height={88} rx={10} fill={BLEU} stroke={BLANC} strokeWidth={3} />;
  }
}

function Dessin({ el }: { el: Element }) {
  switch (el.t) {
    case 'path':
      return (
        <Path
          d={el.d}
          fill={el.fill ?? 'none'}
          stroke={el.stroke}
          strokeWidth={el.sw}
          strokeLinecap={el.cap ?? 'round'}
          strokeLinejoin="round"
        />
      );
    case 'circle':
      return <Circle cx={el.cx} cy={el.cy} r={el.r} fill={el.fill ?? 'none'} stroke={el.stroke} strokeWidth={el.sw} />;
    case 'rect':
      return <Rect x={el.x} y={el.y} width={el.w} height={el.h} rx={el.rx} fill={el.fill} />;
    case 'polygon':
      return <Polygon points={el.points} fill={el.fill} />;
    case 'text':
      return (
        <SvgText
          x={el.x}
          y={el.y}
          fontSize={el.size}
          fill={el.fill}
          fontWeight={el.weight ?? '700'}
          textAnchor="middle">
          {el.value}
        </SvgText>
      );
  }
}

export function SignIcon({ panneau, size = 96 }: { panneau: Panneau; size?: number }) {
  if (panneau.image) {
    return <Image source={panneau.image} style={{ width: size, height: size }} contentFit="contain" />;
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel={panneau.nom}>
      {panneau.forme && <Fond forme={panneau.forme} />}
      {panneau.elements?.map((el, i) => <Dessin key={i} el={el} />)}
    </Svg>
  );
}
