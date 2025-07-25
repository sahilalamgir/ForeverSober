import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/contexts/AuthContext";
import { FloatingParticles } from "@/components/home/FloatingParticles";
import { useAlert } from "../../components/AlertProvider";

// Import modular components
import JournalHeader from "@/components/journal/JournalHeader";
import MoodSelector from "@/components/journal/MoodSelector";
import CravingSelector from "@/components/journal/CravingSelector";
import JournalEntry from "@/components/journal/JournalEntry";
import DrinksInput from "@/components/journal/DrinksInput";
import GratitudeSection from "@/components/journal/GratitudeSection";
import ProgressSection from "@/components/journal/ProgressSection";
import SaveButton from "@/components/journal/SaveButton";
import EmergencyModal from "@/components/journal/EmergencyModal";
import EmotionalUXModal from "@/components/journal/EmotionalUXModal";
import PastEntriesView from "@/components/journal/PastEntriesView";

const { height, width } = Dimensions.get("window");

interface JournalEntry {
  id: string;
  date: string;
  mood: number;
  cravingLevel: number;
  drinksToday: number;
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

interface Stats {
  totalEntries: number;
  averageMood: number;
  averageCraving: number;
  streak: number;
}

export default function JournalScreen() {
  const { user } = useAuth();
  const { showAlert } = useAlert();
  const [mood, setMood] = useState<number>(3);
  const [cravingLevel, setCravingLevel] = useState<number>(3);
  const [drinksToday, setDrinksToday] = useState<number>(0);
  const [journalText, setJournalText] = useState<string>("");
  const [gratitudeItems, setGratitudeItems] = useState<string[]>(["", "", ""]);
  const [progressNotes, setProgressNotes] = useState<string>("");
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [showEmotionalUX, setShowEmotionalUX] = useState(false);
  const [pastEntries, setPastEntries] = useState<JournalEntry[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"today" | "history">("today");
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [stats, setStats] = useState<Stats>({
    totalEntries: 0,
    averageMood: 0,
    averageCraving: 0,
    streak: 0,
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    loadTodayEntry();
    loadPastEntries();
    calculateStats();
  }, []);

  useEffect(() => {
    loadEntryForDate(currentDate);
  }, [currentDate]);

  const loadEntryForDate = async (date: Date) => {
    try {
      const dateString = date.toDateString();
      const entry = await AsyncStorage.getItem(
        `journal_entry_${user?.id}_${dateString}`
      );
      if (entry) {
        const parsedEntry = JSON.parse(entry);
        setMood(parsedEntry.mood);
        setCravingLevel(parsedEntry.cravingLevel);
        setDrinksToday(parsedEntry.drinksToday || 0);
        setJournalText(parsedEntry.mainEntry);
        setGratitudeItems(parsedEntry.gratitude);
        setProgressNotes(parsedEntry.thoughts);
      } else {
        // Reset to defaults for new entry
        setMood(3);
        setCravingLevel(0);
        setDrinksToday(0);
        setJournalText("");
        setGratitudeItems(["", "", ""]);
        setProgressNotes("");
      }
    } catch (error) {
      console.error("Error loading entry for date:", error);
    }
  };

  const calculateStats = async () => {
    try {
      const userId = user?.id || "guest";
      const stored = await AsyncStorage.getItem(`journal_entries_${userId}`);
      if (stored) {
        const entries: JournalEntry[] = JSON.parse(stored);
        const totalEntries = entries.length;
        const averageMood =
          totalEntries > 0
            ? entries.reduce((sum, entry) => sum + entry.mood, 0) / totalEntries
            : 3.0;
        const averageCraving =
          totalEntries > 0
            ? entries.reduce((sum, entry) => sum + entry.cravingLevel, 0) /
              totalEntries
            : 0;

        // Calculate streak
        const sortedEntries = entries.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        let streak = 0;
        const today = new Date();

        for (let i = 0; i < sortedEntries.length; i++) {
          const entryDate = new Date(sortedEntries[i].date);
          const daysDiff = Math.floor(
            (today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24)
          );

          if (daysDiff === i) {
            streak++;
          } else {
            break;
          }
        }

        setStats({
          totalEntries: Math.max(1, totalEntries),
          averageMood: Math.max(3.0, Math.round(averageMood * 10) / 10),
          averageCraving: Math.round(averageCraving * 10) / 10,
          streak: Math.max(1, streak),
        });
      } else {
        setStats({
          totalEntries: 1,
          averageMood: 3.0,
          averageCraving: 0.0,
          streak: 1,
        });
      }
    } catch (error) {
      console.error("Error calculating stats:", error);
      setStats({
        totalEntries: 1,
        averageMood: 3.0,
        averageCraving: 0.0,
        streak: 1,
      });
    }
  };

  const loadTodayEntry = async () => {
    try {
      const todayEntry = await AsyncStorage.getItem(
        `journal_entry_${user?.id}_${new Date().toDateString()}`
      );
      if (todayEntry) {
        const entry = JSON.parse(todayEntry);
        setMood(entry.mood);
        setCravingLevel(entry.cravingLevel);
        setDrinksToday(entry.drinksToday || 0);
        setJournalText(entry.mainEntry);
        setGratitudeItems(entry.gratitude);
        setProgressNotes(entry.thoughts);
      }
    } catch (error) {
      console.error("Error loading today's entry:", error);
    }
  };

  const loadPastEntries = async () => {
    try {
      const entries = await AsyncStorage.getItem(`journal_entries_${user?.id}`);
      if (entries) {
        const parsedEntries = JSON.parse(entries);
        setPastEntries(
          parsedEntries.sort(
            (a: JournalEntry, b: JournalEntry) =>
              new Date(b.date).getTime() - new Date(a.date).getTime()
          )
        );
      }
    } catch (error) {
      console.error("Error loading past entries:", error);
    }
  };

  const saveEntry = async () => {
    if (!user?.id) return;

    try {
      const entry: JournalEntry = {
        id: Date.now().toString(),
        date: currentDate.toDateString(),
        mood,
        cravingLevel,
        drinksToday,
        dayRating: 0,
        mainEntry: journalText,
        gratitude: gratitudeItems,
        triggers: [],
        copingStrategies: [],
        supportUsed: "",
        achievements: [],
        energy: 0,
        sleep: 0,
        thoughts: "",
      };

      const existingEntries = await AsyncStorage.getItem(
        `journal_entries_${user?.id}`
      );
      const entries: JournalEntry[] = existingEntries
        ? JSON.parse(existingEntries)
        : [];

      // Remove existing entry for this date if it exists
      const updatedEntries = entries.filter(
        (e) => e.date !== currentDate.toDateString()
      );
      updatedEntries.push(entry);

      await AsyncStorage.setItem(
        `journal_entries_${user?.id}`,
        JSON.stringify(updatedEntries)
      );

      setPastEntries(updatedEntries);
      calculateStats();

      // Show emotional UX modal instead of alert
      setShowEmotionalUX(true);
    } catch (error) {
      console.error("Error saving entry:", error);
      showAlert({
        title: "Error",
        message: "Failed to save your entry. Please try again.",
        type: "error",
        buttons: [{ text: "OK", style: "default" }],
      });
    }
  };

  const navigateDay = (direction: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + direction);

    // Don't allow future dates
    if (newDate > new Date()) return;

    setCurrentDate(newDate);
  };

  const handleGratitudeChange = (index: number, text: string) => {
    const newGratitude = [...gratitudeItems];
    newGratitude[index] = text;
    setGratitudeItems(newGratitude);
  };

  const isToday = currentDate.toDateString() === new Date().toDateString();
  const canGoForward = currentDate.toDateString() !== new Date().toDateString();
  const hasEntryForDate = pastEntries.some(
    (entry) => entry.date === currentDate.toDateString()
  );

  if (viewMode === "history") {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />
        <LinearGradient
          colors={[
            "rgba(0, 0, 0, 1)",
            "rgba(59, 130, 246, 0.03)",
            "rgba(0, 0, 0, 1)",
          ]}
          style={styles.gradient}
        >
          <SafeAreaView
            style={styles.safeArea}
            edges={["top", "left", "right", "bottom"]}
          >
            <JournalHeader
              currentDate={currentDate}
              isToday={isToday}
              canGoForward={canGoForward}
              viewMode={viewMode}
              pastEntries={pastEntries}
              fadeAnim={fadeAnim}
              slideAnim={fadeAnim}
              onNavigateDay={navigateDay}
              onEmergencyPress={() => setShowEmergency(true)}
              onViewModeChange={() => setViewMode("today")}
            />
            <PastEntriesView
              entries={pastEntries}
              onEntrySelect={(entry: JournalEntry) => {
                setSelectedEntry(entry);
                setCurrentDate(new Date(entry.date));
                setViewMode("today");
              }}
            />
          </SafeAreaView>
        </LinearGradient>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Clean minimal background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={[
          "rgba(0, 0, 0, 1)",
          "rgba(59, 130, 246, 0.03)",
          "rgba(0, 0, 0, 1)",
        ]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Enhanced Floating Particles */}
      <FloatingParticles />

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "left", "right", "bottom"]}
      >
        <JournalHeader
          currentDate={currentDate}
          isToday={isToday}
          canGoForward={canGoForward}
          viewMode={viewMode}
          pastEntries={pastEntries}
          fadeAnim={fadeAnim}
          slideAnim={fadeAnim}
          onNavigateDay={navigateDay}
          onEmergencyPress={() => setShowEmergency(true)}
          onViewModeChange={() =>
            setViewMode(viewMode === "today" ? "history" : "today")
          }
        />

        <Animated.View
          style={[
            styles.scrollView,
            {
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <ScrollView
            style={styles.scrollContainer}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {(isToday || hasEntryForDate) && (
              <MoodSelector
                mood={mood}
                isToday={isToday}
                fadeAnim={fadeAnim}
                slideAnim={fadeAnim}
                onMoodSelect={setMood}
              />
            )}

            {(isToday || hasEntryForDate) && (
              <CravingSelector
                cravingLevel={cravingLevel}
                isToday={isToday}
                fadeAnim={fadeAnim}
                slideAnim={fadeAnim}
                onCravingSelect={setCravingLevel}
              />
            )}

            {(isToday || hasEntryForDate) && (
              <DrinksInput
                drinksToday={drinksToday}
                isToday={isToday}
                fadeAnim={fadeAnim}
                slideAnim={fadeAnim}
                onDrinksChange={setDrinksToday}
              />
            )}

            <JournalEntry
              mainEntry={journalText}
              isToday={isToday}
              hasEntryForDate={hasEntryForDate}
              fadeAnim={fadeAnim}
              slideAnim={fadeAnim}
              onTextChange={(value) => setJournalText(value)}
            />

            <GratitudeSection
              gratitude={gratitudeItems}
              isToday={isToday}
              hasEntryForDate={hasEntryForDate}
              fadeAnim={fadeAnim}
              slideAnim={fadeAnim}
              onGratitudeChange={handleGratitudeChange}
            />

            <ProgressSection
              stats={stats}
              isToday={isToday}
              fadeAnim={fadeAnim}
              slideAnim={fadeAnim}
            />

            {isToday && (
              <SaveButton
                isToday={isToday}
                fadeAnim={fadeAnim}
                slideAnim={fadeAnim}
                onSave={saveEntry}
              />
            )}
          </ScrollView>
        </Animated.View>
      </SafeAreaView>

      {/* Emergency Modal */}
      <EmergencyModal
        visible={showEmergency}
        onClose={() => setShowEmergency(false)}
      />

      {/* Emotional UX Modal */}
      <EmotionalUXModal
        visible={showEmotionalUX}
        mood={mood}
        cravingLevel={cravingLevel}
        drinksToday={drinksToday}
        onClose={() => setShowEmotionalUX(false)}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  safeArea: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    paddingTop: 20,
  },
});
