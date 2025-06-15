import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack, Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Platform } from "react-native";
import "react-native-reanimated";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { QueryClientProvider } from "@tanstack/react-query";
import { superwallService } from "@/services/superwall";
import { useColorScheme } from "@/hooks/useColorScheme";
import { OnboardingProvider } from "@/contexts/OnboardingContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { TabVisibilityProvider } from "@/contexts/TabVisibilityContext";
import { queryClient } from "@/lib/queryClient";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    if (Platform.OS !== "web") {
      superwallService.initialize();
    }
  }, []);

  // SECURITY FIX: Removed unsafe cache restoration
  // Cache restoration now happens securely in AuthProvider after user authentication

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TabVisibilityProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <OnboardingProvider>
              <ThemeProvider
                value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
              >
                <Slot />
                <StatusBar style="auto" />
              </ThemeProvider>
            </OnboardingProvider>
          </GestureHandlerRootView>
        </TabVisibilityProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
