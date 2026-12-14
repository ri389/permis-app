import type { LucideIcon } from 'lucide-react-native';
import Ambulance from 'lucide-react-native/icons/ambulance';
import Car from 'lucide-react-native/icons/car';
import FileText from 'lucide-react-native/icons/file-text';
import Hand from 'lucide-react-native/icons/hand';
import Route from 'lucide-react-native/icons/route';
import Split from 'lucide-react-native/icons/split';
import SquareParking from 'lucide-react-native/icons/square-parking';
import User from 'lucide-react-native/icons/user';
import { View } from 'react-native';

import { SignIcon } from '@/components/sign-icon';
import { C } from '@/constants/ui';
import type { Item } from '@/data/items';
import { trouverPanneau } from '@/data/panneaux';
import type { Theme } from '@/data/types';

/** Icône de chaque thème de règles. */
const ICONES_THEMES: Record<Theme, LucideIcon> = {
  priorites: Split,
  'feux-agents': Hand,
  marquages: Route,
  circulation: Car,
  stationnement: SquareParking,
  conducteur: User,
  papiers: FileText,
  securite: Ambulance,
};

/** Pastille ronde d'un thème de règles, avec son icône. */
export function ThemeIcon({ theme, size = 44 }: { theme: Theme; size?: number }) {
  const Icone = ICONES_THEMES[theme];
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
      <Icone size={size * 0.5} color={C.primaire} strokeWidth={2} />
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
