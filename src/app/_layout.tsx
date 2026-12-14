import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { C } from '@/constants/ui';
import { ProgressProvider } from '@/lib/progress';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ProgressProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: C.fond },
          headerShadowVisible: false,
          headerTintColor: C.texte,
          contentStyle: { backgroundColor: C.fond },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="revision" options={{ title: 'Révision', presentation: 'fullScreenModal' }} />
        <Stack.Screen name="panneau/[id]" options={{ title: '', presentation: 'modal' }} />
        <Stack.Screen name="question/[id]" options={{ title: '', presentation: 'modal' }} />
      </Stack>
    </ProgressProvider>
  );
}
