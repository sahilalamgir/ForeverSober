import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TouchableOpacity,
  Animated,
  Alert,
  StyleSheet,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "../ThemedText";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { MotivationModal } from "../MotivationModal";
import { useAlert } from "../AlertProvider";

export const SobrietyTimer: React.FC = () => {
  const { showAlert, hideAlert } = useAlert();
  const [sobrietyStartTime, setSobrietyStartTime] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [showMotivationModal, setShowMotivationModal] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const resetButtonScale = useRef(new Animated.Value(1)).current;
  const motivationButtonScale = useRef(new Animated.Value(1)).current;

  // Load sobriety start time from storage
  useEffect(() => {
    loadSobrietyStartTime();
  }, []);

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Subtle breathing animation
  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.01,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );

    pulseAnimation.start();

    return () => {
      pulseAnimation.stop();
    };
  }, []);

  const loadSobrietyStartTime = async () => {
    try {
      const storedTime = await AsyncStorage.getItem("sobrietyStartTime");
      if (storedTime) {
        setSobrietyStartTime(new Date(storedTime));
      } else {
        // If no start time exists, set it to now
        const now = new Date();
        setSobrietyStartTime(now);
        await AsyncStorage.setItem("sobrietyStartTime", now.toISOString());
      }
    } catch (error) {
      console.error("Error loading sobriety start time:", error);
      // Fallback to current time
      const now = new Date();
      setSobrietyStartTime(now);
    } finally {
      setIsLoading(false);
    }
  };

  const resetSobrietyTimer = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    showAlert({
      title: "🔄 Reset Timer",
      message: "This will reset your sobriety timer. Your journey continues, and every step forward matters.",
      type: "confirm",
      buttons: [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            try {
              const now = new Date();
              setSobrietyStartTime(now);
              await AsyncStorage.setItem(
                "sobrietyStartTime",
                now.toISOString()
              );

              // Enhanced button press animation
              Animated.sequence([
                Animated.timing(resetButtonScale, {
                  toValue: 0.92,
                  duration: 150,
                  useNativeDriver: true,
                }),
                Animated.spring(resetButtonScale, {
                  toValue: 1,
                  friction: 4,
                  tension: 100,
                  useNativeDriver: true,
                }),
              ]).start();

              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Success
              );

              // Close the alert modal after successful reset
              hideAlert?.();
            } catch (error) {
              console.error("Error resetting sobriety timer:", error);
              showAlert({
                title: "Error",
                message: "Failed to reset timer. Please try again.",
                type: "error",
                buttons: [{ text: "OK", style: "default" }],
              });
            }
          },
        },
      ],
    });
  };

  const handleMotivationPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Button press animation
    Animated.sequence([
      Animated.timing(motivationButtonScale, {
        toValue: 0.92,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.spring(motivationButtonScale, {
        toValue: 1,
        friction: 4,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setShowMotivationModal(true);
  };

  const getTimeDifference = () => {
    if (!sobrietyStartTime)
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    const diff = currentTime.getTime() - sobrietyStartTime.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  if (isLoading) {
    return (
      <View style={styles.timerCard}>
        <View style={styles.loadingContainer}>
          <MaterialCommunityIcons
            name="heart-pulse"
            size={28}
            color="#3B82F6"
          />
          <ThemedText style={styles.loadingText}>Loading...</ThemedText>
        </View>
      </View>
    );
  }

  const { days, hours, minutes, seconds } = getTimeDifference();

  return (
    <>
      <Animated.View
        style={[styles.timerCard, { transform: [{ scale: pulseAnim }] }]}
      >
        <LinearGradient
          colors={[
            "rgba(255, 255, 255, 0.05)",
            "rgba(59, 130, 246, 0.08)",
            "rgba(255, 255, 255, 0.02)",
          ]}
          style={styles.timerGradient}
        >
          {/* Clean Header */}
          <View style={styles.header}>
            <ThemedText style={styles.title}>I've been sober for</ThemedText>
          </View>

          {/* Elegant Time Display */}
          <View style={styles.timeContainer}>
            <View style={styles.timeRow}>
              <View style={styles.timeUnit}>
                <ThemedText style={styles.timeNumber}>{days}</ThemedText>
                <ThemedText style={styles.timeLabel}>days</ThemedText>
              </View>

              <ThemedText style={styles.separator}>:</ThemedText>

              <View style={styles.timeUnit}>
                <ThemedText style={styles.timeNumber}>
                  {hours.toString().padStart(2, "0")}
                </ThemedText>
                <ThemedText style={styles.timeLabel}>hrs</ThemedText>
              </View>

              <ThemedText style={styles.separator}>:</ThemedText>

              <View style={styles.timeUnit}>
                <ThemedText style={styles.timeNumber}>
                  {minutes.toString().padStart(2, "0")}
                </ThemedText>
                <ThemedText style={styles.timeLabel}>min</ThemedText>
              </View>

              <ThemedText style={styles.separator}>:</ThemedText>

              <View style={styles.timeUnit}>
                <ThemedText style={styles.timeNumber}>
                  {seconds.toString().padStart(2, "0")}
                </ThemedText>
                <ThemedText style={styles.timeLabel}>sec</ThemedText>
              </View>
            </View>
          </View>

          {/* Buttons Row */}
          <View style={styles.buttonsContainer}>
            {/* Reset Button */}
            <Animated.View style={{ transform: [{ scale: resetButtonScale }] }}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetSobrietyTimer}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name="refresh"
                  size={16}
                  color="#EF4444"
                />
                <ThemedText style={styles.resetButtonText}>I Drank</ThemedText>
              </TouchableOpacity>
            </Animated.View>

            {/* Motivation Button */}
            <Animated.View
              style={{ transform: [{ scale: motivationButtonScale }] }}
            >
              <TouchableOpacity
                style={styles.motivationButton}
                onPress={handleMotivationPress}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name="heart"
                  size={16}
                  color="#3B82F6"
                />
                <ThemedText style={styles.motivationButtonText}>
                  Motivation
                </ThemedText>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Motivation Modal */}
      <MotivationModal
        visible={showMotivationModal}
        onClose={() => setShowMotivationModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  timerCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  timerGradient: {
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.15)",
    borderRadius: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "700",
    opacity: 0.9,
  },
  timeContainer: {
    marginBottom: 20,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  timeUnit: {
    alignItems: "center",
    minWidth: 40,
  },
  timeNumber: {
    fontSize: 36,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "600",
    lineHeight: 40,
    textAlign: "center",
  },
  timeLabel: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    marginTop: 4,
    textAlign: "center",
  },
  separator: {
    fontSize: 30,
    fontFamily: "Geologica",
    color: "rgba(59, 130, 246, 0.5)",
    fontWeight: "300",
    marginBottom: 16,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
  },
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.2)",
    gap: 8,
  },
  resetButtonText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#EF4444",
    fontWeight: "500",
  },
  motivationButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    gap: 8,
  },
  motivationButtonText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    fontWeight: "500",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 32,
    gap: 12,
  },
  loadingText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "400",
  },
});
