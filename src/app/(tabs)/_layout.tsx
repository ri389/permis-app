import { Tabs } from 'expo-router/js-tabs';
import { Text } from 'react-native';

import { C } from '@/constants/ui';

function Icone({ emoji, focused }: { emoji: string; focused: boolean }) {
  return <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.45 }}>{emoji}</Text>;
}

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
        sceneStyle: { backgroundColor: C.fond },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Accueil', tabBarIcon: ({ focused }) => <Icone emoji="🏠" focused={focused} /> }}
      />
      <Tabs.Screen
        name="panneaux"
        options={{ title: 'Panneaux', tabBarIcon: ({ focused }) => <Icone emoji="🚸" focused={focused} /> }}
      />
      <Tabs.Screen
        name="progres"
        options={{ title: 'Progrès', tabBarIcon: ({ focused }) => <Icone emoji="📈" focused={focused} /> }}
      />
    </Tabs>
  );
}
