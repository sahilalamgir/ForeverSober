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
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            {isToday ? "Craving Intensity" : "Your Craving Level"}
          </Text>
          <Text style={styles.subtitle}>
            {isToday
              ? "How strong are your cravings right now?"
              : `Level ${cravingLevel}/5`}
          </Text>
        </View>
      </View>

      <View style={styles.cravingContainer}>
        {[0, 1, 2, 3, 4, 5].map((level) => {
          const isSelected = cravingLevel === level;
          const intensity =
            level === 0
              ? "None"
              : level === 1
              ? "Mild"
              : level === 2
              ? "Low"
              : level === 3
              ? "Mod"
              : level === 4
              ? "High"
              : "Max";

          const colors =
            level === 0
              ? ["#10B981", "#059669"]
              : level === 1
              ? ["#22C55E", "#16A34A"]
              : level === 2
              ? ["#EAB308", "#CA8A04"]
              : level === 3
              ? ["#F97316", "#EA580C"]
              : level === 4
              ? ["#EF4444", "#DC2626"]
              : ["#B91C1C", "#991B1B"];

          return (
            <TouchableOpacity
              key={level}
              style={[
                styles.cravingButton,
                isSelected && styles.cravingButtonSelected,
              ]}
              onPress={() => {
                if (isToday) {
                  onCravingSelect(level);
                  Haptics.impactAsync(
                    level > 3
                      ? Haptics.ImpactFeedbackStyle.Heavy
                      : level > 1
                      ? Haptics.ImpactFeedbackStyle.Medium
                      : Haptics.ImpactFeedbackStyle.Light
                  );
                }
              }}
              disabled={!isToday}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
            >
              <LinearGradient
                colors={
                  isSelected
                    ? [colors[0], colors[1], colors[0] + "CC"]
                    : [
                        "rgba(255,255,255,0.08)",
                        "rgba(255,255,255,0.04)",
                        "rgba(255,255,255,0.02)",
                      ]
                }
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.buttonContent}>
                  <Text
                    style={[
                      styles.cravingNumber,
                      isSelected && styles.cravingNumberSelected,
                    ]}
                  >
                    {level}
                  </Text>
                  <Text
                    style={[
                      styles.intensityLabel,
                      isSelected && styles.intensityLabelSelected,
                    ]}
                    numberOfLines={1}
                  >
                    {intensity}
                  </Text>

                  <View style={styles.intensityIndicator}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <View
                        key={index}
                        style={[
                          styles.intensityDot,
                          {
                            backgroundColor:
                              index < level
                                ? isSelected
                                  ? "#FFFFFF"
                                  : colors[0]
                                : "rgba(255,255,255,0.2)",
                            opacity: index < level ? 1 : 0.3,
                          },
                        ]}
                      />
                    ))}
                  </View>
                </View>

                {isSelected && (
                  <View
                    style={[
                      styles.glowEffect,
                      { backgroundColor: colors[0] + "40" },
                    ]}
                  />
                )}
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>
          {cravingLevel === 0 && "No cravings - feeling in control"}
          {cravingLevel === 1 && "Slight urges - easily manageable"}
          {cravingLevel === 2 && "Noticeable cravings - some effort needed"}
          {cravingLevel === 3 && "Moderate intensity - requires focus"}
          {cravingLevel === 4 && "Strong urges - challenging to resist"}
          {cravingLevel === 5 && "Intense cravings - need immediate support"}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 24,
    padding: 24,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.4)",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 15,
    backdropFilter: "blur(20px)",
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  titleContainer: {
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  cravingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 20,
  },
  cravingButton: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
    minHeight: 110,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.1)",
    position: "relative",
  },
  cravingButtonSelected: {
    transform: [{ scale: 1.05 }],
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderWidth: 3,
  },
  buttonGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    position: "relative",
  },
  buttonContent: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    zIndex: 2,
  },
  cravingNumber: {
    fontSize: 24,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    marginBottom: 6,
  },
  cravingNumberSelected: {
    fontSize: 28,
    textShadowColor: "rgba(0, 0, 0, 0.6)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
  },
  intensityLabel: {
    fontSize: 9,
    fontFamily: "RethinkSans",
    color: "#D1D5DB",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 10,
    lineHeight: 12,
  },
  intensityLabelSelected: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 10,
  },
  intensityIndicator: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 2,
    marginTop: 2,
  },
  intensityDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  glowEffect: {
    position: "absolute",
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 20,
    zIndex: 1,
  },
  descriptionContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  description: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    textAlign: "center",
    lineHeight: 20,
    fontWeight: "500",
    letterSpacing: 0.3,
  },
});

export default CravingSelector;
