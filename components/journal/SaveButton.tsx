import React from "react";
import { TouchableOpacity, Text, StyleSheet, Animated } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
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
    return null;
  }

  const handleSave = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSave();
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
      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={["rgba(59, 130, 246, 0.9)", "rgba(59, 130, 246, 0.7)"]}
          style={styles.buttonGradient}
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
    marginBottom: -10,
    alignItems: "center",
  },
  saveButton: {
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 32,
    gap: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default SaveButton;
