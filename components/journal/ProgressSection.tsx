import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface Stats {
  totalEntries: number;
  averageMood: number;
  averageCraving: number;
  streak: number;
}

interface ProgressSectionProps {
  stats: Stats;
  isToday: boolean;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
}

const ProgressSection: React.FC<ProgressSectionProps> = ({
  stats,
  isToday,
  fadeAnim,
  slideAnim,
}) => {
  if (!isToday) {
    return null; // Don't show stats when viewing past days
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <Text style={styles.title}>Your Progress</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <LinearGradient
            colors={["#000000", "#1e3a8a", "#3B82F6"]}
            style={styles.statCardGradient}
          >
            <MaterialCommunityIcons
              name="calendar-check"
              size={24}
              color="#FFFFFF"
            />
            <Text style={styles.statNumber}>{stats.totalEntries}</Text>
            <Text style={styles.statLabel}>Entries</Text>
          </LinearGradient>
        </View>

        <View style={styles.statCard}>
          <LinearGradient
            colors={["#0a0f1c", "#1e3a8a", "#60a5fa"]}
            style={styles.statCardGradient}
          >
            <MaterialCommunityIcons
              name="emoticon-happy"
              size={24}
              color="#FFFFFF"
            />
            <Text style={styles.statNumber}>
              {stats.averageMood.toFixed(1)}
            </Text>
            <Text style={styles.statLabel}>Avg Mood</Text>
          </LinearGradient>
        </View>

        <View style={styles.statCard}>
          <LinearGradient
            colors={["#1e293b", "#3b82f6", "#93c5fd"]}
            style={styles.statCardGradient}
          >
            <MaterialCommunityIcons name="fire" size={24} color="#FFFFFF" />
            <Text style={styles.statNumber}>{stats.streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </LinearGradient>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  statsGrid: {
    flexDirection: "row",
    gap: 20,
  },
  statCard: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  statCardGradient: {
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 140,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "Geologica",
    marginTop: 12,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  statLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: "RethinkSans",
    textAlign: "center",
    marginTop: 8,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});

export default ProgressSection;
