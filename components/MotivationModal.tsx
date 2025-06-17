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

// Softer motivational messages for daily encouragement
const GENTLE_MOTIVATIONAL_MESSAGES = [
  "Every day you choose sobriety is a day you choose yourself. You deserve this peace.",
  "Your journey is unique and beautiful. Take it one moment at a time.",
  "You are healing, growing, and becoming the person you were meant to be.",
  "Today is a fresh start. Yesterday's challenges don't define today's possibilities.",
  "Your strength grows with each passing day. You're doing better than you think.",
  "Recovery is not about perfection; it's about progress and self-compassion.",
  "Each sober day is a gift you give to yourself and those who love you.",
  "You have the power to create the life you want. Trust in your journey.",
  "Be proud of how far you've come. You're stronger than you were yesterday.",
  "Today, choose kindness toward yourself. You're worthy of love and respect.",
  "Your commitment to sobriety is an act of self-love. Honor that choice.",
  "Every small step forward is worth celebrating. You matter.",
  "You're not just surviving; you're thriving. Keep nurturing your growth.",
  "Your sobriety is creating space for joy, peace, and authentic connections.",
  "Trust the process. Your dedication to recovery is transforming your life.",
  "You are exactly where you need to be on your healing journey.",
  "Each day sober is a victory. Celebrate your progress, no matter how small.",
  "Your future self is grateful for the choices you're making today.",
  "Recovery gives you the opportunity to write a new chapter of your story.",
  "You deserve a life filled with peace, happiness, and authentic joy.",
];

interface MotivationModalProps {
  visible: boolean;
  onClose: () => void;
}

export const MotivationModal = ({ visible, onClose }: MotivationModalProps) => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [glowAnimation] = useState(new Animated.Value(0));
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (visible) {
      // Get random message when modal opens
      const randomIndex = Math.floor(
        Math.random() * GENTLE_MOTIVATIONAL_MESSAGES.length
      );
      setCurrentMessage(GENTLE_MOTIVATIONAL_MESSAGES[randomIndex]);
      setMessageIndex(randomIndex);

      // Start gentle glow animation
      const glowLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnimation, {
            toValue: 1,
            duration: 4000,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnimation, {
            toValue: 0,
            duration: 4000,
            useNativeDriver: false,
          }),
        ])
      );
      glowLoop.start();

      return () => glowLoop.stop();
    }
  }, [visible]);

  const getNewMessage = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    let newIndex;
    do {
      newIndex = Math.floor(
        Math.random() * GENTLE_MOTIVATIONAL_MESSAGES.length
      );
    } while (
      newIndex === messageIndex &&
      GENTLE_MOTIVATIONAL_MESSAGES.length > 1
    );

    setMessageIndex(newIndex);
    setCurrentMessage(GENTLE_MOTIVATIONAL_MESSAGES[newIndex]);
  };

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
  };

  const glowOpacity = glowAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <SafeAreaView style={styles.modalSafeArea} edges={["top", "bottom"]}>
          <View style={styles.modalContent}>
            <ScrollView
              contentContainerStyle={styles.scrollContainer}
              showsVerticalScrollIndicator={false}
            >
              {/* Close button */}
              <TouchableOpacity
                style={styles.closeButtonTop}
                onPress={handleClose}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color="#FFFFFF"
                />
              </TouchableOpacity>

              {/* Header */}
              <View style={styles.modalHeader}>
                <Animated.View
                  style={[styles.modalIcon, { opacity: glowOpacity }]}
                >
                  <LinearGradient
                    colors={['#3B82F6', '#2563EB']}
                    style={styles.iconGradient}
                  >
                    <MaterialCommunityIcons
                      name="heart"
                      size={32}
                      color="#FFFFFF"
                    />
                  </LinearGradient>
                </Animated.View>

                <ThemedText style={styles.modalTitle}>
                  Daily Motivation
                </ThemedText>

                <ThemedText style={styles.modalSubtitle}>
                  A gentle reminder of your strength
                </ThemedText>
              </View>

              {/* Motivational Message */}
              <View style={styles.messageContainer}>
                <MaterialCommunityIcons
                  name="format-quote-open"
                  size={20}
                  color="#3B82F6"
                  style={styles.quoteIcon}
                />
                <ThemedText style={styles.message}>{currentMessage}</ThemedText>
                <MaterialCommunityIcons
                  name="format-quote-close"
                  size={20}
                  color="#3B82F6"
                  style={styles.quoteIconEnd}
                />
              </View>

              {/* Action Buttons */}
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.newMessageButton}
                  onPress={getNewMessage}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['#8B5CF6', '#7C3AED']}
                    style={styles.newMessageGradient}
                  >
                    <MaterialCommunityIcons
                      name="refresh"
                      size={20}
                      color="#FFFFFF"
                    />
                    <ThemedText style={styles.newMessageText}>
                      New Message
                    </ThemedText>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={handleClose}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['#3B82F6', '#2563EB']}
                    style={styles.closeGradient}
                  >
                    <MaterialCommunityIcons
                      name="heart"
                      size={20}
                      color="#FFFFFF"
                    />
                    <ThemedText style={styles.closeText}>Thank You</ThemedText>
                  </LinearGradient>
                </TouchableOpacity>
              </View>

              {/* Affirmation Section */}
              <View style={styles.affirmationSection}>
                <View style={styles.affirmationHeader}>
                  <MaterialCommunityIcons
                    name="star-outline"
                    size={20}
                    color="#10B981"
                  />
                  <ThemedText style={styles.affirmationTitle}>
                    Today's Affirmation
                  </ThemedText>
                </View>
                <ThemedText style={styles.affirmationText}>
                  "I am worthy of peace, love, and a life free from addiction.
                  Every step I take in sobriety is a step toward the person I
                  want to become."
                </ThemedText>
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalSafeArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  modalContent: {
    backgroundColor: "#1F2937",
    borderRadius: 24,
    width: "100%",
    maxWidth: 400,
    maxHeight: "85%",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  scrollContainer: {
    padding: 28,
    paddingBottom: 32,
  },
  closeButtonTop: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  modalHeader: {
    alignItems: "center",
    marginBottom: 28,
    paddingTop: 20,
  },
  modalIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  iconGradient: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  modalTitle: {
    fontSize: 26,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  modalSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 24,
  },
  messageContainer: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 20,
    padding: 24,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    position: 'relative',
  },
  quoteIcon: {
    position: 'absolute',
    top: 12,
    left: 12,
  },
  quoteIconEnd: {
    position: 'absolute',
    bottom: 12,
    right: 12,
  },
  message: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 26,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  modalActions: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 24,
  },
  newMessageButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  newMessageGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
  },
  newMessageText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
  closeButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  closeGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  closeText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
  affirmationSection: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
  },
  affirmationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    gap: 8,
  },
  affirmationTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "700",
    textAlign: "center",
  },
  affirmationText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 24,
    fontStyle: "italic",
  },
});
