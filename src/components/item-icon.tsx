import { View } from 'react-native';

import { SignIcon } from '@/components/sign-icon';
import { Text } from '@/components/texte';
import { C } from '@/constants/ui';
import type { Item } from '@/data/items';
import { trouverPanneau } from '@/data/panneaux';
import { trouverTheme } from '@/data/themes';
import type { Theme } from '@/data/types';

/** Pastille ronde d'un thème de règles, avec son emoji. */
export function ThemeIcon({ theme, size = 44 }: { theme: Theme; size?: number }) {
  const t = trouverTheme(theme);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: C.primaireClair,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{ fontSize: size * 0.5 }}>{t?.emoji}</Text>
    </View>
  );
}

/** Vignette d'un élément : le panneau, ou l'icône du thème pour une question. */
export function ItemIcon({ item, size = 44 }: { item: Item; size?: number }) {
  if (item.type === 'panneau') return <SignIcon panneau={item.panneau} size={size} />;
  const panneau = item.question.panneau ? trouverPanneau(item.question.panneau) : undefined;
  if (panneau) return <SignIcon panneau={panneau} size={size} />;
  return <ThemeIcon theme={item.famille} size={size} />;
}
