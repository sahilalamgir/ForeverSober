import { useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  Image,
  Text,
} from "react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "@expo-google-fonts/rethink-sans";
import { RethinkSans_400Regular } from "@expo-google-fonts/rethink-sans";
import { Geologica_700Bold } from "@expo-google-fonts/geologica";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

const { height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    RethinkSans: RethinkSans_400Regular,
    Geologica: Geologica_700Bold,
  });
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const logoScaleAnim = useRef(new Animated.Value(0.8)).current;

  const handleGetStarted = async () => {
  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(logoScaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      // Fallback
    }

    router.push("/onboarding/features");
  };

  if (!fontsLoaded) {
    return null;
  }
      // Haptics not available, continue
    }
    router.push("/onboarding/otto1");
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background */}
      <LinearGradient
        colors={['#0B0D24', '#0B0D24']}
        style={StyleSheet.absoluteFill}
      />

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
          
          {/* Logo and Text Section */}
          <Animated.View
            style={[
              styles.centerSection,
              {
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { scale: logoScaleAnim },
                ],
              },
            ]}
          >
            {/* Logo */}
            <View style={styles.logoContainer}>
              <Image
                source={require('../../assets/images/new-logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            {/* ForeverSober Text */}
            <Text style={styles.brandText}>ForeverSober</Text>

            {/* Subtitle */}
            <Text style={styles.subtitleText}>
              Your journey to freedom starts here.
            </Text>
          </Animated.View>

          {/* Button Section */}
          <Animated.View
            style={[
              styles.buttonSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <TouchableOpacity
              style={styles.getStartedButton}
              onPress={handleGetStarted}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#0071F7', '#0071F7']}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Get Started</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0D24",
    backgroundColor: '#0B0D24',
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
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingTop: height * 0.03,
    paddingBottom: height * 0.08,
  },
  centerSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  logoContainer: {
    marginBottom: 10,
    alignItems: 'center',
  },
  logo: {
    width: 160,
    height: 160,
  },
  brandText: {
    fontSize: 36,
    fontFamily: 'Jost_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 3.2, // 10% of font size
    marginBottom: 20,
  },
  subtitleText: {
    fontSize: 16,
    fontFamily: 'Hind_400Regular',
    fontWeight: '400',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 1.6, // 10% of font size
    lineHeight: 24,
  },
  buttonSection: {
    width: '100%',
    alignItems: 'center',
  },
  getStartedButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#0071F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "RethinkSans",
    fontWeight: "600",
    textAlign: "center",
  },
    fontSize: 18,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});