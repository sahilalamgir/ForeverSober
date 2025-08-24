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
import { OttoModal } from "./OttoModal";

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
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);
  const [currentMessage, setCurrentMessage] = useState("");
  const [breathingAnimation] = useState(new Animated.Value(1));
  const [messageIndex, setMessageIndex] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [glowAnim] = useState(new Animated.Value(0));
  const [particleAnim] = useState(new Animated.Value(0));

  // Exercise states
  const [currentExercise, setCurrentExercise] = useState<
    "message" | "5-4-3-2-1" | "breathing" | "physical"
  >("message");
  const [groundingStep, setGroundingStep] = useState(0);
  const [breathingStep, setBreathingStep] = useState(0); // 0: inhale, 1: hold1, 2: exhale, 3: hold2
  const [breathingCycle, setBreathingCycle] = useState(0);
  const [physicalStep, setPhysicalStep] = useState(0);
  const [breathingTimer, setBreathingTimer] = useState(3);
  const [isBreathingActive, setIsBreathingActive] = useState(false);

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

  const breathingSteps = [
    { phase: "Inhale", duration: 3, instruction: "Breathe in slowly through your nose" },
    { phase: "Hold", duration: 3, instruction: "Hold your breath gently" },
    { phase: "Exhale", duration: 3, instruction: "Breathe out slowly through your mouth" },
    { phase: "Hold", duration: 3, instruction: "Hold empty lungs gently" },
  ];

  const physicalSteps = [
    { exercise: "Jumping Jacks", count: 20, instruction: "Do 20 jumping jacks to get your blood flowing" },
    { exercise: "Push-ups", count: 10, instruction: "Do 10 push-ups (or wall push-ups if easier)" },
    { exercise: "Wall Sit", count: 30, instruction: "Hold a wall sit for 30 seconds" },
    { exercise: "Hydrate", count: 1, instruction: "Drink a full glass of water" },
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
      setBreathingStep(0);
      setBreathingCycle(0);
      setPhysicalStep(0);
      setBreathingTimer(3);
      setIsBreathingActive(false);
    }
  }, [visible]);

  // Breathing exercise animation effect
  useEffect(() => {
    if (currentExercise === "breathing") {
      const currentStep = breathingSteps[breathingStep];
      const animationValue = currentStep.phase === "Inhale" || currentStep.phase === "Hold" ? 1.3 : 1;
      
      Animated.timing(breathingAnimation, {
        toValue: animationValue,
        duration: currentStep.duration * 1000,
        useNativeDriver: true,
      }).start();
    }
  }, [currentExercise, breathingStep]);

  // Breathing timer countdown effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (currentExercise === "breathing" && isBreathingActive && breathingTimer > 0) {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          if (prev <= 1) {
            // Timer finished, move to next step
            nextBreathingStep();
            return 3; // Reset timer for next step
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentExercise, isBreathingActive, breathingTimer, breathingStep]);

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

  const handleFeelingBetter = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
    // Small delay to let the panic modal close first, then show recovery modal
    setTimeout(() => {
      setShowRecoveryModal(true);
    }, 300);
  };

  const startGroundingExercise = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCurrentExercise("5-4-3-2-1");
    setGroundingStep(0);
  };

  const startBreathingExercise = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCurrentExercise("breathing");
    setBreathingStep(0);
    setBreathingCycle(0);
    setBreathingTimer(3);
    setIsBreathingActive(true);
  };

  const startPhysicalExercise = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCurrentExercise("physical");
    setPhysicalStep(0);
  };

  const nextGroundingStep = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (groundingStep < groundingSteps.length - 1) {
      setGroundingStep((prev) => prev + 1);
    } else {
      setCurrentExercise("message");
    }
  };

  const nextBreathingStep = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (breathingStep < breathingSteps.length - 1) {
      setBreathingStep((prev) => prev + 1);
      setBreathingTimer(3); // Reset timer for next step
    } else {
      // Complete one cycle, check if we should continue
      const newCycle = breathingCycle + 1;
      setBreathingCycle(newCycle);
      if (newCycle >= 4) { // 4 cycles = about 1 minute
        setCurrentExercise("message");
        setIsBreathingActive(false);
      } else {
        setBreathingStep(0); // Start new cycle
        setBreathingTimer(3); // Reset timer
      }
    }
  };

  const toggleBreathing = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsBreathingActive(!isBreathingActive);
  };

  const nextPhysicalStep = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (physicalStep < physicalSteps.length - 1) {
      setPhysicalStep((prev) => prev + 1);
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
          onPress={handleFeelingBetter}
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
              Feeling Better
            </ThemedText>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Exercise Cards */}
      <View style={styles.exerciseCardsContainer}>
        <ThemedText style={styles.exerciseSectionTitle}>
          Guided Exercises
        </ThemedText>

        <View style={styles.exerciseCardsGrid}>
          {/* 5-4-3-2-1 Grounding */}
          <TouchableOpacity
            style={styles.exerciseCard}
            onPress={startGroundingExercise}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["rgba(59, 130, 246, 0.25)", "rgba(59, 130, 246, 0.15)"]}
              style={styles.exerciseCardGradient}
            >
              <View style={styles.exerciseCardIconContainer}>
                <MaterialCommunityIcons
                  name="eye-outline"
                  size={24}
                  color="#3B82F6"
                />
              </View>
              <ThemedText style={styles.exerciseCardTitle}>
                5-4-3-2-1 Grounding
              </ThemedText>
            </LinearGradient>
          </TouchableOpacity>

          {/* Breathing Exercise */}
          <TouchableOpacity
            style={styles.exerciseCard}
            onPress={startBreathingExercise}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["rgba(16, 185, 129, 0.25)", "rgba(16, 185, 129, 0.15)"]}
              style={styles.exerciseCardGradient}
            >
              <View style={styles.exerciseCardIconContainer}>
                <MaterialCommunityIcons
                  name="meditation"
                  size={24}
                  color="#10B981"
                />
              </View>
              <ThemedText style={styles.exerciseCardTitle}>
                Box Breathing
              </ThemedText>
            </LinearGradient>
          </TouchableOpacity>

          {/* Physical Circuit */}
          <TouchableOpacity
            style={styles.exerciseCard}
            onPress={startPhysicalExercise}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["rgba(139, 92, 246, 0.25)", "rgba(139, 92, 246, 0.15)"]}
              style={styles.exerciseCardGradient}
            >
              <View style={styles.exerciseCardIconContainer}>
                <MaterialCommunityIcons
                  name="run"
                  size={24}
                  color="#8B5CF6"
                />
              </View>
              <ThemedText style={styles.exerciseCardTitle}>
                Craving Buster
              </ThemedText>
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
    const currentStep = breathingSteps[breathingStep];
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
            Box Breathing
          </ThemedText>
        </View>

        <View style={styles.breathingExerciseContent}>
          {/* Main Breathing Visualization */}
          <View style={styles.breathingVisualizationContainer}>
            {/* Large Timer Circle */}
            <View style={styles.breathingTimerCircle}>
              <Animated.View
                style={[
                  styles.breathingAnimatedRing,
                  {
                    transform: [{ scale: breathingAnimation }],
                  },
                ]}
              />
              <View style={styles.breathingCenterContent}>
                <ThemedText style={styles.breathingTimerNumber}>
                  {breathingTimer}
                </ThemedText>
                <MaterialCommunityIcons
                  name="meditation"
                  size={20}
                  color="#10B981"
                  style={styles.breathingIcon}
                />
              </View>
            </View>

            {/* Breathing Phase */}
            <View style={styles.breathingPhaseContainer}>
              <ThemedText style={styles.breathingPhaseTitle}>
                {currentStep.phase}
              </ThemedText>
              <ThemedText style={styles.breathingInstruction}>
                {currentStep.instruction}
              </ThemedText>
            </View>
          </View>

          {/* Progress Section */}
          <View style={styles.breathingProgressSection}>
            {/* Cycle Progress */}
            <View style={styles.cycleProgressContainer}>
              <ThemedText style={styles.cycleCounter}>
                Cycle {breathingCycle + 1} of 4
              </ThemedText>
              <View style={styles.cycleProgressBar}>
                <View 
                  style={[
                    styles.cycleProgressFill,
                    { width: `${((breathingCycle + 1) / 4) * 100}%` }
                  ]}
                />
              </View>
            </View>

            {/* Step Indicators */}
            <View style={styles.breathingStepsContainer}>
              <ThemedText style={styles.stepsLabel}>Breathing Steps</ThemedText>
              <View style={styles.breathingStepsIndicator}>
                {breathingSteps.map((step, index) => (
                  <View key={index} style={styles.stepIndicatorContainer}>
                    <View
                      style={[
                        styles.breathingStepDot,
                        index === breathingStep && styles.breathingStepDotActive,
                      ]}
                    />
                    <ThemedText style={[
                      styles.stepLabel,
                      index === breathingStep && styles.stepLabelActive,
                    ]}>
                      {step.phase}
                    </ThemedText>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Control Buttons */}
          <View style={styles.breathingControlsRow}>
            <TouchableOpacity
              style={styles.breathingControlButton}
              onPress={toggleBreathing}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#10B981", "#059669"]}
                style={styles.breathingControlGradient}
              >
                <MaterialCommunityIcons
                  name={isBreathingActive ? "pause" : "play"}
                  size={20}
                  color="#FFFFFF"
                />
                <ThemedText style={styles.breathingControlText}>
                  {isBreathingActive ? "Pause" : "Resume"}
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.breathingNextButton}
              onPress={nextBreathingStep}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#3B82F6", "#2563EB"]}
                style={styles.breathingControlGradient}
              >
                <ThemedText style={styles.breathingControlText}>
                  Next
                </ThemedText>
                <MaterialCommunityIcons
                  name="arrow-right"
                  size={20}
                  color="#FFFFFF"
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <ThemedText style={styles.legalDisclaimer}>
            For relaxation purposes only. Not a medical exercise.
          </ThemedText>
        </View>

        {/* Complete Button */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => {
            setCurrentExercise("message");
            setIsBreathingActive(false);
          }}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#10B981", "#059669", "#047857"]}
            style={styles.buttonGradient}
          >
            <ThemedText style={styles.enhancedButtonText}>
              Complete Exercise
            </ThemedText>
            <MaterialCommunityIcons
              name="check"
              size={18}
              color="#FFFFFF"
            />
          </LinearGradient>
        </TouchableOpacity>
      </>
    );
  };

  const renderPhysicalExercise = () => {
    const currentStep = physicalSteps[physicalStep];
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
                color="#8B5CF6"
              />
            </View>
          </TouchableOpacity>
          <ThemedText style={styles.exerciseTitle}>
            Craving Buster Circuit
          </ThemedText>
        </View>

        <View style={styles.exerciseContent}>
          <View style={styles.physicalIndicator}>
            <MaterialCommunityIcons
              name={
                physicalStep === 0 ? "run" :
                physicalStep === 1 ? "arm-flex" :
                physicalStep === 2 ? "human-handsup" :
                "cup-water"
              }
              size={48}
              color="#8B5CF6"
            />
          </View>

          <ThemedText style={styles.physicalExercise}>
            {currentStep.exercise}
          </ThemedText>

          {currentStep.count > 1 && (
            <ThemedText style={styles.physicalCount}>
              {currentStep.count} {physicalStep === 2 ? "seconds" : "reps"}
            </ThemedText>
          )}

          <ThemedText style={styles.exerciseInstruction}>
            {currentStep.instruction}
          </ThemedText>

          <View style={styles.progressContainer}>
            {physicalSteps.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  index <= physicalStep && styles.progressDotActive,
                ]}
              />
            ))}
          </View>

          <ThemedText style={styles.legalDisclaimer}>
            Only do this if you feel physically able. Stop if you feel dizzy or pain.
          </ThemedText>
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={nextPhysicalStep}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#8B5CF6", "#7C3AED", "#6D28D9"]}
            style={styles.buttonGradient}
          >
            <ThemedText style={styles.enhancedButtonText}>
              {physicalStep < physicalSteps.length - 1 ? "Done" : "Complete"}
            </ThemedText>
            <MaterialCommunityIcons
              name={
                physicalStep < physicalSteps.length - 1
                  ? "check"
                  : "check-all"
              }
              size={18}
              color="#FFFFFF"
            />
          </LinearGradient>
        </TouchableOpacity>
      </>
    );
  };

  return (
    <>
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
            {currentExercise === "physical" && renderPhysicalExercise()}
          </Animated.View>
        </View>
      </Modal>
      
      {/* Recovery Modal - Outside the panic modal */}
      <OttoModal
        visible={showRecoveryModal}
        onClose={() => setShowRecoveryModal(false)}
        imageSource={require("@/assets/images/otto-panic.png")}
        title="Crisis Passed!"
        message="Crisis sailed past ⛵
Remember this calm—you can call on it anytime."
        buttonText="Thank You"
        buttonIcon="heart"
      />
    </>
  );
};

// Main Panic Button Component
export const PanicButton = () => {
  const [showPanicModal, setShowPanicModal] = useState(false);
  const [panicButtonPulse] = useState(new Animated.Value(1));
  const [panicButtonGlow] = useState(new Animated.Value(0));

  useEffect(() => {
    // Enhanced panic button pulse animation
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(panicButtonPulse, {
          toValue: 1.08,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(panicButtonPulse, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );

    // Enhanced glow animation
    const glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(panicButtonGlow, {
          toValue: 1,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(panicButtonGlow, {
          toValue: 0.3,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    );

    pulseAnimation.start();
    glowAnimation.start();

    return () => {
      pulseAnimation.stop();
      glowAnimation.stop();
    };
  }, []);

  const handlePanicButton = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setShowPanicModal(true);
  };

  return (
    <>
      {/* Enhanced Floating Panic Button */}
      <View style={styles.panicButtonContainer}>
        {/* Outer glow effect */}
        <Animated.View
          style={[
            styles.panicButtonOuterGlow,
            {
              opacity: panicButtonGlow,
              transform: [{ scale: panicButtonPulse }],
            },
          ]}
        />
        
        {/* Main button */}
        <Animated.View
          style={[
            styles.panicButton,
            { transform: [{ scale: panicButtonPulse }] },
          ]}
        >
          <TouchableOpacity
            style={styles.panicButtonTouchable}
            onPress={handlePanicButton}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#EF4444", "#DC2626", "#B91C1C"]}
              style={styles.panicButtonGradient}
            >
              {/* Emergency icon */}
              <View style={styles.panicButtonIconContainer}>
                <MaterialCommunityIcons
                  name="shield-alert"
                  size={28}
                  color="#FFFFFF"
                />
              </View>
              
              {/* Button text */}
              <View style={styles.panicButtonTextContainer}>
                <ThemedText style={styles.panicButtonMainText}>NEED HELP</ThemedText>
                <ThemedText style={styles.panicButtonSubText}>Tap for immediate support</ThemedText>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Panic Modal */}
      <PanicButtonModal
        visible={showPanicModal}
        onClose={() => setShowPanicModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  panicButtonContainer: {
    position: "absolute",
    bottom: 130, // Moved down from 100
    left: "50%", // Center horizontally
    marginLeft: -160, // Half of button width for centering
    width: 320,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000, // Ensure it's above other elements
  },
  panicButtonOuterGlow: {
    position: "absolute",
    width: 360,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(239, 68, 68, 0.3)",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  panicButton: {
    width: 320,
    height: 80,
    borderRadius: 40,
    overflow: "hidden",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.6,
    shadowRadius: 25,
    elevation: 18,
  },
  panicButtonTouchable: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
  },
  panicButtonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 40,
  },
  panicButtonIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  panicButtonTextContainer: {
    alignItems: "center",
    flex: 1,
  },
  panicButtonMainText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 1,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  panicButtonSubText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.9)",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 16,
    letterSpacing: 0.3,
    marginTop: 2,
  },

  // App Theme Modal Styles
  appThemeModalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16, // Reduced from 20
    backgroundColor: "transparent",
  },
  appThemeModalContent: {
    backgroundColor: "rgba(15, 23, 42, 0.98)",
    padding: 20, // Reduced from 32
    borderRadius: 24,
    width: "100%",
    maxWidth: 400,
    maxHeight: "88%", // Reduced from 90% to ensure better fit
    justifyContent: "flex-start", // Changed from "center" to avoid overflow
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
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
    width: 60, // Reduced from 72
    height: 60, // Reduced from 72
    borderRadius: 30, // Adjusted for new size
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
    marginBottom: 16, // Reduced from 24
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
    fontSize: 18, // Reduced from 20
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
    marginBottom: 20, // Reduced from 32
    alignItems: "center",
  },
  stepIndicator: {
    width: 80, // Reduced from 100
    height: 80, // Reduced from 100
    borderRadius: 40, // Adjusted for new size
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16, // Reduced from 20
    borderWidth: 3,
    borderColor: "#3B82F6",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },
  stepNumber: {
    fontSize: 28, // Reduced from 36
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 32, // Reduced from 40
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  exerciseInstruction: {
    fontSize: 16, // Reduced from 18
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 22, // Reduced from 26
    letterSpacing: 0.3,
    marginBottom: 16, // Reduced from 20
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
  nextButton: {
    width: "100%",
    height: 48, // Reduced from 56
    borderRadius: 24, // Adjusted for new height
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
    marginTop: 12, // Reduced from 16
    gap: 12, // Reduced from 16
  },
  exerciseCardsGrid: {
    flexDirection: "row",
    gap: 8,
    justifyContent: "space-between",
  },
  exerciseCard: {
    flex: 1,
    height: 80, // Reduced from 90
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  exerciseCardGradient: {
    flex: 1,
    paddingHorizontal: 6, // Reduced from 8
    paddingVertical: 10, // Reduced from 12
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 16,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4, // Reduced from 6
  },
  exerciseCardIconContainer: {
    width: 32, // Reduced from 36
    height: 32, // Reduced from 36
    borderRadius: 16, // Adjusted for new size
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  exerciseCardTitle: {
    fontSize: 10, // Reduced from 11
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.3,
    textAlign: "center",
    lineHeight: 12, // Reduced from 14
  },
  exerciseSectionTitle: {
    fontSize: 18, // Reduced from 20
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 16, // Reduced from 20
    textAlign: "center",
    textShadowColor: "rgba(59, 130, 246, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },

  // Hero Section Styles
  heroSection: {
    alignItems: "center",
    marginBottom: 16, // Reduced from 24
  },
  iconWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12, // Reduced from 16
  },
  iconGlow: {
    position: "absolute",
    width: 60, // Reduced from 72
    height: 60, // Reduced from 72
    borderRadius: 30, // Adjusted for new size
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    opacity: 0.5,
    transform: [{ scale: 1.2 }],
  },
  heroTextContainer: {
    alignItems: "center",
  },
  modernTitle: {
    fontSize: 22, // Reduced from 26
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    marginBottom: 6, // Reduced from 8
    textAlign: "center",
    lineHeight: 28, // Reduced from 32
    letterSpacing: 0.5,
  },
  modernSubtitle: {
    fontSize: 14, // Reduced from 16
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 20, // Reduced from 24
    letterSpacing: 0.3,
  },

  // Message Card Styles
  modernMessageContainer: {
    marginBottom: 20, // Reduced from 28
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
    padding: 20, // Reduced from 24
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
    marginBottom: 20, // Reduced from 24
    width: "100%",
  },
  modernButton: {
    flex: 1,
    height: 48, // Reduced from 56
    borderRadius: 24, // Adjusted for new height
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

  // Single Exercise Card Styles
  singleExerciseCard: {
    width: "100%",
    height: 80,
    borderRadius: 30,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  singleExerciseCardGradient: {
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
  exerciseCardDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
    letterSpacing: 0.3,
  },

  // Breathing Exercise Styles
  breathingExerciseContent: {
    marginBottom: 20, // Reduced from 32
    alignItems: "center",
    width: "100%",
  },
  breathingVisualizationContainer: {
    alignItems: "center",
    marginBottom: 20, // Reduced from 32
  },
  breathingTimerCircle: {
    width: 140, // Reduced from 160
    height: 140, // Reduced from 160
    borderRadius: 70, // Adjusted for new size
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16, // Reduced from 24
    borderWidth: 3,
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
    position: "relative",
  },
  breathingAnimatedRing: {
    position: "absolute",
    width: 120, // Reduced from 140
    height: 120, // Reduced from 140
    borderRadius: 60, // Adjusted for new size
    backgroundColor: "rgba(16, 185, 129, 0.3)",
    borderWidth: 2,
    borderColor: "#10B981",
  },
  breathingCenterContent: {
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
    width: 100, // Reduced from 120
    height: 100, // Reduced from 120
    borderRadius: 50, // Adjusted for new size
  },
  breathingTimerNumber: {
    fontSize: 40, // Reduced from 48
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 48, // Reduced from 56
    includeFontPadding: false,
    textAlignVertical: "center",
    textShadowColor: "rgba(16, 185, 129, 0.5)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  breathingIcon: {
    position: "absolute",
    bottom: 8,
    opacity: 0.6,
  },
  breathingPhaseContainer: {
    alignItems: "center",
  },
  breathingPhaseTitle: {
    fontSize: 20, // Reduced from 24
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "800",
    marginBottom: 6, // Reduced from 8
    textAlign: "center",
    letterSpacing: 0.5,
  },
  breathingInstruction: {
    fontSize: 14, // Reduced from 16
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 20, // Reduced from 22
    letterSpacing: 0.3,
    opacity: 0.9,
  },
  breathingProgressSection: {
    width: "100%",
    marginBottom: 16, // Reduced from 24
    gap: 12, // Reduced from 20
  },
  cycleProgressContainer: {
    alignItems: "center",
    marginBottom: 12, // Reduced from 16
  },
  cycleCounter: {
    fontSize: 14, // Reduced from 16
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6, // Reduced from 8
    letterSpacing: 0.5,
  },
  cycleProgressBar: {
    width: 180, // Reduced from 200
    height: 6, // Reduced from 8
    borderRadius: 3, // Adjusted for new height
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
  },
  cycleProgressFill: {
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 3, // Adjusted for new height
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 4,
  },
  breathingStepsContainer: {
    alignItems: "center",
  },
  stepsLabel: {
    fontSize: 12, // Reduced from 14
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "600",
    marginBottom: 8, // Reduced from 12
    textAlign: "center",
    letterSpacing: 0.3,
  },
  breathingStepsIndicator: {
    flexDirection: "row",
    gap: 12, // Reduced from 16
    justifyContent: "center",
  },
  stepIndicatorContainer: {
    alignItems: "center",
    gap: 6,
  },
  breathingStepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  breathingStepDotActive: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
    transform: [{ scale: 1.2 }],
  },
  stepLabel: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.7)",
    fontWeight: "500",
    textAlign: "center",
    letterSpacing: 0.2,
  },
  stepLabelActive: {
    color: "#10B981",
    fontWeight: "700",
    textShadowColor: "rgba(16, 185, 129, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  breathingControlButton: {
    flex: 1,
    height: 44, // Reduced from 48
    borderRadius: 22, // Adjusted for new height
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  breathingControlGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  breathingControlText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  legalDisclaimer: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 16,
    letterSpacing: 0.3,
    opacity: 0.8,
    paddingHorizontal: 20,
  },

  // Physical Exercise Styles
  physicalIndicator: {
    width: 80, // Reduced from 100
    height: 80, // Reduced from 100
    borderRadius: 40, // Adjusted for new size
    backgroundColor: "rgba(139, 92, 246, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16, // Reduced from 20
    borderWidth: 3,
    borderColor: "#8B5CF6",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },
  physicalExercise: {
    fontSize: 16, // Reduced from 18
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16, // Reduced from 20
  },
  physicalCount: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
    textAlign: "center",
  },

  // Breathing Exercise Styles
  breathingControlsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12, // Reduced from 16
  },
  breathingNextButton: {
    flex: 1,
    height: 44, // Reduced from 48
    borderRadius: 22, // Adjusted for new height
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
});
