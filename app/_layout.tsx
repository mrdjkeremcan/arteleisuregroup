import {
  Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold, useFonts,
} from '@expo-google-fonts/inter';
import { SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ResponsiveFrame } from '../src/components/ResponsiveFrame';
import { AppProvider, useApp } from '../src/state/AppContext';
import { C } from '../src/theme';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold, SpaceGrotesk_700Bold,
  });
  return (
    <SafeAreaProvider>
      <AppProvider>
        {/* Font yüklenemezse sistem fontuyla devam edilir; uygulama boş ekranda kalmaz. */}
        <Gate fontsLoaded={fontsLoaded || !!fontError} />
      </AppProvider>
    </SafeAreaProvider>
  );
}

function Gate({ fontsLoaded }: { fontsLoaded: boolean }) {
  const { ready } = useApp();
  useEffect(() => {
    if (fontsLoaded && ready) SplashScreen.hideAsync().catch(() => undefined);
  }, [fontsLoaded, ready]);
  if (!fontsLoaded || !ready) return null;
  return (
    <ResponsiveFrame>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.white } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="hotels" options={{ presentation: 'modal' }} />
        <Stack.Screen name="welcome" options={{ presentation: 'modal', gestureEnabled: false }} />
        <Stack.Screen name="register" options={{ presentation: 'modal' }} />
        <Stack.Screen name="profile" />
        <Stack.Screen name="team" />
        <Stack.Screen name="privacy" />
        <Stack.Screen name="animator/[id]" />
        <Stack.Screen name="story/[id]" options={{ presentation: 'fullScreenModal', animation: 'fade' }} />
        <Stack.Screen name="poster/[id]" options={{ presentation: 'fullScreenModal', animation: 'fade' }} />
      </Stack>
    </ResponsiveFrame>
  );
}
