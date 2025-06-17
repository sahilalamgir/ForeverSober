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
import { superwallService } from "@/services/superwall";
import { useColorScheme } from "@/hooks/useColorScheme";
import { OnboardingProvider } from "@/contexts/OnboardingContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { TabVisibilityProvider } from "@/contexts/TabVisibilityContext";
import { AlertProvider } from "@/components/AlertProvider";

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

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <AuthProvider>
      <TabVisibilityProvider>
        <AlertProvider>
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
        </AlertProvider>
      </TabVisibilityProvider>
    </AuthProvider>
  );
}
