import React from "react";
import { TouchableOpacity, Text, StyleSheet, Animated } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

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
        <MaterialCommunityIcons name="refresh" size={20} color="#3B82F6" />
        <Text style={styles.regenerateText}>Generate New Tasks</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  regenerateButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#3B82F6",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  regenerateText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});

export default RegenerateButton;
