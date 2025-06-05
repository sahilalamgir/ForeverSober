import React from "react";
import { TouchableOpacity, Text, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

interface SaveButtonProps {
  isToday: boolean;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onSave: () => void;
}

const SaveButton: React.FC<SaveButtonProps> = ({
  isToday,
  fadeAnim,
  slideAnim,
  onSave,
}) => {
  if (!isToday) {
    return null; // Don't show save button when viewing past days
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
      <TouchableOpacity
        style={styles.saveButton}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          onSave();
        }}
      >
        <LinearGradient
          colors={["#3B82F6", "#2563EB", "#1D4ED8"]}
          style={styles.saveButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <MaterialCommunityIcons
            name="content-save"
            size={20}
            color="#FFFFFF"
          />
          <Text style={styles.saveButtonText}>Save Entry</Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 40,
    paddingHorizontal: 12,
  },
  saveButton: {
    borderRadius: 28,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 16,
  },
  saveButtonGradient: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 24,
    gap: 16,
  },
  saveButtonText: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
});

export default SaveButton;
