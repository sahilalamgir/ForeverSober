import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

const MOODS = [
  {
    emoji: "😊",
    label: "Great",
    value: 5,
    color: "#10B981",
    gradient: ["#10B981", "#059669"],
  },
  {
    emoji: "🙂",
    label: "Good",
    value: 4,
    color: "#22C55E",
    gradient: ["#22C55E", "#16A34A"],
  },
  {
    emoji: "😐",
    label: "Okay",
    value: 3,
    color: "#EAB308",
    gradient: ["#EAB308", "#CA8A04"],
  },
  {
    emoji: "😕",
    label: "Low",
    value: 2,
    color: "#F97316",
    gradient: ["#F97316", "#EA580C"],
  },
  {
    emoji: "😢",
    label: "Sad",
    value: 1,
    color: "#EF4444",
    gradient: ["#EF4444", "#DC2626"],
  },
];

interface MoodSelectorProps {
  mood: number;
  isToday: boolean;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onMoodSelect: (mood: number) => void;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({
  mood,
  isToday,
  fadeAnim,
  slideAnim,
  onMoodSelect,
}) => {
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
      <Text style={styles.title}>
        {isToday ? "How are you feeling?" : "How you were feeling"}
      </Text>
      <View style={styles.moodGrid}>
        {MOODS.map((moodOption) => (
          <TouchableOpacity
            key={moodOption.value}
            style={[
              styles.moodButton,
              mood === moodOption.value && styles.moodButtonSelected,
            ]}
            onPress={() => {
              if (isToday) {
                onMoodSelect(moodOption.value);
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }
            }}
            disabled={!isToday}
            activeOpacity={0.8}
            hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
          >
            <LinearGradient
              colors={
                mood === moodOption.value
                  ? [
                      moodOption.gradient[0] + "E6",
                      moodOption.gradient[1] + "CC",
                      moodOption.gradient[0] + "B3",
                    ]
                  : [
                      "rgba(255,255,255,0.06)",
                      "rgba(255,255,255,0.03)",
                      "rgba(255,255,255,0.01)",
                    ]
              }
              style={styles.moodButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.moodEmoji}>{moodOption.emoji}</Text>
              <Text
                style={[
                  styles.moodLabel,
                  mood === moodOption.value && {
                    color: "#FFFFFF",
                    fontWeight: "700",
                  },
                ]}
              >
                {moodOption.label}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    marginTop: 20,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.5,
    borderColor: "rgba(59, 130, 246, 0.3)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
    backdropFilter: "blur(20px)",
  },
  title: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 12,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  moodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 6,
  },
  moodButton: {
    flex: 1,
    borderRadius: 14,
    overflow: "hidden",
    minHeight: 80,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  moodButtonSelected: {
    transform: [{ scale: 1.03 }],
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
    borderColor: "rgba(255, 255, 255, 0.25)",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  moodButtonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 12,
  },
  moodEmoji: {
    fontSize: 26,
    marginBottom: 5,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  moodLabel: {
    fontSize: 10,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.2,
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
});

export default MoodSelector;
