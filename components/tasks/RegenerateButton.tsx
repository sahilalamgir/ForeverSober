import React from "react";
import { TouchableOpacity, Text, StyleSheet, Animated } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

interface RegenerateButtonProps {
  onRegenerate: () => void;
  fadeAnim?: Animated.Value;
}

const RegenerateButton: React.FC<RegenerateButtonProps> = ({
  onRegenerate,
  fadeAnim,
}) => {
  return (
    <Animated.View
      style={[
        styles.container,
        fadeAnim && {
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
          ],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.regenerateButton}
        onPress={onRegenerate}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={["rgba(59, 130, 246, 0.15)", "rgba(59, 130, 246, 0.08)", "rgba(59, 130, 246, 0.05)"]}
          style={styles.buttonGradient}
        >
          <MaterialCommunityIcons name="refresh" size={22} color="#3B82F6" />
          <Text style={styles.regenerateText}>Generate New Tasks</Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  regenerateButton: {
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 28,
    paddingVertical: 16,
  },
  regenerateText: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});

export default RegenerateButton;
