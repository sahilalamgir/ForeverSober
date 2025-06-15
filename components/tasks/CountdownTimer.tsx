import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

interface CountdownTimerProps {
  fadeAnim?: Animated.Value;
}

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({
  fadeAnim,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ hours: 0, minutes: 0, seconds: 0 });
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0); // Set to midnight

      const difference = tomorrow.getTime() - now.getTime();

      if (difference > 0) {
        const hours = Math.floor(difference / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ hours, minutes, seconds });
      } else {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Subtle pulse animation
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.01,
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

    return () => pulse.stop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        fadeAnim && {
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Animated.View
        style={[
          styles.timerCard,
          {
            transform: [{ scale: pulseAnim }],
          },
        ]}
      >
        <LinearGradient
          colors={[
            "rgba(255, 255, 255, 0.08)",
            "rgba(255, 255, 255, 0.04)",
            "rgba(255, 255, 255, 0.02)",
          ]}
          style={styles.timerGradient}
        >
          <View style={styles.timerHeader}>
            <MaterialCommunityIcons name="clock-outline" size={16} color="#9CA3AF" />
            <Text style={styles.timerTitle}>New tasks in</Text>
          </View>

          <View style={styles.timeDisplay}>
            <View style={styles.timeUnit}>
              <Text style={styles.timeNumber}>{timeLeft.hours.toString().padStart(2, '0')}</Text>
              <Text style={styles.timeLabel}>h</Text>
            </View>
            
            <Text style={styles.separator}>:</Text>
            
            <View style={styles.timeUnit}>
              <Text style={styles.timeNumber}>{timeLeft.minutes.toString().padStart(2, '0')}</Text>
              <Text style={styles.timeLabel}>m</Text>
            </View>
            
            <Text style={styles.separator}>:</Text>
            
            <View style={styles.timeUnit}>
              <Text style={styles.timeNumber}>{timeLeft.seconds.toString().padStart(2, '0')}</Text>
              <Text style={styles.timeLabel}>s</Text>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  timerCard: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  timerGradient: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  timerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    gap: 6,
  },
  timerTitle: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
    textAlign: "center",
  },
  timeDisplay: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  timeUnit: {
    alignItems: "center",
    minWidth: 45,
  },
  timeNumber: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    lineHeight: 24,
  },
  timeLabel: {
    fontSize: 10,
    fontFamily: "RethinkSans",
    color: "#6B7280",
    fontWeight: "500",
    marginTop: 2,
  },
  separator: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#6B7280",
    fontWeight: "600",
    marginHorizontal: 2,
  },
});

export default CountdownTimer; 