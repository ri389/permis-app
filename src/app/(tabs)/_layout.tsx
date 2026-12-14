import { Tabs } from 'expo-router/js-tabs';

import { IconeAccueil, IconePanneaux, IconeProgres, IconeRegles } from '@/components/icones-onglets';
import { C } from '@/constants/ui';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: C.fond },
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: C.primaire,
        tabBarInactiveTintColor: C.texte2,
        tabBarStyle: { backgroundColor: C.carte, borderTopColor: C.bordure },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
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
