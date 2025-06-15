import React, { useState, useRef } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { PanicButtonModal } from "@/components/PanicButton";

export const InlinePanicButton = () => {
  const [showPanicModal, setShowPanicModal] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  
  // Use refs for timing checks to avoid state timing issues
  const isPressedRef = useRef(false);
  const holdTimer = useRef<NodeJS.Timeout | null>(null);
  const vibrationTimer = useRef<NodeJS.Timeout | null>(null);

  // Clear all timers
  const clearAllTimers = () => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
    if (vibrationTimer.current) {
      clearInterval(vibrationTimer.current);
      vibrationTimer.current = null;
    }
  };

  // Start the hold sequence
  const onPressIn = () => {
    console.log("🔴 PANIC: Press IN - Starting hold sequence");
    isPressedRef.current = true;
    
    // Initial press feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Scale down animation
    Animated.timing(scaleAnim, {
      toValue: 0.95,
      duration: 100,
      useNativeDriver: true,
    }).start();

    // Reset and start progress animation
    progressAnim.setValue(0);
    console.log("🔴 PANIC: Starting progress animation");
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false,
    }).start((finished) => {
      console.log("🔴 PANIC: Progress animation finished:", finished);
    });

    // Start vibration pattern
    startVibrationPattern();

    // Set timer to trigger panic mode
    console.log("🔴 PANIC: Setting 2-second timer");
    holdTimer.current = setTimeout(() => {
      console.log("🔴 PANIC: Timer fired! isPressedRef.current:", isPressedRef.current);
      if (isPressedRef.current) {
        console.log("🔴 PANIC: Triggering panic mode!");
        triggerPanicMode();
      } else {
        console.log("🔴 PANIC: Timer fired but not pressed anymore");
      }
    }, 2000);
  };

  // Stop the hold sequence
  const onPressOut = () => {
    console.log("🔴 PANIC: Press OUT - Stopping hold sequence");
    isPressedRef.current = false;
    
    // Clear all timers
    clearAllTimers();

    // Scale back up
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();

    // Reset progress
    Animated.timing(progressAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  // Vibration pattern during hold
  const startVibrationPattern = () => {
    clearAllTimers(); // Clear existing vibration timer
    
    vibrationTimer.current = setInterval(() => {
      if (isPressedRef.current) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else {
        if (vibrationTimer.current) {
          clearInterval(vibrationTimer.current);
          vibrationTimer.current = null;
        }
      }
    }, 500);
  };

  // Trigger panic mode
  const triggerPanicMode = () => {
    console.log("🔴 PANIC: PANIC MODE TRIGGERED!");
    
    // Clear all timers immediately
    clearAllTimers();
    
    // Reset pressed state
    isPressedRef.current = false;

    // Strong success vibration
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    // Scale back to normal
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
    
    // Reset progress
    progressAnim.setValue(0);
    
    // Show modal
    console.log("🔴 PANIC: Showing panic modal");
    setShowPanicModal(true);
  };

  // Test function to trigger modal immediately (for debugging)
  const testModal = () => {
    console.log("🔴 TEST: Triggering modal immediately");
    setShowPanicModal(true);
  };

  // Add console log to track modal state
  React.useEffect(() => {
    console.log("🔴 MODAL STATE CHANGED:", showPanicModal);
  }, [showPanicModal]);

  // Subtle pulse animation
  React.useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.02,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => {
      pulse.stop();
      clearAllTimers();
    };
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  return (
    <>
      <Animated.View
        style={[
          styles.panicButtonContainer,
          {
            transform: [{ scale: scaleAnim }, { scale: pulseAnim }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.panicButton}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          activeOpacity={1}
        >
          <LinearGradient
            colors={["#EF4444", "#DC2626", "#B91C1C"]}
            style={styles.panicButtonGradient}
          >
            {/* Progress bar background */}
            <Animated.View
              style={[
                styles.progressBar,
                {
                  width: progressWidth,
                },
              ]}
            />
            
            {/* Button content */}
            <MaterialCommunityIcons
              name="alert-circle"
              size={24}
              color="#FFFFFF"
              style={styles.icon}
            />
            <ThemedText style={styles.panicButtonText}>
              Hold for panic button
            </ThemedText>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Panic Modal */}
      <PanicButtonModal
        visible={showPanicModal}
        onClose={() => {
          console.log("🔴 PANIC: Closing panic modal");
          setShowPanicModal(false);
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  panicButtonContainer: {
    marginTop: 8,
    marginBottom: 16,
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 15,
    position: "relative",
  },
  panicButton: {
    height: 64,
    borderRadius: 32,
    overflow: "hidden",
    position: "relative",
  },
  panicButtonGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 24,
    position: "relative",
    borderRadius: 32,
  },
  progressBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    borderRadius: 32,
    shadowColor: "#FFFFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  icon: {
    zIndex: 3,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  panicButtonText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "800",
    letterSpacing: 1,
    zIndex: 3,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
}); 