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

// Import modular components
import JournalHeader from "@/components/journal/JournalHeader";
import MoodSelector from "@/components/journal/MoodSelector";
import CravingSelector from "@/components/journal/CravingSelector";
import JournalEntry from "@/components/journal/JournalEntry";
import GratitudeSection from "@/components/journal/GratitudeSection";
import ProgressSection from "@/components/journal/ProgressSection";
import SaveButton from "@/components/journal/SaveButton";
import EmergencyModal from "@/components/journal/EmergencyModal";
import PastEntriesView from "@/components/journal/PastEntriesView";

const { height, width } = Dimensions.get("window");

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

interface Stats {
  totalEntries: number;
  averageMood: number;
  averageCraving: number;
  streak: number;
}

const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;
  const rotation = useRef(new Animated.Value(0)).current;

  const particleColors = [
    ["rgba(59, 130, 246, 0.4)", "rgba(59, 130, 246, 0.1)"],
    ["rgba(16, 185, 129, 0.4)", "rgba(16, 185, 129, 0.1)"],
    ["rgba(245, 158, 11, 0.4)", "rgba(245, 158, 11, 0.1)"],
    ["rgba(139, 92, 246, 0.4)", "rgba(139, 92, 246, 0.1)"],
    ["rgba(236, 72, 153, 0.4)", "rgba(236, 72, 153, 0.1)"],
  ];

  const randomColor =
    particleColors[Math.floor(Math.random() * particleColors.length)];
  const particleSize = 3 + Math.random() * 4;

  useEffect(() => {
    const startAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 20000 + Math.random() * 15000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 120,
              duration: 20000 + Math.random() * 15000,
              useNativeDriver: true,
            }),
            Animated.timing(rotation, {
              toValue: 360,
              duration: 15000 + Math.random() * 10000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, {
                toValue: 1,
                duration: 5000,
                useNativeDriver: true,
              }),
              Animated.timing(scale, {
                toValue: 0,
                duration: 5000,
                useNativeDriver: true,
              }),
            ]),
          ]),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -50],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.1, 0.8, 1],
    outputRange: [0, 0.6, 0.6, 0],
  });

  const rotateZ = rotation.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          width: particleSize,
          height: particleSize,
          borderRadius: particleSize / 2,
          transform: [
            { translateY },
            { translateX },
            { scale },
            { rotate: rotateZ },
          ],
          opacity,
          left: Math.random() * width,
        },
      ]}
    >
      <LinearGradient
        colors={randomColor as [string, string]}
        style={[
          styles.particleGradient,
          {
            width: particleSize,
            height: particleSize,
            borderRadius: particleSize / 2,
          },
        ]}
      />
    </Animated.View>
  );
};

export default function JournalScreen() {
  const [mood, setMood] = useState(3);
  const [cravingLevel, setCravingLevel] = useState(0);
  const [dayRating, setDayRating] = useState(3);
  const [mainEntry, setMainEntry] = useState("");
  const [gratitude, setGratitude] = useState(["", "", ""]);
  const [triggers, setTriggers] = useState<string[]>([]);
  const [copingStrategies, setCopingStrategies] = useState<string[]>([]);
  const [supportUsed, setSupportUsed] = useState("");
  const [achievements, setAchievements] = useState<string[]>([]);
  const [energy, setEnergy] = useState(3);
  const [sleep, setSleep] = useState(3);
  const [thoughts, setThoughts] = useState("");
  const [showEmergency, setShowEmergency] = useState(false);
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

  const { user } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    loadTodayEntry();
    loadPastEntries();
    calculateStats();

    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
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
        setDayRating(parsedEntry.dayRating);
        setMainEntry(parsedEntry.mainEntry);
        setGratitude(parsedEntry.gratitude);
        setTriggers(parsedEntry.triggers);
        setCopingStrategies(parsedEntry.copingStrategies);
        setSupportUsed(parsedEntry.supportUsed);
        setAchievements(parsedEntry.achievements);
        setEnergy(parsedEntry.energy);
        setSleep(parsedEntry.sleep);
        setThoughts(parsedEntry.thoughts);
      } else {
        // Reset to defaults for new entry
        setMood(3);
        setCravingLevel(0);
        setDayRating(3);
        setMainEntry("");
        setGratitude(["", "", ""]);
        setTriggers([]);
        setCopingStrategies([]);
        setSupportUsed("");
        setAchievements([]);
        setEnergy(3);
        setSleep(3);
        setThoughts("");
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
        setDayRating(entry.dayRating);
        setMainEntry(entry.mainEntry);
        setGratitude(entry.gratitude);
        setTriggers(entry.triggers);
        setCopingStrategies(entry.copingStrategies);
        setSupportUsed(entry.supportUsed);
        setAchievements(entry.achievements);
        setEnergy(entry.energy);
        setSleep(entry.sleep);
        setThoughts(entry.thoughts);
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
    try {
      const entryId = `${currentDate.toDateString()}_${Date.now()}`;
      const fullEntry: JournalEntry = {
        id: entryId,
        date: currentDate.toDateString(),
        mood,
        cravingLevel,
        dayRating,
        mainEntry,
        gratitude,
        triggers,
        copingStrategies,
        supportUsed,
        achievements,
        energy,
        sleep,
        thoughts,
      };

      // Save entry for current date
      await AsyncStorage.setItem(
        `journal_entry_${user?.id}_${currentDate.toDateString()}`,
        JSON.stringify(fullEntry)
      );

      // Update past entries
      const updatedEntries = pastEntries.filter(
        (e) => e.date !== currentDate.toDateString()
      );
      updatedEntries.unshift(fullEntry);
      await AsyncStorage.setItem(
        `journal_entries_${user?.id}`,
        JSON.stringify(updatedEntries)
      );

      setPastEntries(updatedEntries);
      calculateStats();

      Alert.alert("Saved", "Your journal entry has been saved successfully!");
    } catch (error) {
      console.error("Error saving entry:", error);
      Alert.alert("Error", "Failed to save your entry. Please try again.");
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
    const newGratitude = [...gratitude];
    newGratitude[index] = text;
    setGratitude(newGratitude);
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
          colors={["#0f172a", "#1e293b", "#334155"]}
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
              slideAnim={slideAnim}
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

      {/* Enhanced Multi-layer Background */}
      <LinearGradient
        colors={["#000000", "#0a0f1c", "#1e3a8a", "#3b82f6", "#60a5fa"]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Enhanced Overlay gradient for depth */}
        <LinearGradient
          colors={[
            "rgba(59, 130, 246, 0.25)",
            "rgba(30, 58, 138, 0.15)",
            "rgba(0, 0, 0, 0.1)",
            "transparent",
          ]}
          style={styles.overlayGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        {/* Enhanced floating particles */}
        {Array.from({ length: 20 }, (_, index) => (
          <FloatingParticle key={index} delay={index * 1500} />
        ))}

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
            slideAnim={slideAnim}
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
                    translateY: slideAnim.interpolate({
                      inputRange: [0, 50],
                      outputRange: [30, 0],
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
                  slideAnim={slideAnim}
                  onMoodSelect={setMood}
                />
              )}

              {(isToday || hasEntryForDate) && (
                <CravingSelector
                  cravingLevel={cravingLevel}
                  isToday={isToday}
                  fadeAnim={fadeAnim}
                  slideAnim={slideAnim}
                  onCravingSelect={setCravingLevel}
                />
              )}

              <JournalEntry
                mainEntry={mainEntry}
                isToday={isToday}
                hasEntryForDate={hasEntryForDate}
                fadeAnim={fadeAnim}
                slideAnim={slideAnim}
                onTextChange={setMainEntry}
              />

              <GratitudeSection
                gratitude={gratitude}
                isToday={isToday}
                hasEntryForDate={hasEntryForDate}
                fadeAnim={fadeAnim}
                slideAnim={slideAnim}
                onGratitudeChange={handleGratitudeChange}
              />

              <ProgressSection
                stats={stats}
                isToday={isToday}
                fadeAnim={fadeAnim}
                slideAnim={slideAnim}
              />

              <SaveButton
                isToday={isToday}
                fadeAnim={fadeAnim}
                slideAnim={slideAnim}
                onSave={saveEntry}
              />
            </ScrollView>
          </Animated.View>
        </SafeAreaView>

        {/* Emergency Modal */}
        <EmergencyModal
          visible={showEmergency}
          onClose={() => setShowEmergency(false)}
        />
      </LinearGradient>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  overlayGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  particle: {
    position: "absolute",
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  particleGradient: {
    flex: 1,
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 60,
  },
});
