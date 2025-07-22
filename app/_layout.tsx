import "../polyfills";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Jost_700Bold } from "@expo-google-fonts/jost";
import { Hind_400Regular, Hind_700Bold } from "@expo-google-fonts/hind";
import { Stack, Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  Platform,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  View,
} from "react-native";
import "react-native-reanimated";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { superwallService } from "@/services/superwall";
import { useColorScheme } from "@/hooks/useColorScheme";
import { OnboardingProvider } from "@/contexts/OnboardingContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { TabVisibilityProvider } from "@/contexts/TabVisibilityContext";
import { AlertProvider } from "@/components/AlertProvider";
import CustomSplashScreen from "@/components/CustomSplashScreen";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function DevResetButton() {
  const { signOut } = useAuth();

  const handleDevReset = async () => {
    Alert.alert(
      "Dev Reset",
      "This will clear all app data and sign you out. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            try {
              console.log("🔧 Starting dev reset...");

              // First try to sign out (which clears user-specific data)
              try {
                await signOut();
              } catch (signOutError) {
                console.log(
                  "⚠️ SignOut failed, continuing with full reset:",
                  signOutError
                );
              }

              // Clear ALL AsyncStorage data to be absolutely sure
              console.log("🧹 Clearing all AsyncStorage...");
              await AsyncStorage.clear();

              console.log("✅ Dev reset completed!");
              Alert.alert(
                "Reset Complete",
                "All app data cleared. You can now go through onboarding again."
              );
            } catch (error) {
              console.error("❌ Dev reset error:", error);
              Alert.alert(
                "Reset Error",
                "Failed to reset app data. Check console for details."
              );
            }
          },
        },
      ]
    );
  };

  // Only show in development mode
  if (__DEV__) {
    return (
      <View style={styles.devResetContainer}>
        <TouchableOpacity
          style={styles.devResetButton}
          onPress={handleDevReset}
        >
          <Text style={styles.devResetText}>🔧</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    Jost_700Bold,
    Hind_400Regular,
    Hind_700Bold,
  });
  const [showCustomSplash, setShowCustomSplash] = useState(true);

  useEffect(() => {
    if (Platform.OS !== "web") {
      superwallService.initialize();
    }
  }, []);

  useEffect(() => {
    // Don't hide native splash until fonts are loaded
    if (loaded && !showCustomSplash) {
      SplashScreen.hideAsync();
    }
  }, [loaded, showCustomSplash]);

  // Show custom splash screen until both fonts are loaded and custom splash is done
  if (!loaded || showCustomSplash) {
    return showCustomSplash && loaded ? (
      <CustomSplashScreen onFinish={() => setShowCustomSplash(false)} />
    ) : null;
  }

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
                <DevResetButton />
                <StatusBar style="auto" />
              </ThemeProvider>
            </OnboardingProvider>
          </GestureHandlerRootView>
        </AlertProvider>
      </TabVisibilityProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  devResetContainer: {
    position: "absolute",
    top: Platform.OS === "ios" ? 60 : 40, // Account for status bar
    right: 20,
    zIndex: 9999,
  },
  devResetButton: {
    backgroundColor: "#FF4444",
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  devResetText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
