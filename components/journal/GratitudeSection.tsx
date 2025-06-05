import React from "react";
import { View, Text, TextInput, StyleSheet, Animated } from "react-native";

interface GratitudeSectionProps {
  gratitude: string[];
  isToday: boolean;
  hasEntryForDate: boolean;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onGratitudeChange: (index: number, text: string) => void;
}

const GratitudeSection: React.FC<GratitudeSectionProps> = ({
  gratitude,
  isToday,
  hasEntryForDate,
  fadeAnim,
  slideAnim,
  onGratitudeChange,
}) => {
  const isViewingPastDay = !isToday;

  if (isViewingPastDay && !hasEntryForDate) {
    return null; // Don't show gratitude section if no entry exists for past day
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
      <Text style={styles.title}>
        {isToday
          ? "Three Things I'm Grateful For"
          : "What You Were Grateful For"}
      </Text>
      {gratitude.map((item, index) => (
        <View key={index} style={styles.gratitudeItem}>
          <View style={styles.gratitudeNumber}>
            <Text style={styles.gratitudeNumberText}>{index + 1}</Text>
          </View>
          <TextInput
            style={styles.gratitudeInput}
            placeholder={
              isToday
                ? `Something you're grateful for...`
                : "Nothing written..."
            }
            placeholderTextColor="#6B7280"
            value={item}
            onChangeText={(text) => {
              if (isToday) {
                onGratitudeChange(index, text);
              }
            }}
            editable={isToday}
          />
        </View>
      ))}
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
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    backdropFilter: "blur(20px)",
  },
  title: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 20,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  gratitudeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  gratitudeNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    marginTop: 2,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  gratitudeNumberText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  gratitudeInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    paddingVertical: 8,
    lineHeight: 22,
    fontWeight: "500",
  },
});

export default GratitudeSection;
