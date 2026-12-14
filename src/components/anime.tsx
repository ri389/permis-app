import { useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

/** Fait apparaître un bloc en glissant légèrement vers le haut, en cascade selon `index`. */
export function Apparition({
  index = 0,
  style,
  children,
}: {
  index?: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  // Au-delà de 8 éléments, plus de délai : on ne fait pas attendre l'utilisatrice.
  return (
    <Animated.View entering={FadeInDown.duration(380).delay(Math.min(index, 8) * 55)} style={style}>
      {children}
    </Animated.View>
  );
}

const PressableAnime = Animated.createAnimatedComponent(Pressable);

/** Bouton qui s'enfonce légèrement au toucher. */
export function BoutonAnime({
  style,
  children,
  ...props
}: Omit<PressableProps, 'style' | 'children'> & { style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const echelle = useSharedValue(1);
  const animation = useAnimatedStyle(() => ({ transform: [{ scale: echelle.get() }] }));
  return (
    <PressableAnime
      {...props}
      onPressIn={(e) => {
        echelle.set(withSpring(0.96, { damping: 18, stiffness: 400 }));
        props.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        echelle.set(withSpring(1, { damping: 14, stiffness: 300 }));
        props.onPressOut?.(e);
      }}
      style={[style, animation]}>
      {children}
    </PressableAnime>
  );
}

/** Jauge horizontale qui se remplit en douceur jusqu'à `pourcentage` (0 à 100). */
export function Jauge({
  pourcentage,
  couleur,
  fond,
  hauteur = 8,
}: {
  pourcentage: number;
  couleur: string;
  fond: string;
  hauteur?: number;
}) {
  const largeur = useSharedValue(0);
  useEffect(() => {
    largeur.set(withTiming(Math.max(0, Math.min(100, pourcentage)), { duration: 700 }));
  }, [pourcentage, largeur]);
  const animation = useAnimatedStyle(() => ({ width: `${largeur.get()}%` }));
  return (
    <View style={{ height: hauteur, borderRadius: hauteur / 2, backgroundColor: fond, overflow: 'hidden' }}>
      <Animated.View style={[{ height: hauteur, borderRadius: hauteur / 2, backgroundColor: couleur }, animation]} />
    </View>
  );
}

/** Fond en dégradé avec deux halos clairs, à placer en premier enfant d'une carte (overflow: hidden). */
export function FondDegrade({ debut, fin }: { debut: string; fin: string }) {
  return (
    <Svg style={StyleSheet.absoluteFill} preserveAspectRatio="none" viewBox="0 0 100 100">
      <Defs>
        <LinearGradient id="degrade" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={debut} />
          <Stop offset="1" stopColor={fin} />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100" height="100" fill="url(#degrade)" />
      <Circle cx="92" cy="8" r="28" fill="#FFFFFF" fillOpacity={0.08} />
      <Circle cx="80" cy="96" r="18" fill="#FFFFFF" fillOpacity={0.06} />
    </Svg>
  );
}
