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
            color="rgba(255, 255, 255, 0.3)"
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
            placeholderTextColor="rgba(255, 255, 255, 0.4)"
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
    marginBottom: 24,
    backgroundColor: "rgba(59, 130, 246, 0.05)",
    borderRadius: 24,
    padding: 24,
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
  textInputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    overflow: "hidden",
  },
  textInput: {
    padding: 20,
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "RethinkSans",
    minHeight: 120,
    textAlignVertical: "top",
    lineHeight: 24,
  },
  noEntryContainer: {
    alignItems: "center",
    padding: 40,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  noEntryText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    marginTop: 16,
    textAlign: "center",
    lineHeight: 24,
  },
  noEntrySubtext: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.6)",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
});

export default JournalEntry;
