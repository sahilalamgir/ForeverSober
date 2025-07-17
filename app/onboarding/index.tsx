import {
  StyleSheet,
  View,
  Vibration,
  Dimensions,
  Animated,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import { useEffect, useRef, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useFonts, RedRose_700Bold } from "@expo-google-fonts/red-rose";
import { RethinkSans_400Regular } from "@expo-google-fonts/rethink-sans";
import { Geologica_700Bold } from "@expo-google-fonts/geologica";

const { height, width } = Dimensions.get("window");

// Floating particle component with recovery theme
const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 8000 + Math.random() * 4000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 100,
              duration: 8000 + Math.random() * 4000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
              }),
            ]),
          ]),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -50],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 1, 1, 0],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          transform: [{ translateY }, { translateX }, { scale }],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <LinearGradient
        colors={["rgba(59, 130, 246, 0.6)", "rgba(59, 130, 246, 0.3)"]}
        style={styles.particleGradient}
      />
    </Animated.View>
  );
};

export default function WelcomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const logoScaleAnim = useRef(new Animated.Value(0.8)).current;
  const logoRotateAnim = useRef(new Animated.Value(0)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const [showParticles, setShowParticles] = useState(false);

  const [fontsLoaded] = useFonts({
    RedRose: RedRose_700Bold,
    RethinkSans: RethinkSans_400Regular,
    Geologica: Geologica_700Bold,
  });

  useEffect(() => {
    // Main entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(logoScaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowParticles(true);
    });

    // Gentle breathing animation instead of rotation
    Animated.loop(
      Animated.sequence([
        Animated.timing(logoRotateAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(logoRotateAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Shimmer effect
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const handleNext = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (error) {
      Vibration.vibrate(50);
    }

    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(buttonScaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    router.push("/onboarding/features");
  };

  if (!fontsLoaded) {
    return null;
  }

  const logoScale = logoRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.05],
  });

  const shimmerTranslate = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width],
  });

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Black Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />

      {/* Subtle overlay gradient */}
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.05)",
          "transparent",
          "rgba(59, 130, 246, 0.02)",
        ]}
        style={StyleSheet.absoluteFill}
      />

      {/* Floating particles */}
      {showParticles && (
        <View style={StyleSheet.absoluteFill}>
          {Array.from({ length: 6 }).map((_, index) => (
            <FloatingParticle key={index} delay={index * 1500} />
          ))}
        </View>
      )}

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.main}>
            {/* Logo Container with Glow Effect */}
            <Animated.View
              style={[
                styles.iconContainer,
                {
                  opacity: fadeAnim,
                  transform: [
                    { translateY: slideAnim },
                    { scale: Animated.multiply(logoScaleAnim, logoScale) },
                  ],
                },
              ]}
            >
              <View style={styles.logoGlow}>
                <LinearGradient
                  colors={[
                    "rgba(59, 130, 246, 0.2)",
                    "rgba(59, 130, 246, 0.1)",
                    "transparent",
                  ]}
                  style={styles.glowGradient}
                />
              </View>
              <View style={styles.icon}>
                <Image
                  source={require("@/assets/images/image.png")}
                  style={styles.logoImage}
                  resizeMode="contain"
                />
              </View>
            </Animated.View>

            {/* Title with Shimmer Effect */}
            <Animated.View
              style={[
                styles.titleContainer,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <View style={styles.titleWrapper}>
                <View style={styles.titleShimmerContainer}>
                  <ThemedText style={styles.title}>ForeverSober</ThemedText>
                  <Animated.View
                    style={[
                      styles.shimmerOverlay,
                      {
                        transform: [{ translateX: shimmerTranslate }],
                      },
                    ]}
                  >
                    <LinearGradient
                      colors={[
                        "transparent",
                        "rgba(59, 130, 246, 0.5)",
                        "rgba(255, 255, 255, 0.8)",
                        "rgba(59, 130, 246, 0.5)",
                        "transparent",
                      ]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.shimmerGradient}
                    />
                  </Animated.View>
                </View>

                <ThemedText style={styles.subtitle}>
                  Your journey to freedom starts here
                </ThemedText>

                <ThemedText style={styles.description}>
                  Break free from alcohol with a personalized app designed to
                  help you become the best version of yourself.
                </ThemedText>
              </View>
            </Animated.View>

            {/* Feature highlights */}
            <Animated.View
              style={[
                styles.featuresSection,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <View style={styles.featuresContainer}>
                <View style={styles.featureItem}>
                  <MaterialCommunityIcons
                    name="chart-timeline-variant"
                    size={16}
                    color="#3B82F6"
                  />
                  <ThemedText style={styles.featureText}>Progress</ThemedText>
                </View>
                <View style={styles.featureItem}>
                  <MaterialCommunityIcons
                    name="library"
                    size={16}
                    color="#3B82F6"
                  />
                  <ThemedText style={styles.featureText}>Resources</ThemedText>
                </View>
                <View style={styles.featureItem}>
                  <MaterialCommunityIcons
                    name="account-group"
                    size={16}
                    color="#3B82F6"
                  />
                  <ThemedText style={styles.featureText}>Support</ThemedText>
                </View>
              </View>
            </Animated.View>
          </View>

          {/* Enhanced CTA Section */}
          <Animated.View
            style={[
              styles.bottomSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.ctaContainer}>
              {/* Motivational Quote */}
              <View style={styles.quoteContainer}>
                <ThemedText style={styles.quote}>
                  "Every journey begins with a single step"
                </ThemedText>
              </View>

              {/* Clean Animated Button */}
              <Animated.View
                style={[
                  styles.buttonContainer,
                  {
                    transform: [{ scale: buttonScaleAnim }],
                  },
                ]}
              >
                <TouchableOpacity
                  onPress={handleNext}
                  activeOpacity={0.8}
                  style={styles.buttonTouchable}
                >
                  <View style={styles.buttonContent}>
                    <ThemedText style={styles.buttonText}>
                      Start Your Recovery
                    </ThemedText>
                    <MaterialCommunityIcons
                      name="arrow-right"
                      size={20}
                      color="#FFFFFF"
                      style={styles.buttonIcon}
                    />
                  </View>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </Animated.View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: "space-between",
    paddingTop: height * 0.08,
    paddingBottom: height * 0.05,
  },
  main: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingVertical: 20,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
    position: "relative",
  },
  logoGlow: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -15,
    left: -15,
  },
  glowGradient: {
    flex: 1,
    borderRadius: 100,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    borderRadius: 0,
    padding: 0,
    borderWidth: 0,
    borderColor: "transparent",
    width: 170,
    height: 170,
  },
  logoImage: {
    width: 170,
    height: 170,
  },
  titleContainer: {
    alignItems: "center",
    width: "100%",
    marginBottom: 24,
  },
  titleWrapper: {
    alignItems: "center",
    width: "100%",
    gap: 16,
  },
  titleShimmerContainer: {
    position: "relative",
    overflow: "hidden",
    marginBottom: 4,
  },
  title: {
    fontSize: 42,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 60,
    fontWeight: "bold",
    letterSpacing: 3,
  },
  shimmerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: 150,
  },
  shimmerGradient: {
    flex: 1,
    width: 150,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "600",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 24,
  },
  featuresSection: {
    width: "100%",
    alignItems: "center",
    marginTop: 28,
  },
  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    width: "100%",
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    flex: 1,
    minHeight: 36,
  },
  featureText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 14,
  },
  bottomSection: {
    width: "100%",
    alignItems: "center",
    gap: 24,
    paddingTop: 20,
  },
  ctaContainer: {
    width: "100%",
    alignItems: "center",
    gap: 28,
  },
  quoteContainer: {
    paddingHorizontal: 24,
  },
  quote: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#6B7280",
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 21,
  },
  buttonContainer: {
    width: "100%",
  },
  buttonTouchable: {
    width: "100%",
    height: 54,
    borderRadius: 27,
    backgroundColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonContent: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "RethinkSans",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  buttonIcon: {
    marginLeft: 2,
  },
  particle: {
    position: "absolute",
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 2,
  },
});
