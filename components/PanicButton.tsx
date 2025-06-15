import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  Modal,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ThemedText } from "./ThemedText";

const { height, width } = Dimensions.get("window");

// Motivational messages for the panic button
const PANIC_MOTIVATIONAL_MESSAGES = [
  "You are stronger than this moment. This craving will pass, but your sobriety is permanent if you choose it to be.",
  "Remember why you started: your health, your family, your future. Those reasons are still here.",
  "Every second you resist is a victory. You're building the person you want to become.",
  "This urge is temporary, but the regret of giving in lasts much longer. Stay strong.",
  "You've already proven you can do this. Look how far you've come. Don't throw it away for a moment of weakness.",
  "Your future self is counting on the decision you make right now. Make them proud.",
  "Pain is temporary, but quitting lasts forever. Push through this moment.",
  "You didn't come this far just to come this far. Keep going.",
  "The person you're becoming is worth more than the temporary relief you think you need.",
  "Champions are made when nobody's watching. This is your moment to be a champion.",
  "You have two choices: give up or get up. Choose to get up.",
  "Strength doesn't come from what you can do. It comes from overcoming the things you thought you couldn't.",
  "Your sobriety is a gift to yourself and everyone who loves you. Don't take it back.",
  "This feeling will pass. Your commitment to yourself doesn't have to.",
  "You are not your urges. You are your choices. Choose wisely.",
  "Every day sober is a day you chose yourself over your addiction. Choose yourself again.",
  "The hardest battles are given to the strongest soldiers. You can handle this.",
  "Recovery isn't about perfection. It's about progress. Keep moving forward.",
  "You've survived 100% of your worst days so far. You'll survive this one too.",
  "Your sobriety journey is proof of your incredible strength. Trust in that strength now.",
];

// Panic Button Modal Component
export const PanicButtonModal = ({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [breathingAnimation] = useState(new Animated.Value(1));
  const [messageIndex, setMessageIndex] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [glowAnim] = useState(new Animated.Value(0));
  const [particleAnim] = useState(new Animated.Value(0));

  // Exercise states
  const [currentExercise, setCurrentExercise] = useState<
    "message" | "5-4-3-2-1" | "breathing"
  >("message");
  const [groundingStep, setGroundingStep] = useState(0);

  // Breathing exercise states
  const [breathingCycle, setBreathingCycle] = useState(0);
  const [breathingPhase, setBreathingPhase] = useState<"inhale" | "exhale">(
    "inhale"
  );
  const [breathingTimer, setBreathingTimer] = useState(4);
  const [breathingComplete, setBreathingComplete] = useState(false);

  // Breathing animations
  const [breathingCircleScale] = useState(new Animated.Value(1));
  const [breathingProgressAnim] = useState(new Animated.Value(0));
  const [breathingColorAnim] = useState(new Animated.Value(0));

  const groundingSteps = [
    {
      count: 5,
      sense: "see",
      instruction: "Name 5 things you can see around you",
    },
    { count: 4, sense: "touch", instruction: "Name 4 things you can touch" },
    { count: 3, sense: "hear", instruction: "Name 3 things you can hear" },
    { count: 2, sense: "smell", instruction: "Name 2 things you can smell" },
    { count: 1, sense: "taste", instruction: "Name 1 thing you can taste" },
  ];

  useEffect(() => {
    if (visible) {
      // Get random message when modal opens
      const randomIndex = Math.floor(
        Math.random() * PANIC_MOTIVATIONAL_MESSAGES.length
      );
      setCurrentMessage(PANIC_MOTIVATIONAL_MESSAGES[randomIndex]);
      setMessageIndex(randomIndex);

      // Start entrance animations
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();

      // Start breathing animation
      const breathingLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(breathingAnimation, {
            toValue: 1.2,
            duration: 4000,
            useNativeDriver: true,
          }),
          Animated.timing(breathingAnimation, {
            toValue: 1,
            duration: 4000,
            useNativeDriver: true,
          }),
        ])
      );
      breathingLoop.start();

      // Start glow animation
      const glowLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 3000,
            useNativeDriver: true,
          }),
        ])
      );
      glowLoop.start();

      // Start particle animation
      const particleLoop = Animated.loop(
        Animated.timing(particleAnim, {
          toValue: 1,
          duration: 20000,
          useNativeDriver: true,
        })
      );
      particleLoop.start();

      return () => {
        breathingLoop.stop();
        glowLoop.stop();
        particleLoop.stop();
      };
    } else {
      // Reset animations and states when modal closes
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.8);
      glowAnim.setValue(0);
      particleAnim.setValue(0);
      setCurrentExercise("message");
      setGroundingStep(0);
      resetBreathingExercise();
    }
  }, [visible]);

  const getNewMessage = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * PANIC_MOTIVATIONAL_MESSAGES.length);
    } while (
      newIndex === messageIndex &&
      PANIC_MOTIVATIONAL_MESSAGES.length > 1
    );

    setMessageIndex(newIndex);
    setCurrentMessage(PANIC_MOTIVATIONAL_MESSAGES[newIndex]);
  };

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
  };

  const startGroundingExercise = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCurrentExercise("5-4-3-2-1");
    setGroundingStep(0);
  };

  const startBreathingExercise = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCurrentExercise("breathing");
    resetBreathingExercise();
  };

  const resetBreathingExercise = () => {
    setBreathingCycle(0);
    setBreathingPhase("inhale");
    setBreathingTimer(4);
    setBreathingComplete(false);
  };

  // Breathing exercise timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (currentExercise === "breathing" && !breathingComplete) {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          if (prev <= 1) {
            // Switch phase or complete cycle
            if (breathingPhase === "inhale") {
              setBreathingPhase("exhale");
              return 4;
            } else {
              // Complete a cycle
              const nextCycle = breathingCycle + 1;
              if (nextCycle >= 5) {
                // All cycles complete
                setBreathingComplete(true);
                Haptics.notificationAsync(
                  Haptics.NotificationFeedbackType.Success
                );
                setTimeout(() => {
                  setCurrentExercise("message");
                }, 2000);
                return 0;
              } else {
                setBreathingCycle(nextCycle);
                setBreathingPhase("inhale");
                return 4;
              }
            }
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentExercise, breathingPhase, breathingCycle, breathingComplete]);

  const nextGroundingStep = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (groundingStep < groundingSteps.length - 1) {
      setGroundingStep((prev) => prev + 1);
    } else {
      setCurrentExercise("message");
    }
  };

  // Create floating particles
  const renderFloatingParticles = () => {
    return Array.from({ length: 12 }, (_, index) => {
      const delay = index * 1666;
      const translateY = particleAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [height + 50, -100],
      });

      const translateX = particleAnim.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [
          Math.random() * 60 - 30,
          Math.random() * 120 - 60,
          Math.random() * 60 - 30,
        ],
      });

      const opacity = particleAnim.interpolate({
        inputRange: [0, 0.1, 0.9, 1],
        outputRange: [0, 0.4, 0.4, 0],
      });

      const scale = particleAnim.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.5, 1.2, 0.5],
      });

      return (
        <Animated.View
          key={index}
          style={[
            styles.floatingParticle,
            {
              left: Math.random() * (width - 20),
              opacity,
              transform: [
                { translateY },
                { translateX },
                { scale },
                {
                  rotate: particleAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0deg", "360deg"],
                  }),
                },
              ],
            },
          ]}
        />
      );
    });
  };

  const renderMessageView = () => (
    <>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.iconWrapper}>
          <Animated.View
            style={[
              styles.iconContainer,
              { transform: [{ scale: breathingAnimation }] },
            ]}
          >
            <LinearGradient
              colors={["#3B82F6", "#2563EB", "#1D4ED8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.iconGradient}
            >
              <MaterialCommunityIcons name="shield" size={28} color="#FFFFFF" />
            </LinearGradient>
          </Animated.View>

          {/* Glow Effect */}
          <Animated.View
            style={[
              styles.iconGlow,
              {
                opacity: glowAnim,
                transform: [{ scale: breathingAnimation }],
              },
            ]}
          />
        </View>

        <View style={styles.heroTextContainer}>
          <ThemedText style={styles.modernTitle}>
            You're Safe & Strong
          </ThemedText>

          <ThemedText style={styles.modernSubtitle}>
            Take a moment to breathe deeply.{"\n"}You've got this.
          </ThemedText>
        </View>
      </View>

      {/* Message Card */}
      <View style={styles.modernMessageContainer}>
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.15)",
            "rgba(59, 130, 246, 0.08)",
            "rgba(16, 185, 129, 0.05)",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.modernMessageGradient}
        >
          {/* Quote decoration */}
          <View style={styles.quoteDecoration}>
            <MaterialCommunityIcons
              name="format-quote-open"
              size={24}
              color="#3B82F6"
              style={styles.modernQuoteIcon}
            />
          </View>

          <ThemedText style={styles.modernMessage}>{currentMessage}</ThemedText>

          {/* Bottom quote */}
          <View style={styles.quoteDecorationBottom}>
            <MaterialCommunityIcons
              name="format-quote-close"
              size={20}
              color="#10B981"
              style={styles.modernQuoteIconBottom}
            />
          </View>
        </LinearGradient>
      </View>

      {/* Action Buttons */}
      <View style={styles.modernButtonContainer}>
        <TouchableOpacity
          style={styles.modernButton}
          onPress={getNewMessage}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#3B82F6", "#2563EB"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modernButtonGradient}
          >
            <MaterialCommunityIcons
              name="refresh-circle"
              size={20}
              color="#FFFFFF"
            />
            <ThemedText style={styles.modernButtonText}>New Message</ThemedText>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.modernButton}
          onPress={handleClose}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#10B981", "#059669"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modernButtonGradient}
          >
            <MaterialCommunityIcons
              name="heart-circle"
              size={20}
              color="#FFFFFF"
            />
            <ThemedText style={styles.modernButtonText}>
              I'm Feeling Better
            </ThemedText>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Exercise Cards */}
      <View style={styles.exerciseCardsContainer}>
        <ThemedText style={styles.exerciseSectionTitle}>
          Guided Exercises
        </ThemedText>

        <View style={styles.exerciseCardsRow}>
          <TouchableOpacity
            style={styles.exerciseCard}
            onPress={startGroundingExercise}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["rgba(59, 130, 246, 0.2)", "rgba(59, 130, 246, 0.1)"]}
              style={styles.exerciseCardGradient}
            >
              <MaterialCommunityIcons
                name="eye-outline"
                size={24}
                color="#3B82F6"
              />
              <ThemedText style={styles.exerciseCardTitle}>
                5-4-3-2-1 Grounding
              </ThemedText>
              <MaterialCommunityIcons
                name="arrow-right"
                size={20}
                color="#3B82F6"
                style={styles.exerciseCardArrowIcon}
              />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.exerciseCard}
            onPress={startBreathingExercise}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["rgba(16, 185, 129, 0.2)", "rgba(16, 185, 129, 0.1)"]}
              style={styles.exerciseCardGradient}
            >
              <MaterialCommunityIcons name="lungs" size={24} color="#10B981" />
              <ThemedText style={styles.exerciseCardTitle}>
                4-4 Breathing
              </ThemedText>
              <MaterialCommunityIcons
                name="arrow-right"
                size={20}
                color="#10B981"
                style={styles.exerciseCardArrowIcon}
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );

  const renderGroundingExercise = () => {
    const currentStep = groundingSteps[groundingStep];
    return (
      <>
        <View style={styles.exerciseHeader}>
          <TouchableOpacity
            onPress={() => setCurrentExercise("message")}
            style={styles.backButton}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <View style={styles.backButtonContainer}>
              <MaterialCommunityIcons
                name="arrow-left"
                size={24}
                color="#3B82F6"
              />
            </View>
          </TouchableOpacity>
          <ThemedText style={styles.exerciseTitle}>
            5-4-3-2-1 Grounding
          </ThemedText>
        </View>

        <View style={styles.exerciseContent}>
          <View style={styles.stepIndicator}>
            <ThemedText style={styles.stepNumber}>
              {currentStep.count}
            </ThemedText>
          </View>

          <ThemedText style={styles.exerciseInstruction}>
            {currentStep.instruction}
          </ThemedText>

          <View style={styles.progressContainer}>
            {groundingSteps.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  index <= groundingStep && styles.progressDotActive,
                ]}
              />
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={nextGroundingStep}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#8B5CF6", "#7C3AED", "#6D28D9"]}
            style={styles.buttonGradient}
          >
            <ThemedText style={styles.enhancedButtonText}>
              {groundingStep < groundingSteps.length - 1 ? "Next" : "Complete"}
            </ThemedText>
            <MaterialCommunityIcons
              name={
                groundingStep < groundingSteps.length - 1
                  ? "arrow-right"
                  : "check"
              }
              size={18}
              color="#FFFFFF"
            />
          </LinearGradient>
        </TouchableOpacity>
      </>
    );
  };

  const renderBreathingExercise = () => {
    const totalCycles = 5;
    const progress = (breathingCycle / totalCycles) * 100;

    return (
      <>
        <View style={styles.exerciseHeader}>
          <TouchableOpacity
            onPress={() => setCurrentExercise("message")}
            style={styles.backButton}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <View style={styles.backButtonContainer}>
              <MaterialCommunityIcons
                name="arrow-left"
                size={24}
                color="#10B981"
              />
            </View>
          </TouchableOpacity>
          <ThemedText style={styles.exerciseTitle}>
            4-4 Breathing Exercise
          </ThemedText>
        </View>

        <View style={styles.exerciseContent}>
          {!breathingComplete ? (
            <>
              <View style={styles.breathingIndicator}>
                <ThemedText style={styles.breathingTimer}>
                  {breathingTimer}
                </ThemedText>
              </View>

              <ThemedText style={styles.breathingPhase}>
                {breathingPhase === "inhale" ? "Breathe In" : "Breathe Out"}
              </ThemedText>

              <ThemedText style={styles.breathingInstruction}>
                Cycle {breathingCycle + 1} of {totalCycles}
              </ThemedText>

              <View style={styles.progressContainer}>
                {Array.from({ length: totalCycles }, (_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.progressDot,
                      index < breathingCycle && styles.progressDotActive,
                      index === breathingCycle && styles.progressDotCurrent,
                    ]}
                  />
                ))}
              </View>
            </>
          ) : (
            <>
              <View style={styles.completionIndicator}>
                <MaterialCommunityIcons
                  name="check-circle"
                  size={64}
                  color="#10B981"
                />
              </View>
              <ThemedText style={styles.completionText}>Well Done!</ThemedText>
              <ThemedText style={styles.completionSubtext}>
                You've completed the breathing exercise
              </ThemedText>
            </>
          )}
        </View>
      </>
    );
  };

  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <View style={styles.appThemeModalContainer}>
        {/* Layered Background Gradients - matching app theme */}
        <LinearGradient
          colors={["#0A0F1C", "#0F172A", "#1E293B"]}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.1)",
            "transparent",
            "rgba(16, 185, 129, 0.1)",
          ]}
          style={StyleSheet.absoluteFill}
        />

        {/* Floating Particles */}
        {renderFloatingParticles()}

        {/* Radial Glow Effects */}
        <View style={styles.radialGlow1} />
        <View style={styles.radialGlow2} />

        {/* Content */}
        <Animated.View
          style={[
            styles.appThemeModalContent,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {currentExercise === "message" && renderMessageView()}
          {currentExercise === "5-4-3-2-1" && renderGroundingExercise()}
          {currentExercise === "breathing" && renderBreathingExercise()}
        </Animated.View>
      </View>
    </Modal>
  );
};

// Main Panic Button Component
export const PanicButton = () => {
  const [showPanicModal, setShowPanicModal] = useState(false);
  const [panicButtonPulse] = useState(new Animated.Value(1));

  useEffect(() => {
    // Panic button pulse animation
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(panicButtonPulse, {
          toValue: 1.1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(panicButtonPulse, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();

    return () => pulseAnimation.stop();
  }, []);

  const handlePanicButton = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setShowPanicModal(true);
  };

  return (
    <>
      {/* Floating Panic Button */}
      <Animated.View
        style={[
          styles.panicButton,
          { transform: [{ scale: panicButtonPulse }] },
        ]}
      >
        <TouchableOpacity
          style={styles.panicButtonTouchable}
          onPress={handlePanicButton}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#EF4444", "#DC2626", "#B91C1C"]}
            style={styles.panicButtonGradient}
          >
            <MaterialCommunityIcons
              name="alert-circle"
              size={24}
              color="#FFFFFF"
            />
            <ThemedText style={styles.panicButtonText}>PANIC BUTTON</ThemedText>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Panic Modal */}
      <PanicButtonModal
        visible={showPanicModal}
        onClose={() => setShowPanicModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  panicButton: {
    position: "absolute",
    bottom: 100, // Position above the tab bar
    left: "50%", // Center horizontally
    marginLeft: -140, // Half of button width for centering
    width: 280,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
    zIndex: 1000, // Ensure it's above other elements
  },
  panicButtonTouchable: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 28, // Add border radius here too
  },
  panicButtonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    borderRadius: 28, // Add border radius to gradient as well
  },
  panicButtonText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  // App Theme Modal Styles
  appThemeModalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  appThemeModalContent: {
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    padding: 32,
    borderRadius: 24,
    width: "100%",
    maxWidth: 400,
    maxHeight: "90%",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 20,
    backdropFilter: "blur(10px)",
  },

  // Radial Glow Effects
  radialGlow1: {
    position: "absolute",
    top: "20%",
    left: "10%",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    opacity: 0.6,
  },
  radialGlow2: {
    position: "absolute",
    bottom: "30%",
    right: "15%",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(16, 185, 129, 0.08)",
    opacity: 0.4,
  },

  // Header Styles
  enhancedHeader: {
    alignItems: "center",
    marginBottom: 24,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  iconGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  enhancedTitle: {
    fontSize: 26,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center",
    lineHeight: 32,
    letterSpacing: 0.5,
  },
  enhancedSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 24,
    letterSpacing: 0.3,
  },

  // Message Styles
  enhancedMessageBox: {
    marginBottom: 28,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  messageGradient: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  quoteIcon: {
    alignSelf: "flex-start",
    marginBottom: 8,
    opacity: 0.7,
  },
  enhancedMessage: {
    fontSize: 17,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 26,
    letterSpacing: 0.3,
  },

  // Button Styles
  enhancedButtonContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
    width: "100%",
  },
  enhancedButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  enhancedButtonText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  // Exercise Button Styles
  exerciseButtonContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
    width: "100%",
  },
  exerciseButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  exerciseButtonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  exerciseButtonText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  // Exercise Screen Styles
  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    width: "100%",
    position: "relative",
    minHeight: 40,
  },
  backButton: {
    position: "absolute",
    left: 0,
    top: 0,
    zIndex: 10,
    padding: 4,
  },
  backButtonContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  exerciseTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
    flex: 1,
    textAlign: "center",
    paddingHorizontal: 50, // Add padding to avoid overlap with back button
  },

  // Grounding Exercise Styles
  exerciseContent: {
    marginBottom: 32,
    alignItems: "center",
  },
  stepIndicator: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },
  stepNumber: {
    fontSize: 36,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 40,
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  exerciseInstruction: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 26,
    letterSpacing: 0.3,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  progressContainer: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  progressDotActive: {
    backgroundColor: "#8B5CF6",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 4,
  },
  progressDotCurrent: {
    backgroundColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 4,
  },
  nextButton: {
    width: "100%",
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },

  // Exercise Cards Styles
  exerciseCardsContainer: {
    width: "100%",
    marginTop: 8,
    gap: 12,
  },
  exerciseCardsRow: {
    flexDirection: "column",
    gap: 12,
    width: "100%",
  },
  exerciseCard: {
    width: "100%",
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  exerciseCardGradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  exerciseCardContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  exerciseCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  exerciseCardArrowIcon: {
    opacity: 0.7,
  },
  exerciseCardTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.4,
    flex: 1,
    marginLeft: 10,
  },
  exerciseCardSubtitle: {
    display: "none",
  },
  exerciseSectionTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
    marginBottom: 16,
    textAlign: "center",
  },

  // Hero Section Styles
  heroSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  iconWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  iconGlow: {
    position: "absolute",
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    opacity: 0.5,
    transform: [{ scale: 1.2 }],
  },
  heroTextContainer: {
    alignItems: "center",
  },
  modernTitle: {
    fontSize: 26,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center",
    lineHeight: 32,
    letterSpacing: 0.5,
  },
  modernSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 24,
    letterSpacing: 0.3,
  },

  // Message Card Styles
  modernMessageContainer: {
    marginBottom: 28,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  modernMessageGradient: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  modernMessage: {
    fontSize: 17,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 26,
    letterSpacing: 0.3,
  },
  quoteDecoration: {
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  modernQuoteIcon: {
    opacity: 0.7,
  },
  quoteDecorationBottom: {
    alignSelf: "flex-end",
    marginTop: 12,
  },
  modernQuoteIconBottom: {
    opacity: 0.7,
  },

  // Action Buttons Styles
  modernButtonContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
    width: "100%",
  },
  modernButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  modernButtonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  modernButtonText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  // Breathing Exercise Styles
  breathingIndicator: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },
  breathingTimer: {
    fontSize: 42,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 48,
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  breathingPhase: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 30,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  breathingInstruction: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 22,
    letterSpacing: 0.3,
    marginBottom: 20,
  },
  completionIndicator: {
    marginBottom: 20,
    alignItems: "center",
  },
  completionText: {
    fontSize: 28,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 34,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  completionSubtext: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 22,
    letterSpacing: 0.3,
  },

  // Floating Particles
  floatingParticle: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
  },
});
