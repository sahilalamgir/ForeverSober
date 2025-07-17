import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Dimensions } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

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
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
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

  const getMoodIcon = (mood: number) => {
    if (mood >= 4.5) return "emoticon-excited";
    if (mood >= 3.5) return "emoticon-happy";
    if (mood >= 2.5) return "emoticon-neutral";
    if (mood >= 1.5) return "emoticon-sad";
    return "emoticon-cry";
  };

  const getMoodColor = (mood: number) => {
    if (mood >= 4.5) return "#10B981";
    if (mood >= 3.5) return "#22C55E";
    if (mood >= 2.5) return "#EAB308";
    if (mood >= 1.5) return "#F97316";
    return "#EF4444";
  };

  const getCravingColor = (craving: number) => {
    if (craving <= 1) return "#10B981";
    if (craving <= 2) return "#22C55E";
    if (craving <= 3) return "#EAB308";
    if (craving <= 4) return "#F97316";
    return "#EF4444";
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 30) return "#8B5CF6";
    if (streak >= 14) return "#F59E0B";
    if (streak >= 7) return "#EF4444";
    return "#6B7280";
  };

  const getStreakMessage = (streak: number) => {
    if (streak >= 30) return "Amazing!";
    if (streak >= 14) return "Great job!";
    if (streak >= 7) return "Keep going!";
    return "Start strong!";
  };

  const progressData = [
    {
      icon: "calendar-check",
      value: stats.totalEntries.toString(),
      label: "Entries",
      color: "#3B82F6",
      gradient: ["#3B82F6", "#2563EB"],
      subtitle: "Total",
    },
    {
      icon: getMoodIcon(stats.averageMood),
      value: stats.averageMood.toFixed(1),
      label: "Avg\nMood",
      color: getMoodColor(stats.averageMood),
      gradient: [getMoodColor(stats.averageMood), getMoodColor(stats.averageMood) + "CC"],
      subtitle: "Overall",
    },
    {
      icon: "waves",
      value: stats.averageCraving.toFixed(1),
      label: "Avg\nCraving",
      color: getCravingColor(stats.averageCraving),
      gradient: [getCravingColor(stats.averageCraving), getCravingColor(stats.averageCraving) + "CC"],
      subtitle: "Control",
    },
    {
      icon: "fire",
      value: stats.streak.toString(),
      label: "Streak",
      color: getStreakColor(stats.streak),
      gradient: [getStreakColor(stats.streak), getStreakColor(stats.streak) + "CC"],
      subtitle: getStreakMessage(stats.streak),
    },
  ];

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
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.08)",
          "rgba(59, 130, 246, 0.04)",
          "rgba(16, 185, 129, 0.02)",
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBackground}
      >
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Your Progress</Text>
          <View style={styles.titleUnderline} />
        </View>

        <View style={styles.statsGrid}>
          {progressData.map((item, index) => (
            <View key={index} style={styles.statCardWrapper}>
              <Animated.View
                style={[
                  { transform: [{ scale: index === 3 ? pulseAnim : 1 }] } // Pulse animation for streak
                ]}
              >
                <LinearGradient
                  colors={[
                    `${item.color}15`,
                    `${item.color}08`,
                    "rgba(255, 255, 255, 0.02)",
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.statCard}
                >
                  <View style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}>
                    <MaterialCommunityIcons
                      name={item.icon as any}
                      size={width < 380 ? 20 : 24}
                      color={item.color}
                    />
                  </View>
                  
                  <Text style={[styles.statValue, { color: item.color }]}>
                    {item.value}
                  </Text>
                  
                  <Text style={styles.statLabel}>{item.label}</Text>
                  
                  <Text style={styles.statSubtitle}>{item.subtitle}</Text>

                  {/* Subtle glow effect */}
                  <View style={[styles.cardGlow, { backgroundColor: `${item.color}10` }]} />
                </LinearGradient>
              </Animated.View>
            </View>
          ))}
        </View>

        {/* Additional info for context */}
        <View style={styles.contextInfo}>
          <Text style={styles.contextText}>
            {isToday ? "Today's Progress" : "Historical Overview"}
          </Text>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    marginHorizontal: 0, // Remove horizontal margin since parent has padding
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  gradientBackground: {
    padding: width < 380 ? 16 : 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.15)",
    borderRadius: 24,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: width < 380 ? 16 : 20,
  },
  title: {
    fontSize: width < 380 ? 16 : 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  titleUnderline: {
    width: 60,
    height: 2,
    backgroundColor: "rgba(59, 130, 246, 0.6)",
    borderRadius: 1,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: width < 380 ? 8 : 12,
    marginHorizontal: -4, // Negative margin to account for card spacing
  },
  statCardWrapper: {
    width: width < 350 ? "47%" : "48%",
    maxWidth: 180,
    minWidth: 120,
    marginBottom: 8,
    paddingHorizontal: 4, // Add padding to create consistent spacing
  },
  statCard: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 16,
    padding: width < 380 ? 12 : 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    position: "relative",
    overflow: "hidden",
    minHeight: width < 380 ? 100 : 110,
    aspectRatio: 1.1,
  },
  iconContainer: {
    width: width < 380 ? 40 : 48,
    height: width < 380 ? 40 : 48,
    borderRadius: width < 380 ? 20 : 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  statValue: {
    fontSize: width < 380 ? 18 : 20,
    fontFamily: "Geologica",
    fontWeight: "800",
    marginBottom: 4,
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  statLabel: {
    fontSize: width < 380 ? 9 : 10,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.8)",
    fontWeight: "600",
    textAlign: "center",
    lineHeight: width < 380 ? 11 : 12,
    letterSpacing: 0.3,
  },
  statSubtitle: {
    fontSize: width < 380 ? 8 : 9,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.6)",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: width < 380 ? 10 : 11,
    letterSpacing: 0.2,
    marginTop: 4,
  },
  cardGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 16,
    opacity: 0.3,
  },
  contextInfo: {
    marginTop: 16,
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
  },
  contextText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.6)",
    fontWeight: "500",
    textAlign: "center",
    letterSpacing: 0.3,
  },
});

export default ProgressSection;
