import { Tabs } from 'expo-router/js-tabs';

import { EnTeteAppli } from '@/components/logo';
import { IconeAccueil, IconePanneaux, IconeProgres, IconeRegles } from '@/components/icones-onglets';
import { P } from '@/constants/polices';
import { C } from '@/constants/ui';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: C.fond },
        headerShadowVisible: false,
        // Le nom de la page est déjà visible dans la barre du bas : le bandeau montre l'appli.
        headerTitle: () => <EnTeteAppli />,
        headerTitleAlign: 'left',
        tabBarActiveTintColor: C.primaire,
        tabBarInactiveTintColor: C.texte2,
        tabBarStyle: { backgroundColor: C.carte, borderTopColor: C.bordure },
        tabBarLabelStyle: { fontSize: 12, fontFamily: P.demiGras },
        sceneStyle: { backgroundColor: C.fond },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Accueil', tabBarIcon: ({ color, focused }) => <IconeAccueil color={color} actif={focused} /> }}
      />
      <Tabs.Screen
        name="panneaux"
        options={{ title: 'Panneaux', tabBarIcon: ({ color, focused }) => <IconePanneaux color={color} actif={focused} /> }}
      />
      <Tabs.Screen
        name="regles"
        options={{ title: 'Règles', tabBarIcon: ({ color, focused }) => <IconeRegles color={color} actif={focused} /> }}
      />
      <Tabs.Screen
        name="progres"
        options={{ title: 'Progrès', tabBarIcon: ({ color, focused }) => <IconeProgres color={color} actif={focused} /> }}
      />
    </Tabs>
  );
}
