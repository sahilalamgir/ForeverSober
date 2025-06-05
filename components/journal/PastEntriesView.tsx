import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface JournalEntry {
  id: string;
  date: string;
  mood: number;
  cravingLevel: number;
  dayRating: number;
  mainEntry: string;
  gratitude: string[];
  triggers: string[];
  copingStrategies: string[];
  supportUsed: string;
  achievements: string[];
  energy: number;
  sleep: number;
  thoughts: string;
}

const MOODS = [
  {
    emoji: "😊",
    label: "Great",
    value: 5,
    color: "#10B981",
    gradient: ["#10B981", "#059669"],
  },
  {
    emoji: "🙂",
    label: "Good",
    value: 4,
    color: "#22C55E",
    gradient: ["#22C55E", "#16A34A"],
  },
  {
    emoji: "😐",
    label: "Okay",
    value: 3,
    color: "#EAB308",
    gradient: ["#EAB308", "#CA8A04"],
  },
  {
    emoji: "😕",
    label: "Low",
    value: 2,
    color: "#F97316",
    gradient: ["#F97316", "#EA580C"],
  },
  {
    emoji: "😢",
    label: "Sad",
    value: 1,
    color: "#EF4444",
    gradient: ["#EF4444", "#DC2626"],
  },
];

interface PastEntriesViewProps {
  entries: JournalEntry[];
  onEntrySelect: (entry: JournalEntry) => void;
}

const PastEntriesView: React.FC<PastEntriesViewProps> = ({
  entries,
  onEntrySelect,
}) => {
  const renderEntry = ({ item }: { item: JournalEntry }) => {
    const moodData = MOODS.find((m) => m.value === item.mood);
    const entryDate = new Date(item.date);
    const isToday = entryDate.toDateString() === new Date().toDateString();

    return (
      <TouchableOpacity
        style={styles.entryCard}
        onPress={() => onEntrySelect(item)}
      >
        <LinearGradient
          colors={["rgba(255,255,255,0.1)", "rgba(255,255,255,0.05)"]}
          style={styles.entryCardGradient}
        >
          <View style={styles.entryCardHeader}>
            <View style={styles.entryDateContainer}>
              <Text style={styles.entryDate}>
                {entryDate.toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </Text>
              {isToday && <View style={styles.entryTodayBadge} />}
            </View>
            <View style={styles.entryMoodContainer}>
              <Text style={styles.entryMoodEmoji}>{moodData?.emoji}</Text>
              <Text style={styles.entryMoodLabel}>{moodData?.label}</Text>
            </View>
          </View>

          {item.mainEntry && (
            <Text style={styles.entryPreview} numberOfLines={2}>
              {item.mainEntry}
            </Text>
          )}

          <View style={styles.entryFooter}>
            <View style={styles.entryCravingBadge}>
              <Text style={styles.entryCravingText}>
                Craving: {item.cravingLevel}/5
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="#9CA3AF"
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Journal History</Text>
      <FlatList
        data={entries}
        renderItem={renderEntry}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="book-open-variant"
              size={64}
              color="#6B7280"
            />
            <Text style={styles.emptyStateText}>No journal entries yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Start writing to see your entries here
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  list: {
    paddingBottom: 24,
  },
  entryCard: {
    borderRadius: 20,
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  entryCardGradient: {
    padding: 20,
  },
  entryCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  entryDateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  entryDate: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  entryTodayBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10B981",
    marginLeft: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 2,
  },
  entryMoodContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  entryMoodEmoji: {
    fontSize: 24,
    marginRight: 8,
  },
  entryMoodLabel: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    fontWeight: "600",
  },
  entryPreview: {
    fontSize: 15,
    color: "#D1D5DB",
    fontFamily: "RethinkSans",
    lineHeight: 22,
    marginBottom: 16,
  },
  entryFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  entryCravingBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.25)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.4)",
  },
  entryCravingText: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#93C5FD",
    fontWeight: "700",
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 120,
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginTop: 20,
    textAlign: "center",
  },
  emptyStateSubtext: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 24,
  },
});

export default PastEntriesView;
