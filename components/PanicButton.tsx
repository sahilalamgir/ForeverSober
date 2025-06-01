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
const PanicButtonModal = ({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [breathingAnimation] = useState(new Animated.Value(1));
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (visible) {
      // Get random message when modal opens
      const randomIndex = Math.floor(
        Math.random() * PANIC_MOTIVATIONAL_MESSAGES.length
      );
      setCurrentMessage(PANIC_MOTIVATIONAL_MESSAGES[randomIndex]);
      setMessageIndex(randomIndex);

      // Start breathing animation
      const breathingLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(breathingAnimation, {
            toValue: 1.2,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(breathingAnimation, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
          }),
        ])
      );
      breathingLoop.start();

      return () => breathingLoop.stop();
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

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.panicModalOverlay}>
        <SafeAreaView style={styles.panicModalSafeArea} edges={["top"]}>
          <View style={styles.panicModalContent}>
            <ScrollView
              contentContainerStyle={styles.scrollContainer}
              showsVerticalScrollIndicator={false}
            >
              {/* Header */}
              <View style={styles.panicModalHeader}>
                <Animated.View
                  style={[
                    styles.panicModalIcon,
                    { transform: [{ scale: breathingAnimation }] },
                  ]}
                >
                  <LinearGradient
                    colors={["#EF4444", "#DC2626", "#B91C1C"]}
                    style={styles.panicIconGradient}
                  >
                    <MaterialCommunityIcons
                      name="shield-check"
                      size={32}
                      color="#FFFFFF"
                    />
                  </LinearGradient>
                </Animated.View>

                <ThemedText style={styles.panicModalTitle}>
                  You are in Control
                </ThemedText>

                <ThemedText style={styles.panicModalSubtitle}>
                  I want you to take 5 deep breaths.
                </ThemedText>
              </View>

              {/* Motivational Message */}
              <View style={styles.panicMessageContainer}>
                <ThemedText style={styles.panicMessage}>
                  {currentMessage}
                </ThemedText>
              </View>

              {/* Action Buttons */}
              <View style={styles.panicModalActions}>
                <TouchableOpacity
                  style={styles.newMessageButton}
                  onPress={getNewMessage}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={["#3B82F6", "#2563EB"]}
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
                  style={styles.panicCloseButton}
                  onPress={handleClose}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={["#10B981", "#059669"]}
                    style={styles.panicCloseGradient}
                  >
                    <MaterialCommunityIcons
                      name="check-circle"
                      size={20}
                      color="#FFFFFF"
                    />
                    <ThemedText style={styles.panicCloseText}>
                      I'm Ready
                    </ThemedText>
                  </LinearGradient>
                </TouchableOpacity>
              </View>

              {/* Emergency Resources */}
              <View style={styles.emergencyResourcesSection}>
                <ThemedText style={styles.emergencyResourcesTitle}>
                  Need More Support?
                </ThemedText>

                <View style={styles.emergencyResourcesList}>
                  <TouchableOpacity style={styles.emergencyResource}>
                    <MaterialCommunityIcons
                      name="phone"
                      size={20}
                      color="#10B981"
                    />
                    <ThemedText style={styles.emergencyResourceText}>
                      SAMHSA Helpline: 1-800-662-4357
                    </ThemedText>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.emergencyResource}>
                    <MaterialCommunityIcons
                      name="web"
                      size={20}
                      color="#3B82F6"
                    />
                    <ThemedText style={styles.emergencyResourceText}>
                      Crisis Text Line: Text HOME to 741741
                    </ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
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
  // Panic Button Modal Styles
  panicModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  panicModalSafeArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  panicModalContent: {
    backgroundColor: "#1F2937",
    borderRadius: 24,
    width: "100%",
    maxWidth: 400,
    maxHeight: "90%", // Increased max height
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  scrollContainer: {
    padding: 32,
    paddingBottom: 40, // Extra bottom padding
  },
  panicModalHeader: {
    alignItems: "center",
    marginBottom: 32,
    paddingTop: 8, // Add top padding to prevent cutoff
  },
  panicModalIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  panicIconGradient: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  panicModalTitle: {
    fontSize: 26, // Slightly smaller to prevent cutoff
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
    lineHeight: 32,
  },
  panicModalSubtitle: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 24,
  },
  panicMessageContainer: {
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  panicMessage: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 26,
  },
  panicModalActions: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  newMessageButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  newMessageGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24, // Increased horizontal padding
  },
  newMessageText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
  panicCloseButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  panicCloseGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  panicCloseText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
  emergencyResourcesSection: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
  },
  emergencyResourcesTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  emergencyResourcesList: {
    gap: 12,
  },
  emergencyResource: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  emergencyResourceText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "500",
    flex: 1,
  },
});
