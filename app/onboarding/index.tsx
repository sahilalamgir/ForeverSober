import {
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import { useFonts } from "@expo-google-fonts/rethink-sans";
import { RethinkSans_400Regular } from "@expo-google-fonts/rethink-sans";
import { Geologica_700Bold } from "@expo-google-fonts/geologica";

export default function WelcomeScreen() {
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    RethinkSans: RethinkSans_400Regular,
    Geologica: Geologica_700Bold,
  });

  const handleGetStarted = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (error) {
      // Fallback
    }

    router.push("/onboarding/features");
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Logo */}
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <Image
                source={require("@/assets/images/image.png")}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Title */}
          <ThemedText style={styles.title}>ForeverSober</ThemedText>

          {/* Subtitle */}
          <ThemedText style={styles.subtitle}>
            Your journey to freedom starts here.
          </ThemedText>

          {/* Get Started Button */}
          <TouchableOpacity
            onPress={handleGetStarted}
            activeOpacity={0.8}
            style={styles.button}
          >
            <ThemedText style={styles.buttonText}>Get Started</ThemedText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0D24",
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#3B82F6",
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: {
    width: 50,
    height: 50,
    tintColor: "#FFFFFF",
  },
  title: {
    fontSize: 32,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 48,
    paddingHorizontal: 24,
  },
  button: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 25,
    position: "absolute",
    bottom: 60,
    left: 32,
    right: 32,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "RethinkSans",
    fontWeight: "600",
    textAlign: "center",
  },
});
