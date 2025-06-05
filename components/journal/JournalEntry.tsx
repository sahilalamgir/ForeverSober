import React from "react";
import { View, Text, TextInput, StyleSheet, Animated } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface JournalEntryProps {
  mainEntry: string;
  isToday: boolean;
  hasEntryForDate: boolean;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onTextChange: (text: string) => void;
}

const JournalEntry: React.FC<JournalEntryProps> = ({
  mainEntry,
  isToday,
  hasEntryForDate,
  fadeAnim,
  slideAnim,
  onTextChange,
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
      <Text style={styles.title}>
        {isToday
          ? "Today's Reflection"
          : isViewingPastDay && hasEntryForDate
          ? "Your Reflection"
          : isViewingPastDay && !hasEntryForDate
          ? "No Entry for This Day"
          : "Today's Reflection"}
      </Text>

      {isViewingPastDay && !hasEntryForDate ? (
        <View style={styles.noEntryContainer}>
          <MaterialCommunityIcons
            name="book-open-page-variant"
            size={48}
            color="#6B7280"
          />
          <Text style={styles.noEntryText}>
            You didn't write a journal entry on this day.
          </Text>
          <Text style={styles.noEntrySubtext}>
            {isToday
              ? "Start writing your thoughts for today!"
              : "Navigate to today to create a new entry."}
          </Text>
        </View>
      ) : (
        <View style={styles.textInputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder={
              isToday
                ? "How was your day? What happened? How did you handle challenges?"
                : "This is what you wrote..."
            }
            placeholderTextColor="#6B7280"
            multiline
            value={mainEntry}
            onChangeText={onTextChange}
            textAlignVertical="top"
            editable={isToday}
          />
        </View>
      )}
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
  textInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  textInput: {
    padding: 20,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    minHeight: 140,
    textAlignVertical: "top",
    lineHeight: 24,
  },
  noEntryContainer: {
    alignItems: "center",
    padding: 48,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  noEntryText: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginTop: 24,
    textAlign: "center",
    lineHeight: 28,
  },
  noEntrySubtext: {
    fontSize: 17,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 16,
    lineHeight: 24,
  },
});

export default JournalEntry;
