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

const CRAVING_LEVELS = [
  {
    emoji: "😌",
    label: "None",
    value: 1,
    description: "No cravings",
    color: "#10B981",
  },
  {
    emoji: "🤔",
    label: "Mild",
    value: 2,
    description: "Slight urge",
    color: "#22C55E",
  },
  {
    emoji: "😬",
    label: "Moderate",
    value: 3,
    description: "Noticeable craving",
    color: "#EAB308",
  },
  {
    emoji: "😰",
    label: "Strong",
    value: 4,
    description: "Hard to ignore",
    color: "#F97316",
  },
  {
    emoji: "😵‍💫",
    label: "Intense",
    value: 5,
    description: "Overwhelming urge",
    color: "#EF4444",
  },
];

interface CravingSelectorProps {
  cravingLevel: number;
  isToday: boolean;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onCravingSelect: (level: number) => void;
}

const CravingSelector: React.FC<CravingSelectorProps> = ({
  cravingLevel,
  isToday,
  fadeAnim,
  slideAnim,
  onCravingSelect,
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
        {isToday ? "Craving level today?" : "Craving level that day"}
      </Text>
      <View style={styles.cravingGrid}>
        {CRAVING_LEVELS.map((level) => (
          <TouchableOpacity
            key={level.value}
            style={[
              styles.cravingButton,
              cravingLevel === level.value && styles.cravingButtonSelected,
            ]}
            onPress={() => {
              if (isToday) {
                onCravingSelect(level.value);
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }
            }}
            disabled={!isToday}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={
                cravingLevel === level.value
                  ? ["rgba(59, 130, 246, 0.15)", "rgba(59, 130, 246, 0.05)"]
                  : ["rgba(255,255,255,0.08)", "rgba(255,255,255,0.02)"]
              }
              style={styles.cravingButtonGradient}
            >
              <Text style={styles.cravingEmoji}>{level.emoji}</Text>
              <Text
                style={[
                  styles.cravingLabel,
                  cravingLevel === level.value && styles.selectedLabel,
                ]}
              >
                {level.label}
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
    padding: 16,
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
  cravingGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 4,
  },
  cravingButton: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  cravingButtonSelected: {
    borderColor: "rgba(59, 130, 246, 0.3)",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
  },
  cravingButtonGradient: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 4,
  },
  cravingEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  cravingLabel: {
    fontSize: 11,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.7)",
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 13,
  },
  selectedLabel: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default CravingSelector;
