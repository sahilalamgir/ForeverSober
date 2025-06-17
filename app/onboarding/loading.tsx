import { StyleSheet, View, Dimensions } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import Animated, {
  FadeIn,
  FadeOut,
  withSequence,
  withTiming,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSpring,
  interpolate,
  Extrapolate,
} from "react-native-reanimated";
import { StatusBar } from "expo-status-bar";

const { width, height } = Dimensions.get("window");

const LOADING_DURATION = 6000; // 6 seconds for recovery setup
const ANIMATION_CONFIGS = {
  ROTATION_DURATION: 3000,
  PULSE_DURATION: 1500,
  PROGRESS_SEGMENTS: 3,
  DOT_ANIMATION_DURATION: 800,
  TIP_CHANGE_DURATION: 1200,
};

const LOADING_MESSAGES = [
  "Building your recovery foundation...",
  "Personalizing your support system...",
  "Setting up your daily tracking tools...",
  "Preparing your wellness journey...",
  "Creating your path to freedom...",
];

const RECOVERY_TIPS = [
  "🌱 Every day sober is a victory worth celebrating",
  "💪 Building healthy habits takes time and patience",
  "🧠 Your brain is already starting to heal",
  "❤️ Recovery is an act of self-love and courage",
  "🎯 Focus on progress, not perfection",
  "🌟 You're stronger than you think",
  "🤝 Community support makes all the difference",
  "🔄 Each moment is a chance to choose recovery",
  "🌈 Better days are ahead on this journey",
  "✨ You deserve a life free from alcohol",
];

export default function LoadingScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { setIsOnboarded } = useOnboarding();
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const progress = useSharedValue(0);
  const rotation = useSharedValue(0);
  const innerRotation = useSharedValue(0);
  const scale = useSharedValue(1);
  const messageIndex = useSharedValue(0);
  const pulseOpacity = useSharedValue(1);
  const dotScale = useSharedValue(1);
  const glowIntensity = useSharedValue(0.3);

  useEffect(() => {
    navigation.setOptions({
      gestureEnabled: false,
      headerShown: false,
    });

    // Main icon gentle rotation
    rotation.value = withRepeat(
      withTiming(360, { duration: ANIMATION_CONFIGS.ROTATION_DURATION }),
      -1,
      false
    );

    // Inner element counter-rotation
    innerRotation.value = withRepeat(
      withTiming(-360, { duration: ANIMATION_CONFIGS.ROTATION_DURATION * 1.2 }),
      -1,
      false
    );

    // Gentle breathing animation
    scale.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: ANIMATION_CONFIGS.PULSE_DURATION }),
        withTiming(1, { duration: ANIMATION_CONFIGS.PULSE_DURATION })
      ),
      -1,
      true
    );

    // Progress animation
    progress.value = withSequence(
      withTiming(0.33, { duration: LOADING_DURATION / 3 }),
      withTiming(0.66, { duration: LOADING_DURATION / 3 }),
      withTiming(1, { duration: LOADING_DURATION / 3 })
    );

    // Glow effect
    glowIntensity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 })
      ),
      -1,
      true
    );

    // Pulse for active elements
    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(0.7, { duration: 1200 }),
        withTiming(1, { duration: 1200 })
      ),
      -1,
      true
    );

    // Change messages
    const messageInterval = setInterval(() => {
      messageIndex.value = withSpring(
        (messageIndex.value + 1) % LOADING_MESSAGES.length
      );
    }, LOADING_DURATION / LOADING_MESSAGES.length);

    // Update tip text
    const tipInterval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % RECOVERY_TIPS.length);
    }, ANIMATION_CONFIGS.TIP_CHANGE_DURATION);

    const timer = setTimeout(async () => {
      // Set user as onboarded first
      await setIsOnboarded(true);
      // Then redirect to final onboarding page
      router.replace("/onboarding/final");
    }, LOADING_DURATION);

    return () => {
      clearTimeout(timer);
      clearInterval(messageInterval);
      clearInterval(tipInterval);
    };
  }, []);

  const rotationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: scale.value }],
  }));

  const innerRotationStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${innerRotation.value}deg` },
      { scale: scale.value * 0.7 },
    ],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
    opacity: interpolate(progress.value, [0, 1], [0.6, 1]),
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowIntensity.value,
    transform: [{ scale: 1 + glowIntensity.value * 0.2 }],
  }));

  const messageStyle = useAnimatedStyle(() => ({
    opacity: withTiming(1, { duration: 400 }),
    transform: [{ translateY: withSpring(0) }],
  }));

  const tipStyle = useAnimatedStyle(() => ({
    opacity: withTiming(1, { duration: 200 }),
    transform: [
      {
        translateY: withSpring(0, {
          damping: 25,
          stiffness: 200,
        }),
      },
    ],
  }));

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Black Background with subtle gradient */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.08)",
          "rgba(0, 0, 0, 0.95)",
          "rgba(59, 130, 246, 0.05)",
        ]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Main Icon with Enhanced Animation */}
          <Animated.View
            entering={FadeIn.springify().delay(300)}
            style={styles.iconWrapper}
          >
            {/* Outer glow */}
            <Animated.View style={[styles.outerGlow, glowStyle]} />

            {/* Main icon container */}
            <Animated.View style={[styles.iconContainer, rotationStyle]}>
              <LinearGradient
                colors={["rgba(59, 130, 246, 0.2)", "rgba(59, 130, 246, 0.1)"]}
                style={styles.iconGradient}
              >
                <MaterialCommunityIcons
                  name="glass-cocktail-off"
                  size={42}
                  color="#3B82F6"
                />

                {/* Inner rotating element */}
                <Animated.View
                  style={[styles.innerIconContainer, innerRotationStyle]}
                >
                  <MaterialCommunityIcons
                    name="heart-pulse"
                    size={20}
                    color="#3B82F6"
                  />
                </Animated.View>
              </LinearGradient>
            </Animated.View>
          </Animated.View>

          {/* Text Content */}
          <View style={styles.textContainer}>
            <Animated.Text
              entering={FadeIn.delay(500).springify()}
              style={styles.title}
            >
              Setting Up Your{"\n"}Recovery Journey
            </Animated.Text>

            <Animated.View style={messageStyle}>
              <ThemedText style={styles.subtitle}>
                {LOADING_MESSAGES[Math.floor(messageIndex.value)]}
              </ThemedText>
            </Animated.View>
          </View>

          {/* Progress Section */}
          <View style={styles.progressContainer}>
            {/* Progress Bar */}
            <View style={styles.progressBackground}>
              <Animated.View style={[styles.progressBar, progressStyle]} />
              <Animated.View
                style={[styles.progressGlow, progressStyle, glowStyle]}
              />
            </View>

            {/* Progress Dots */}
            <View style={styles.progressDots}>
              {[0, 1, 2].map((dot) => (
                <Animated.View
                  key={dot}
                  style={[
                    styles.progressDot,
                    dot <= Math.floor(progress.value * 3) &&
                      styles.progressDotActive,
                    {
                      transform: [
                        {
                          scale:
                            dot === Math.floor(progress.value * 3)
                              ? pulseOpacity.value
                              : 1,
                        },
                      ],
                    },
                  ]}
                />
              ))}
            </View>

            {/* Recovery Tips */}
            <Animated.View
              entering={FadeIn.duration(300)}
              exiting={FadeOut.duration(200)}
              key={currentTipIndex}
              style={tipStyle}
            >
              <ThemedText style={styles.recoveryTip}>
                {RECOVERY_TIPS[currentTipIndex]}
              </ThemedText>
            </Animated.View>
          </View>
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
    alignItems: "center",
    justifyContent: "center",
    gap: 50,
    paddingHorizontal: 28,
  },
  iconWrapper: {
    position: "relative",
    width: 140,
    height: 140,
    alignItems: "center",
    justifyContent: "center",
  },
  outerGlow: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
  },
  iconContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  iconGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 55,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  innerIconContainer: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    alignItems: "center",
    gap: 20,
    width: "100%",
  },
  title: {
    fontSize: 28,
    fontFamily: "Geologica",
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 34,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    textAlign: "center",
    letterSpacing: 0.3,
    lineHeight: 24,
    fontWeight: "500",
  },
  progressContainer: {
    width: "100%",
    paddingHorizontal: 20,
    gap: 20,
    alignItems: "center",
  },
  progressBackground: {
    height: 8,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 4,
    overflow: "hidden",
    width: "100%",
    position: "relative",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#3B82F6",
    borderRadius: 4,
  },
  progressGlow: {
    position: "absolute",
    top: -2,
    bottom: -2,
    backgroundColor: "rgba(59, 130, 246, 0.4)",
    borderRadius: 6,
  },
  progressDots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginTop: 4,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.5)",
  },
  progressDotActive: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
  },
  recoveryTip: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    marginTop: 12,
    letterSpacing: 0.2,
    lineHeight: 22,
    paddingHorizontal: 16,
    fontWeight: "500",
  },
});
