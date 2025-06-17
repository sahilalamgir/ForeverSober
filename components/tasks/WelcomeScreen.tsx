import React, { useEffect, useRef, useState, memo, useCallback, useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";
import * as Haptics from "expo-haptics";
import { FloatingParticles } from "@/components/home/FloatingParticles";

const { width, height } = Dimensions.get("window");

interface WelcomeScreenProps {
  onGenerateTasks: () => void;
  buttonScale: Animated.Value;
  fadeAnim?: Animated.Value;
}

// Memoized background component to prevent re-renders
const BackgroundLayers = memo(() => (
  <>
    {/* Match Home Page Background Colors */}
    <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />

    {/* Base Gradient Layer - matching home */}
    <LinearGradient
      colors={["#0A0F1C", "#0F172A", "#1E293B", "#000000"]}
      locations={[0, 0.3, 0.7, 1]}
      style={StyleSheet.absoluteFill}
    />

    {/* Blue Accent Gradient - matching home */}
    <LinearGradient
      colors={[
        "rgba(59, 130, 246, 0.15)",
        "rgba(59, 130, 246, 0.05)",
        "rgba(79, 70, 229, 0.08)",
        "rgba(59, 130, 246, 0.03)",
        "transparent",
      ]}
      locations={[0, 0.2, 0.5, 0.8, 1]}
      style={StyleSheet.absoluteFill}
    />

    {/* Radial Light Effect - matching home */}
    <LinearGradient
      colors={[
        "rgba(59, 130, 246, 0.08)",
        "rgba(59, 130, 246, 0.04)",
        "transparent",
      ]}
      style={[
        StyleSheet.absoluteFill,
        {
          transform: [{ scale: 1.5 }],
        },
      ]}
    />

    {/* Add Floating Particles like home page */}
    <FloatingParticles />
  </>
));

BackgroundLayers.displayName = 'BackgroundLayers';

// Memoized heart section to prevent re-renders
const HeartSection = memo(({ heartPulse }: { heartPulse: Animated.Value }) => (
  <View style={styles.heartSection}>
    <Animated.View
      style={[
        styles.heartContainer,
        {
          transform: [{ scale: heartPulse }],
        },
      ]}
    >
      <MaterialCommunityIcons name="heart" size={85} color="#3B82F6" />
    </Animated.View>
  </View>
));

HeartSection.displayName = 'HeartSection';

// Memoized greeting section to prevent re-renders
const GreetingSection = memo(({ greetingFade, greeting }: { 
  greetingFade: Animated.Value; 
  greeting: string;
}) => (
  <Animated.View
    style={[
      styles.greetingContainer,
      {
        opacity: greetingFade,
        transform: [
          {
            translateY: greetingFade.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0],
            }),
          },
        ],
      },
    ]}
  >
    <Text style={styles.greeting}>{greeting}</Text>
  </Animated.View>
));

GreetingSection.displayName = 'GreetingSection';

// Memoized date section to prevent re-renders
const DateSection = memo(() => {
  const dateText = useMemo(() => 
    new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    }), []
  );

  return (
    <View style={styles.dateSection}>
      <View style={styles.dateContainer}>
        <Text style={styles.dateText}>{dateText}</Text>
      </View>
    </View>
  );
});

DateSection.displayName = 'DateSection';

// Memoized button section to prevent re-renders
const ButtonSection = memo(({ 
  showButton, 
  buttonOpacity, 
  buttonSlideUp, 
  buttonScale, 
  onPress 
}: {
  showButton: boolean;
  buttonOpacity: Animated.Value;
  buttonSlideUp: Animated.Value;
  buttonScale: Animated.Value;
  onPress: () => void;
}) => {
  if (!showButton) return null;

  return (
    <Animated.View
      style={[
        styles.buttonContainer,
        {
          opacity: buttonOpacity,
          transform: [{ translateY: buttonSlideUp }],
        },
      ]}
    >
      <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
        <TouchableOpacity
          style={styles.generateButton}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#2563EB", "#3B82F6", "#60A5FA"]}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <MaterialCommunityIcons
              name="auto-fix"
              size={22}
              color="#FFFFFF"
            />
            <Text style={styles.buttonText}>Generate Tasks</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
});

ButtonSection.displayName = 'ButtonSection';

const WelcomeScreen: React.FC<WelcomeScreenProps> = memo(({
  onGenerateTasks,
  buttonScale,
  fadeAnim,
}) => {
  const { user } = useAuth();
  const [displayedText, setDisplayedText] = useState("");
  const [showButton, setShowButton] = useState(false);

  // Animation values
  const heartPulse = useRef(new Animated.Value(1)).current;
  const heartGlow = useRef(new Animated.Value(0)).current;
  const greetingFade = useRef(new Animated.Value(0)).current;
  const buttonSlideUp = useRef(new Animated.Value(100)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;

  // Memoize greeting to prevent recalculation
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  }, []);

  // Memoize motivational message to prevent recalculation
  const motivationalMessage = useMemo(() => {
    const userName = user?.name?.split(" ")[0] || "friend";
    return `Hey, ${userName}, we are so proud of you. We are committed to helping you stay sober. Let's continue with getting today's tasks.`;
  }, [user?.name]);

  // Memoized callback for button press
  const handleGenerateTasks = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onGenerateTasks();
  }, [onGenerateTasks]);

  // Memoized callback for button animation
  const showButtonAnimation = useCallback(() => {
    Animated.parallel([
      Animated.timing(buttonSlideUp, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(buttonOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [buttonSlideUp, buttonOpacity]);

  // Memoized callback for starting animations
  const startAnimations = useCallback(() => {
    // Heart pulsing with glow
    const heartAnimation = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(heartPulse, {
            toValue: 1.2,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(heartGlow, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(heartPulse, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(heartGlow, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    heartAnimation.start();
  }, [heartPulse, heartGlow]);

  useEffect(() => {
    // Start all animations
    startAnimations();

    // Optimized typewriter effect with smoother character-by-character typing
    let index = 0;
    let animationFrameId: number;
    let timeoutId: NodeJS.Timeout;

    const typeWriter = () => {
      if (index < motivationalMessage.length) {
        // Type one character at a time for smoothest effect
        const nextIndex = index + 1;
        
        // Use requestAnimationFrame for smoother updates
        animationFrameId = requestAnimationFrame(() => {
          setDisplayedText(motivationalMessage.slice(0, nextIndex));
        });
        
        index = nextIndex;

        // Reduced haptic feedback - only on word boundaries and less frequent
        if (motivationalMessage[index - 1] === ' ' && Math.random() > 0.7) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }

        // Consistent timing for smoother animation (25ms per character for slower typing)
        timeoutId = setTimeout(typeWriter, 25);
      } else {
        // Final completion vibration
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        // Show button after text is complete
        setTimeout(() => {
          setShowButton(true);
          showButtonAnimation();
        }, 800);
      }
    };

    // Start greeting animation first
    setTimeout(() => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      Animated.timing(greetingFade, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();

      // Start typewriter after greeting appears
      setTimeout(typeWriter, 500);
    }, 1000);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [motivationalMessage, startAnimations, showButtonAnimation, greetingFade]);

  return (
    <View style={styles.fullScreenContainer}>
      {/* Memoized background layers */}
      <BackgroundLayers />

      {/* Main Content */}
      <View style={styles.contentContainer}>
        {/* Heart and Greeting Section - Moved to Top */}
        <View style={styles.topSection}>
          {/* Memoized Heart Icon */}
          <HeartSection heartPulse={heartPulse} />

          {/* Memoized Clean Greeting */}
          <GreetingSection greetingFade={greetingFade} greeting={greeting} />
        </View>

        {/* Center Message Section */}
        <View style={styles.centerSection}>
          <View style={styles.messageContainer}>
            <Text style={styles.motivationalMessage}>{displayedText}</Text>
          </View>

          {/* Memoized Date - Centered between message and button */}
          <DateSection />
        </View>
      </View>

      {/* Memoized Button Section */}
      <ButtonSection
        showButton={showButton}
        buttonOpacity={buttonOpacity}
        buttonSlideUp={buttonSlideUp}
        buttonScale={buttonScale}
        onPress={handleGenerateTasks}
      />
    </View>
  );
});

WelcomeScreen.displayName = 'WelcomeScreen';

const styles = StyleSheet.create({
  fullScreenContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: width,
    height: height,
    zIndex: 1000,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingTop: 100,
    paddingBottom: 120,
    zIndex: 10,
  },
  topSection: {
    alignItems: "center",
    marginBottom: 70,
    paddingTop: 30,
  },
  heartSection: {
    marginBottom: 35,
  },
  heartContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  greetingContainer: {
    marginBottom: 0,
  },
  greeting: {
    fontSize: 36,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 1.5,
    marginBottom: 8,
    textShadowColor: "rgba(59, 130, 246, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  centerSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
    marginTop: -160,
  },
  messageContainer: {
    justifyContent: "center",
    marginBottom: 40,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  motivationalMessage: {
    fontSize: 20,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "500",
    lineHeight: 30,
    letterSpacing: 0.6,
  },
  dateSection: {
    alignItems: "center",
    marginBottom: 0,
    marginTop: 0,
  },
  dateContainer: {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    paddingHorizontal: 32,
    paddingVertical: 18,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  dateText: {
    fontSize: 19,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.8,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 100,
    left: 30,
    right: 30,
    alignItems: "center",
    zIndex: 1000,
  },
  generateButton: {
    width: width - 60,
    height: 60,
    borderRadius: 30,
    zIndex: 1000,
    marginBottom: 30,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    borderRadius: 30,
    paddingHorizontal: 25,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontFamily: "RethinkSans",
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  backgroundGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

export default WelcomeScreen;
