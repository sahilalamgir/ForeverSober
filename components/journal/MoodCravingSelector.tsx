import React from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ThemedText } from "../ThemedText";

const { width } = Dimensions.get("window");

interface MoodCravingSelectorProps {
  mood: number;
  cravingLevel: number;
  onMoodChange: (mood: number) => void;
  onCravingChange: (craving: number) => void;
}

export const MoodCravingSelector = ({
  mood,
  cravingLevel,
  onMoodChange,
  onCravingChange,
}: MoodCravingSelectorProps) => {
  const handleMoodSelect = (selectedMood: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onMoodChange(selectedMood);
  };

  const handleCravingSelect = (selectedCraving: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onCravingChange(selectedCraving);
  };

  const moodEmojis = ["😢", "😔", "😐", "🙂", "😊"];
  const moodLabels = ["Very Low", "Low", "Neutral", "Good", "Great"];
  const moodColors = ["#EF4444", "#F97316", "#F59E0B", "#10B981", "#059669"];

  const cravingColors = ["#059669", "#10B981", "#F59E0B", "#F97316", "#EF4444"];
  const cravingLabels = ["None", "Mild", "Moderate", "Strong", "Intense"];

  return (
    <View style={styles.container}>
      {/* Mood Selector */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons
            name="emoticon-outline"
            size={24}
            color="#3B82F6"
          />
          <ThemedText style={styles.sectionTitle}>
            How are you feeling?
          </ThemedText>
        </View>

        <View style={styles.moodGrid}>
          {moodEmojis.map((emoji, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.moodButton,
                mood === index + 1 && styles.selectedMoodButton,
                { borderColor: moodColors[index] },
              ]}
              onPress={() => handleMoodSelect(index + 1)}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={
                  mood === index + 1
                    ? [`${moodColors[index]}40`, `${moodColors[index]}20`]
                    : ["rgba(255, 255, 255, 0.05)", "rgba(255, 255, 255, 0.02)"]
                }
                style={styles.moodButtonGradient}
              >
                <ThemedText style={styles.moodEmoji}>{emoji}</ThemedText>
                <ThemedText
                  style={[
                    styles.moodLabel,
                    mood === index + 1 && { color: moodColors[index] },
                  ]}
                >
                  {moodLabels[index]}
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Craving Selector */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons
            name="glass-cocktail-off"
            size={24}
            color="#EF4444"
          />
          <ThemedText style={styles.sectionTitle}>Craving Level</ThemedText>
        </View>

        <View style={styles.cravingContainer}>
          <View style={styles.cravingScale}>
            {[1, 2, 3, 4, 5].map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.cravingButton,
                  cravingLevel === level && styles.selectedCravingButton,
                  { borderColor: cravingColors[level - 1] },
                ]}
                onPress={() => handleCravingSelect(level)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={
                    cravingLevel === level
                      ? [
                          `${cravingColors[level - 1]}60`,
                          `${cravingColors[level - 1]}30`,
                        ]
                      : [
                          "rgba(255, 255, 255, 0.05)",
                          "rgba(255, 255, 255, 0.02)",
                        ]
                  }
                  style={styles.cravingButtonGradient}
                >
                  <ThemedText
                    style={[
                      styles.cravingNumber,
                      cravingLevel === level && {
                        color: cravingColors[level - 1],
                      },
                    ]}
                  >
                    {level}
                  </ThemedText>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.cravingLabels}>
            <ThemedText style={styles.cravingLabelText}>
              {cravingLevel > 0
                ? cravingLabels[cravingLevel - 1]
                : "Select level"}
            </ThemedText>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 24,
  },
  section: {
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
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
  },
  moodGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  moodButton: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 2,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  selectedMoodButton: {
    borderWidth: 3,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  moodButtonGradient: {
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 80,
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    fontWeight: "600",
    textAlign: "center",
  },
  cravingContainer: {
    gap: 16,
  },
  cravingScale: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  cravingButton: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 2,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  selectedCravingButton: {
    borderWidth: 3,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  cravingButtonGradient: {
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 60,
  },
  cravingNumber: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#9CA3AF",
    fontWeight: "bold",
  },
  cravingLabels: {
    alignItems: "center",
    paddingVertical: 8,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  cravingLabelText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "600",
  },
});
