import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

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
  const progressPercentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
  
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
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="calendar-today" size={20} color="#3B82F6" />
          <Text style={styles.dateText}>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </Text>
        </View>
        
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="progress-check" size={20} color="#10B981" />
          <Text style={styles.progressNumber}>{progressPercentage}%</Text>
        </View>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressBarContainer}>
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
                  shadowColor: progressAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["#3B82F6", "#10B981"],
                  }),
                },
              ]}
            />
          </View>
        </View>
        
        <Text style={styles.progressText}>
          {completedCount} of {totalTasks} tasks completed
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    gap: 16,
  },
  statCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    gap: 8,
  },
  dateText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    fontWeight: "600",
  },
  progressNumber: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#10B981",
    fontWeight: "700",
  },
  progressSection: {
    alignItems: "center",
  },
  progressBarContainer: {
    width: "100%",
    marginBottom: 16,
  },
  progressBar: {
    width: "100%",
    height: 12,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  progressFill: {
    height: "100%",
    borderRadius: 7,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 4,
  },
  progressText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    fontWeight: "500",
  },
});

export default ProgressBar;
