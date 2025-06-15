import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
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
  const getMoodIcon = (mood: number) => {
    if (mood >= 4.5) return "emoticon-excited";
    if (mood >= 3.5) return "emoticon-happy";
    if (mood >= 2.5) return "emoticon-neutral";
    if (mood >= 1.5) return "emoticon-sad";
    return "emoticon-cry";
  };

  const getCravingColor = (craving: number) => {
    if (craving <= 1) return "#10B981";
    if (craving <= 2) return "#22C55E";
    if (craving <= 3) return "#EAB308";
    if (craving <= 4) return "#F97316";
    return "#EF4444";
  };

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
          <MaterialCommunityIcons
            name="calendar-check"
            size={24}
            color="rgba(59, 130, 246, 0.8)"
          />
          <Text style={styles.statValue}>{stats.totalEntries}</Text>
          <Text style={styles.statLabel}>Entries</Text>
        </View>

        <View style={styles.statCard}>
          <MaterialCommunityIcons
            name={getMoodIcon(stats.averageMood)}
            size={24}
            color="rgba(16, 185, 129, 0.8)"
          />
          <Text style={styles.statValue}>{stats.averageMood.toFixed(1)}</Text>
          <Text style={styles.statLabel}>Avg Mood</Text>
        </View>

        <View style={styles.statCard}>
          <MaterialCommunityIcons
            name="waves"
            size={24}
            color={getCravingColor(stats.averageCraving) + "CC"}
          />
          <Text style={styles.statValue}>
            {stats.averageCraving.toFixed(1)}
          </Text>
          <Text style={styles.statLabel}>Avg Craving</Text>
        </View>

        <View style={styles.statCard}>
          <MaterialCommunityIcons
            name="fire"
            size={24}
            color="rgba(245, 158, 11, 0.8)"
          />
          <Text style={styles.statValue}>{stats.streak}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    backgroundColor: "rgba(59, 130, 246, 0.05)",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.1)",
  },
  title: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  statValue: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginTop: 8,
    marginBottom: 4,
    textAlign: "center",
  },
  statLabel: {
    fontSize: 10,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.7)",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 12,
  },
});

export default ProgressSection;
