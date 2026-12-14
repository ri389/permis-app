import { useEffect, type ReactNode } from 'react';
import { Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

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
