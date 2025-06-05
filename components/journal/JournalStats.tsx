import React from "react";
import { StyleSheet, View, TouchableOpacity, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ThemedText } from "../ThemedText";

const { width } = Dimensions.get("window");

interface JournalStatsProps {
  stats: {
    totalEntries: number;
    averageMood: number;
    currentStreak: number;
    longestStreak: number;
    averageCraving: number;
    bestDay: string;
  };
}

export const JournalStats = ({ stats }: JournalStatsProps) => {
  const getMoodEmoji = (mood: number) => {
    if (mood <= 1) return "😢";
    if (mood <= 2) return "😔";
    if (mood <= 3) return "😐";
    if (mood <= 4) return "🙂";
    return "😊";
  };

  const getCravingColor = (craving: number) => {
    if (craving <= 1) return "#059669";
    if (craving <= 2) return "#10B981";
    if (craving <= 3) return "#F59E0B";
    if (craving <= 4) return "#F97316";
    return "#EF4444";
  };

  const statItems = [
    {
      title: "Total Entries",
      value: stats.totalEntries.toString(),
      icon: "book-open-outline",
      color: "#3B82F6",
      subtitle: "days tracked",
    },
    {
      title: "Average Mood",
      value: `${stats.averageMood.toFixed(1)} ${getMoodEmoji(
        stats.averageMood
      )}`,
      icon: "emoticon-happy-outline",
      color: "#10B981",
      subtitle: "out of 5",
    },
    {
      title: "Current Streak",
      value: stats.currentStreak.toString(),
      icon: "fire",
      color: "#F59E0B",
      subtitle: "days in a row",
    },
    {
      title: "Longest Streak",
      value: stats.longestStreak.toString(),
      icon: "trophy",
      color: "#8B5CF6",
      subtitle: "personal best",
    },
    {
      title: "Avg Craving",
      value: stats.averageCraving.toFixed(1),
      icon: "glass-cocktail-off",
      color: getCravingColor(stats.averageCraving),
      subtitle: "intensity level",
    },
    {
      title: "Best Day",
      value: stats.bestDay,
      icon: "star",
      color: "#F59E0B",
      subtitle: "highest mood",
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="chart-line" size={24} color="#3B82F6" />
        <ThemedText style={styles.title}>Your Journey Stats</ThemedText>
      </View>

      <View style={styles.statsGrid}>
        {statItems.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <LinearGradient
              colors={[`${stat.color}20`, `${stat.color}10`, `${stat.color}05`]}
              style={styles.statGradient}
            >
              <View style={styles.statHeader}>
                <View
                  style={[
                    styles.statIconContainer,
                    { backgroundColor: `${stat.color}30` },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={stat.icon as any}
                    size={20}
                    color={stat.color}
                  />
                </View>
                <ThemedText style={styles.statTitle}>{stat.title}</ThemedText>
              </View>

              <View style={styles.statContent}>
                <ThemedText style={[styles.statValue, { color: stat.color }]}>
                  {stat.value}
                </ThemedText>
                <ThemedText style={styles.statSubtitle}>
                  {stat.subtitle}
                </ThemedText>
              </View>
            </LinearGradient>
          </View>
        ))}
      </View>

      <View style={styles.insightCard}>
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.1)",
            "rgba(59, 130, 246, 0.05)",
            "rgba(59, 130, 246, 0.02)",
          ]}
          style={styles.insightGradient}
        >
          <View style={styles.insightHeader}>
            <MaterialCommunityIcons
              name="lightbulb-outline"
              size={20}
              color="#3B82F6"
            />
            <ThemedText style={styles.insightTitle}>Quick Insight</ThemedText>
          </View>

          <ThemedText style={styles.insightText}>
            {stats.averageMood >= 4
              ? "You're maintaining great emotional balance! Keep up the positive momentum."
              : stats.averageMood >= 3
              ? "Your mood is steadily improving. Consider what's working and do more of it."
              : "Focus on self-care and reach out for support when needed. Every day is progress."}
          </ThemedText>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    width: (width - 84) / 2, // Account for padding and gaps
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  statGradient: {
    padding: 16,
    minHeight: 100,
  },
  statHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  statTitle: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "600",
    flex: 1,
  },
  statContent: {
    flex: 1,
    justifyContent: "center",
  },
  statValue: {
    fontSize: 20,
    fontFamily: "Geologica",
    fontWeight: "bold",
    marginBottom: 4,
    lineHeight: 24,
  },
  statSubtitle: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "500",
  },
  insightCard: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
  },
  insightGradient: {
    padding: 16,
  },
  insightHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  insightTitle: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "700",
  },
  insightText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    lineHeight: 20,
    fontWeight: "500",
  },
});
