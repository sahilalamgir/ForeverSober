import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TouchableOpacity,
  Animated,
  Alert,
  StyleSheet,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

export const SobrietyTimer: React.FC = () => {
  const [sobrietyStartTime, setSobrietyStartTime] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const resetButtonScale = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;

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

  // Enhanced animations
  useEffect(() => {
    // Gentle breathing animation for the entire card
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.02,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    );

    // Glow animation for the border
    const glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: false,
        }),
      ])
    );

    // Shimmer animation for the time display
    const shimmerAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    );

    pulseAnimation.start();
    glowAnimation.start();
    shimmerAnimation.start();

    return () => {
      pulseAnimation.stop();
      glowAnimation.stop();
      shimmerAnimation.stop();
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

    Alert.alert(
      "🔄 Reset Timer",
      "This will reset your sobriety timer. Your journey continues, and every step forward matters.",
      [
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
            } catch (error) {
              console.error("Error resetting sobriety timer:", error);
              Alert.alert("Error", "Failed to reset timer. Please try again.");
            }
          },
        },
      ]
    );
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
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.2)",
            "rgba(99, 102, 241, 0.15)",
            "rgba(139, 92, 246, 0.1)",
          ]}
          style={styles.timerGradient}
        >
          <View style={styles.loadingContainer}>
            <View style={styles.loadingIconContainer}>
              <MaterialCommunityIcons
                name="heart-pulse"
                size={40}
                color="#3B82F6"
              />
            </View>
            <ThemedText style={styles.loadingText}>
              Loading your journey...
            </ThemedText>
          </View>
        </LinearGradient>
      </View>
    );
  }

  const { days, hours, minutes, seconds } = getTimeDifference();

  const glowBorderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["rgba(59, 130, 246, 0.4)", "rgba(59, 130, 246, 0.8)"],
  });

  const shimmerOpacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <Animated.View
      style={[styles.timerCard, { transform: [{ scale: pulseAnim }] }]}
    >
      <Animated.View
        style={[styles.glowBorder, { borderColor: glowBorderColor }]}
      >
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.15)",
            "rgba(99, 102, 241, 0.12)",
            "rgba(139, 92, 246, 0.1)",
            "rgba(59, 130, 246, 0.08)",
          ]}
          locations={[0, 0.3, 0.7, 1]}
          style={styles.timerGradient}
        >
          {/* Header Section */}
          <View style={styles.timerHeader}>
            <View style={styles.iconContainer}>
              <LinearGradient
                colors={["rgba(59, 130, 246, 0.3)", "rgba(99, 102, 241, 0.2)"]}
                style={styles.iconGradientBg}
              >
                <MaterialCommunityIcons
                  name="glass-cocktail-off"
                  size={28}
                  color="#3B82F6"
                />
              </LinearGradient>
            </View>
            <View style={styles.headerTextContainer}>
              <ThemedText style={styles.timerTitle}>
                You've been free from alcohol for
              </ThemedText>
            </View>
          </View>

          {/* Time Display Section */}
          <View style={styles.timeDisplayContainer}>
            <Animated.View
              style={[styles.shimmerOverlay, { opacity: shimmerOpacity }]}
            />
            <View style={styles.timeDisplay}>
              <View style={styles.timeUnit}>
                <View style={styles.timeNumberContainer}>
                  <ThemedText style={styles.timeNumber}>{days}</ThemedText>
                </View>
                <ThemedText style={styles.timeLabel}>DAYS</ThemedText>
              </View>

              <View style={styles.timeSeparator}>
                <View style={styles.separatorLine} />
              </View>

              <View style={styles.timeUnit}>
                <View style={styles.timeNumberContainer}>
                  <ThemedText style={styles.timeNumber}>
                    {hours.toString().padStart(2, "0")}
                  </ThemedText>
                </View>
                <ThemedText style={styles.timeLabel}>HOURS</ThemedText>
              </View>

              <View style={styles.timeSeparator}>
                <View style={styles.separatorLine} />
              </View>

              <View style={styles.timeUnit}>
                <View style={styles.timeNumberContainer}>
                  <ThemedText style={styles.timeNumber}>
                    {minutes.toString().padStart(2, "0")}
                  </ThemedText>
                </View>
                <ThemedText style={styles.timeLabel}>MIN</ThemedText>
              </View>

              <View style={styles.timeSeparator}>
                <View style={styles.separatorLine} />
              </View>

              <View style={styles.timeUnit}>
                <View style={styles.timeNumberContainer}>
                  <ThemedText style={styles.timeNumber}>
                    {seconds.toString().padStart(2, "0")}
                  </ThemedText>
                </View>
                <ThemedText style={styles.timeLabel}>SEC</ThemedText>
              </View>
            </View>
          </View>

          {/* Reset Button */}
          <View style={styles.resetButtonContainer}>
            <Animated.View style={{ transform: [{ scale: resetButtonScale }] }}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetSobrietyTimer}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["rgba(239, 68, 68, 0.9)", "rgba(220, 38, 38, 0.9)"]}
                  style={styles.resetButtonGradient}
                >
                  <MaterialCommunityIcons
                    name="refresh"
                    size={16}
                    color="#FFFFFF"
                  />
                  <ThemedText style={styles.resetButtonText}>
                    I Drank
                  </ThemedText>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  timerCard: {
    marginBottom: 32,
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.5,
    shadowRadius: 32,
    elevation: 20,
  },
  glowBorder: {
    borderWidth: 1.5,
    borderColor: "rgba(59, 130, 246, 0.8)",
    borderRadius: 32,
  },
  timerGradient: {
    padding: 32,
    borderRadius: 30,
  },
  timerHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
    gap: 20,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  iconGradientBg: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTextContainer: {
    flex: 1,
  },
  timerTitle: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    lineHeight: 28,
    marginBottom: 10,
  },
  timeDisplayContainer: {
    backgroundColor: "rgba(59, 130, 246, 0.08)",
    borderRadius: 28,
    padding: 24,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.25)",
    position: "relative",
    overflow: "hidden",
  },
  shimmerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(59, 130, 246, 0.05)",
    borderRadius: 28,
  },
  timeDisplay: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 0,
  },
  timeUnit: {
    alignItems: "center",
    flex: 1,
  },
  timeNumberContainer: {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 10,
    minWidth: 66,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  timeNumber: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 26,
  },
  timeLabel: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  timeSeparator: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    height: 40,
  },
  separatorLine: {
    width: 2,
    height: 24,
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    borderRadius: 1,
  },
  resetButtonContainer: {
    alignItems: "center",
  },
  resetButton: {
    borderRadius: 25,
    overflow: "hidden",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  resetButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 28,
    gap: 12,
  },
  resetButtonText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    gap: 16,
  },
  loadingIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  loadingText: {
    fontSize: 17,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
});
