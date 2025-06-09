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
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }
            }}
            disabled={!isToday}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={
                mood === moodOption.value
                  ? ["rgba(59, 130, 246, 0.15)", "rgba(59, 130, 246, 0.05)"]
                  : ["rgba(255,255,255,0.08)", "rgba(255,255,255,0.02)"]
              }
              style={styles.moodButtonGradient}
            >
              <Text style={styles.moodEmoji}>{moodOption.emoji}</Text>
              <Text
                style={[
                  styles.moodLabel,
                  mood === moodOption.value && styles.selectedLabel,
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
  moodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  moodButton: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  moodButtonSelected: {
    borderColor: "rgba(59, 130, 246, 0.3)",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
  },
  moodButtonGradient: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.7)",
    fontWeight: "500",
    textAlign: "center",
  },
  selectedLabel: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default MoodSelector;
