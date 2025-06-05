import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";

interface ProgressBarProps {
  completedCount: number;
  totalTasks: number;
  progressAnimation: Animated.Value;
  fadeAnim?: Animated.Value;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  completedCount,
  totalTasks,
  progressAnimation,
  fadeAnim,
}) => {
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
      <Text style={styles.dateText}>
        {new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        })}
      </Text>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progressAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0%", "100%"],
                }),
                backgroundColor: progressAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["#3B82F6", "#10B981"],
                }),
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {completedCount}/{totalTasks} completed
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  dateText: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "600",
  },
  progressContainer: {
    width: "100%",
    alignItems: "center",
  },
  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 4,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  progressText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    marginTop: 12,
    fontWeight: "600",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
});

export default ProgressBar;
