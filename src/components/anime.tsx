import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Pressable,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/components/texte';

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

/**
 * Nombre qui défile de 0 jusqu'à `valeur` (puis d'une valeur à l'autre s'il change),
 * en ralentissant sur la fin.
 */
export function Compteur({
  valeur,
  duree = 900,
  style,
}: {
  valeur: number;
  duree?: number;
  style?: StyleProp<TextStyle>;
}) {
  const [affiche, setAffiche] = useState(0);
  const actuel = useRef(0);
  useEffect(() => {
    const depart = actuel.current;
    const debut = Date.now();
    let image = 0;
    const etape = () => {
      const t = Math.min(1, (Date.now() - debut) / duree);
      const adouci = 1 - (1 - t) ** 3;
      const n = Math.round(depart + (valeur - depart) * adouci);
      actuel.current = n;
      setAffiche(n);
      if (t < 1) image = requestAnimationFrame(etape);
    };
    image = requestAnimationFrame(etape);
    return () => cancelAnimationFrame(image);
  }, [valeur, duree]);
  return <Text style={style}>{affiche}</Text>;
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
