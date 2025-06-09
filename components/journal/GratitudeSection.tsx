import React from "react";
import { View, Text, TextInput, StyleSheet, Animated } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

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
        <MaterialCommunityIcons
          name="heart"
          size={20}
          color="rgba(255, 255, 255, 0.7)"
        />
        <Text style={styles.title}>Three Things I'm Grateful For</Text>
      </View>

      {isViewingPastDay && !hasEntryForDate ? (
        <View style={styles.noEntryContainer}>
          <Text style={styles.noEntryText}>
            No gratitude entries for this day
          </Text>
        </View>
      ) : (
        <View style={styles.gratitudeList}>
          {gratitude.map((item, index) => (
            <View key={index} style={styles.gratitudeItem}>
              <View style={styles.numberContainer}>
                <Text style={styles.number}>{index + 1}</Text>
              </View>
              <TextInput
                style={styles.gratitudeInput}
                placeholder={`Something you're grateful for...`}
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                value={item}
                onChangeText={(text) => onGratitudeChange(index, text)}
                editable={isToday}
                multiline
              />
            </View>
          ))}
        </View>
      )}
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
  },
  gratitudeList: {
    gap: 16,
  },
  gratitudeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  numberContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  number: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
  },
  gratitudeInput: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    minHeight: 48,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  noEntryContainer: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  noEntryText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.6)",
    textAlign: "center",
  },
});

export default GratitudeSection;
