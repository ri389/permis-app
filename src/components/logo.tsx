import { View } from 'react-native';
import Svg, { Path, Polygon } from 'react-native-svg';

import { Text } from '@/components/texte';
import { C } from '@/constants/ui';

/** Le logo de l'appli : panneau de danger avec un cœur (comme l'icône). */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Polygon points="50,10 92,84 8,84" fill={C.carte} stroke="#D52B1E" strokeWidth={11} strokeLinejoin="round" />
      <Path
        d="M50 76 C44 70 32 62 32 52 C32 45 37 41 42 41 C46 41 49 43 50 47 C51 43 54 41 58 41 C63 41 68 45 68 52 C68 62 56 70 50 76 Z"
        fill="#D52B1E"
      />
    </Svg>
  );
}

/** Titre du bandeau des onglets : logo + nom de l'appli. */
export function EnTeteAppli() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <Logo />
      <Text style={{ fontSize: 19, fontWeight: '800', color: C.texte, letterSpacing: -0.3 }}>
        Le code de <Text style={{ fontSize: 19, fontWeight: '800', color: C.rose }}>Grâce</Text>
      </Text>
    </View>
  );
}
